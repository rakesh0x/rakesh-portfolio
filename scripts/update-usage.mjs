#!/usr/bin/env node
/**
 * The numbers behind the homepage token tracker.
 *
 *   npm run usage         recount everything into app/data/usage.json, the copy built into the site
 *   npm run usage:start   keep the live numbers fresh: recount every minute, in the background (macOS)
 *   npm run usage:stop    stop doing that
 *
 * The live numbers go to the gist named in app/data/live.json, using the GitHub CLI's sign-in.
 * Only dates, tool names and token totals are written. ccusage reads the logs that
 * coding tools keep on this computer. Claude Code deletes its logs after about 30 days,
 * so its own daily stats fill in older ones, and days already saved never shrink.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SELF = fileURLToPath(import.meta.url);
const SITE = fileURLToPath(new URL("../app/data/usage.json", import.meta.url));
const { gist } = JSON.parse(readFileSync(new URL("../app/data/live.json", import.meta.url), "utf8"));
const CLAUDE_STATS = join(homedir(), ".claude/stats-cache.json");
const STATE = join(homedir(), ".local/share/token-tracker");
const LABEL = "tech.rakeshisanengineer.token-tracker";
const PLIST = join(homedir(), "Library/LaunchAgents", `${LABEL}.plist`);

const read = file => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null);
const localDay = (ms = Date.now()) => new Date(ms).toLocaleDateString("en-CA");

/** Adds what the logs say to `days`, from `since` on when given. */
function count(days, since) {
	const keep = (day, tool, tokens) => {
		if (!tokens) return;
		days[day] ??= {};
		days[day][tool] = Math.max(days[day][tool] ?? 0, tokens);
	};
	const report = JSON.parse(
		execFileSync(
			"npx",
			["-y", "ccusage@20.1.4", "daily", "--json", "--by-agent", "--offline"].concat(
				since ? ["--since", since.replaceAll("-", "")] : [],
			),
			{
				encoding: "utf8",
				env: { ...process.env, DO_NOT_TRACK: "1" },
				maxBuffer: 1 << 28,
				timeout: 120_000,
			},
		),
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
	return Object.fromEntries(Object.entries(days).sort(([a], [b]) => a.localeCompare(b)));
}

function report(days) {
	const total = Object.values(days).flatMap(Object.values).reduce((a, b) => a + b, 0);
	console.log(`${total.toLocaleString("en-US")} tokens over ${Object.keys(days).length} days`);
}

function saveForSite() {
	const days = count(read(SITE)?.days ?? {});
	writeFileSync(SITE, `${JSON.stringify({ updated: localDay(), days })}\n`);
	report(days);
}

/** Sends the totals to the gist, if they changed since the last time. */
function publish() {
	mkdirSync(STATE, { recursive: true });
	const file = join(STATE, "usage.json");
	const saved = read(file);
	// Recounting everything is slow, so after the first time look back only a few days.
	const since = saved && localDay(Math.min(Date.now(), saved.at) - 2 * 86_400_000);
	const before = JSON.stringify(saved?.days);
	const days = count(saved?.days ?? read(SITE)?.days ?? {}, since);
	if (JSON.stringify(days) === before) return;

	const next = JSON.stringify({ at: Date.now(), days });
	execFileSync("gh", ["api", "-X", "PATCH", `gists/${gist}`, "--silent", "--input", "-"], {
		input: JSON.stringify({ files: { "usage.json": { content: next } } }),
		timeout: 30_000,
	});
	// Saved only once it's sent, so a failed send is tried again.
	writeFileSync(`${file}.new`, next);
	renameSync(`${file}.new`, file);
	report(days);
}

const domain = `gui/${process.getuid()}`;

function stop() {
	try {
		execFileSync("launchctl", ["bootout", `${domain}/${LABEL}`], { stdio: "ignore" });
	} catch {} // it wasn't running
	rmSync(PLIST, { force: true });
}

function start() {
	publish();
	stop();
	const gh = dirname(execFileSync("which", ["gh"], { encoding: "utf8" }).trim());
	const path = [dirname(process.execPath), gh, "/usr/bin", "/bin"].join(":");
	const strings = list => list.map(s => `<string>${s}</string>`).join("");
	mkdirSync(dirname(PLIST), { recursive: true });
	writeFileSync(
		PLIST,
		`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
	<key>Label</key><string>${LABEL}</string>
	<key>ProgramArguments</key><array>${strings([process.execPath, SELF, "publish"])}</array>
	<key>EnvironmentVariables</key><dict><key>PATH</key><string>${path}</string></dict>
	<key>StartInterval</key><integer>60</integer>
	<key>ProcessType</key><string>Background</string>
	<key>LowPriorityIO</key><true/>
	<key>StandardOutPath</key><string>/dev/null</string>
	<key>StandardErrorPath</key><string>${join(STATE, "error.log")}</string>
</dict></plist>
`,
	);
	execFileSync("launchctl", ["bootstrap", domain, PLIST]);
	console.log("Live. Recounting every minute until you run `npm run usage:stop`.");
}

const commands = { save: saveForSite, publish, start, stop };
const command = commands[process.argv[2] ?? "save"];
if (!command) throw new Error(`Use one of: ${Object.keys(commands).join(", ")}`);
command();
