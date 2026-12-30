#!/usr/bin/env node
/**
 * Refresh app/data/usage.json, the numbers behind the homepage token tracker.
 * Run `npm run usage`, then commit the file.
 *
 * Only dates, tool names and token totals are written. ccusage reads the logs that
 * coding tools keep on this computer. Claude Code deletes its logs after about 30 days,
 * so its own daily stats fill in older ones, and days already saved never shrink.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../app/data/usage.json", import.meta.url));
const CLAUDE_STATS = join(homedir(), ".claude/stats-cache.json");

const read = file => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null);
const days = read(OUT)?.days ?? {};

function keep(day, tool, tokens) {
	if (!tokens) return;
	days[day] ??= {};
	days[day][tool] = Math.max(days[day][tool] ?? 0, tokens);
}

const report = JSON.parse(
	execFileSync("npx", ["-y", "ccusage@20.1.4", "daily", "--json", "--by-agent", "--offline"], {
		encoding: "utf8",
		env: { ...process.env, DO_NOT_TRACK: "1" },
		maxBuffer: 1 << 28,
	}),
);
for (const { period, agents } of report.daily) {
	for (const a of agents) {
		keep(
			period,
			a.agent,
			a.inputTokens + a.outputTokens + a.cacheCreationTokens + a.cacheReadTokens,
		);
	}
}

for (const { date, tokensByModel } of read(CLAUDE_STATS)?.dailyModelTokens ?? []) {
	keep(date, "claude", Object.values(tokensByModel).reduce((a, b) => a + b, 0));
}

const sorted = Object.fromEntries(Object.entries(days).sort(([a], [b]) => a.localeCompare(b)));
const updated = new Date().toLocaleDateString("en-CA");
writeFileSync(OUT, `${JSON.stringify({ updated, days: sorted })}\n`);

const total = Object.values(sorted).flatMap(Object.values).reduce((a, b) => a + b, 0);
console.log(`${total.toLocaleString("en-US")} tokens over ${Object.keys(sorted).length} days`);
