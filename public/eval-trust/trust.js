// The same decisions as src/eval_trust, in the browser. tests/test_web.py checks that they agree.
const CONTEXT = /context.{0,20}(length|window|overflow|limit)|too many tokens|prompt is too long/i;
const SERVICE = /\b(401|403|408|429|5\d\d)\b|rate.?limit|overloaded|gateway|connection|connect(ion)?error|unavailable|dns|ssl/i;
const Z = 1.959964;
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

export function read(job) {
  const traces = Array.isArray(job) ? job : job?.traces;
  if (!Array.isArray(traces) || !traces.length) throw new Error("No traces found. Save a HUD job as JSON with a \"traces\" list.");
  return traces.map((t, i) => {
    const g = t.grade, failed = !g || g.is_error || g.isError;
    const value = failed ? null : (g.reward ?? g.score ?? null), reward = value === null ? null : Number(value);
    const error = (t.steps ?? []).map((s) => s.error).filter(Boolean).at(-1) ?? null;
    let outcome;
    if (reward === null) outcome = "ungraded";
    else if (t.status === "timeout" || (t.status === "error" && t.stop_reason === "timeout")) outcome = "timeout";
    else if (t.status === "error" || t.status === "cancelled") outcome = "crashed";
    else if (t.status === "completed") outcome = "clean";
    else throw new Error(`Trace ${i} has status "${t.status}". The run may not be finished.`);
    const cause = outcome === "crashed" || outcome === "ungraded" ? (error && CONTEXT.test(error) ? "context" : error && SERVICE.test(error) ? "service" : "unknown") : null;
    return { task: t.slug || `task-${i}`, reward, outcome, error, cause };
  });
}

const fair = (r) => r.reward !== null && (r.outcome === "clean" || r.outcome === "timeout");
const graded = (r) => r.reward !== null;

function byTask(rows) {
  const groups = new Map();
  for (const r of rows) groups.set(r.task, [...(groups.get(r.task) ?? []), r.reward]);
  return new Map([...groups].map(([k, v]) => [k, mean(v)]));
}

function interval(tasks) {
  const v = [...tasks.values()], n = v.length;
  if (!n || v.some((x) => x < 0 || x > 1)) return null;
  const p = mean(v), d = 1 + Z ** 2 / n, c = (p + Z ** 2 / (2 * n)) / d, h = (Z * Math.sqrt((p * (1 - p)) / n + Z ** 2 / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}

export function summarize(rows) {
  const g = rows.filter(graded), f = rows.filter(fair), broken = rows.filter((r) => r.outcome === "crashed" || r.outcome === "ungraded");
  const total = f.reduce((a, r) => a + r.reward, 0), n = rows.length;
  return {
    n, broken, reported: g.length ? mean(g.map((r) => r.reward)) : null, clean: f.length ? total / f.length : null, interval: interval(byTask(f)),
    possible: g.every((r) => r.reward >= 0 && r.reward <= 1) ? [total / n, (total + broken.length) / n] : null,
  };
}

function signFlip(differences) {
  const v = differences.filter((d) => Math.abs(d) > 1e-12), n = v.length;
  if (!n) return 1;
  const size = Math.abs(v[0]), target = Math.abs(v.reduce((a, b) => a + b, 0)) - 1e-9;
  if (v.every((d) => Math.abs(Math.abs(d) - size) < 1e-12)) { // Every difference is the same size: count exactly.
    let ways = 1, hits = 0;
    for (let k = 0; k <= n; k++) { if (Math.abs(n - 2 * k) * size >= target) hits += ways; ways = (ways * (n - k)) / (k + 1); }
    return hits / 2 ** n;
  }
  let seed = 1, hits = 0; const draws = 20000, coin = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 31);
  for (let i = 0; i < draws; i++) { let s = 0; for (const d of v) s += coin() ? d : -d; if (Math.abs(s) >= target) hits++; }
  return (hits + 1) / (draws + 1);
}

function gap(a, b) {
  const shared = [...a.keys()].filter((k) => b.has(k));
  if (!shared.length) return null;
  const d = shared.map((k) => b.get(k) - a.get(k)), p = signFlip(d);
  return { tasks: shared.length, difference: mean(d), p, clear: p < 0.05 };
}

export function compare(a, b) {
  const reported = gap(byTask(a.filter(graded)), byTask(b.filter(graded)));
  if (!reported) throw new Error("These two jobs share no graded task, so they can't be compared.");
  const clean = gap(byTask(a.filter(fair)), byTask(b.filter(fair)));
  const verdict = clean?.clear ? (reported.clear && reported.difference * clean.difference > 0 ? "real" : "hidden") : reported.clear ? "crashes" : "noise";
  return { reported, clean, verdict };
}
