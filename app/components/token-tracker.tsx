"use client";

import { useEffect, useRef, useState } from "react";
import { type Days, groupTools } from "../data/group-tools";
import live from "../data/live.json";

type Usage = { at: number; days: Days };

type GentsElement = HTMLElement & {
	update(state: Record<string, unknown>): void;
};

// How far below the real total a visit starts. The widget takes 75 seconds to climb it: about 400 a second.
const HEAD_START = 30_000;
// GitHub allows 60 of these an hour per visitor.
const EVERY = 75_000;
const API = `https://api.github.com/gists/${live.gist}`;
// Up to 5 minutes behind, for when the API says no.
const RAW = `https://gist.githubusercontent.com/${live.owner}/${live.gist}/raw/usage.json`;

async function get(url: string) {
	const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
	if (!res.ok) throw new Error(`${res.status} from ${url}`);
	return res.json();
}

async function getLive(): Promise<Usage> {
	try {
		return JSON.parse((await get(API)).files["usage.json"].content);
	} catch {
		return get(RAW);
	}
}

function ago(at: number) {
	const minutes = Math.round((Date.now() - at) / 60_000);
	if (minutes < 1) return "just now";
	const [n, unit] =
		minutes < 60
			? [minutes, "minute"]
			: minutes < 36 * 60
				? [Math.round(minutes / 60), "hour"]
				: [Math.round(minutes / 1440), "day"];
	return `${n} ${unit}${n === 1 ? "" : "s"} ago`;
}

/**
 * Live token totals in the gents widget (public/gents, MIT, by Karan Handa).
 *
 * The widget climbs from the last totals it was given to the new ones. So a visit starts
 * just below the total and climbs slowly to it, then climbs again whenever more tokens
 * are used. It never goes past what was really counted.
 */
export function TokenTracker({ days, updatedLabel }: { days: Days; updatedLabel: string }) {
	const box = useRef<HTMLDivElement>(null);
	const [updated, setUpdated] = useState<string>();

	useEffect(() => {
		let el: GentsElement | undefined;
		let timer: ReturnType<typeof setTimeout> | undefined;
		let gone = false;
		let at = 0;
		let asked = 0;

		const show = (next: Days) => {
			const now = Date.now();
			// Days are counted in my time zone, wherever the visitor is.
			const here = new Date(now).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
			const latest = Object.keys(next).sort().pop() ?? here;
			const today = latest > here ? latest : here;
			el?.update({ now, at: now, today, agents: [], last: null, days: next, cost: {} });
		};

		const open = (next: Days) => {
			const latest = Object.keys(next).sort().pop();
			if (latest) {
				const [tool, n] = Object.entries(next[latest]).sort((a, b) => b[1] - a[1])[0];
				show({ ...next, [latest]: { ...next[latest], [tool]: Math.max(0, n - HEAD_START) } });
			}
			show(next);
		};

		const refresh = async () => {
			clearTimeout(timer);
			if (document.hidden) return; // asks again when the visitor comes back
			asked = Date.now();
			try {
				const usage = await getLive();
				if (gone) return;
				if (usage.at > at) {
					const next = groupTools(usage.days).days;
					if (at) show(next);
					else open(next);
					at = usage.at;
				}
			} catch {
				if (gone) return;
				if (!at) open(days); // the totals built into the site
				at ||= 1;
			}
			if (at > 1) setUpdated(ago(at));
			timer = setTimeout(refresh, EVERY);
		};

		const back = () => {
			if (el && !document.hidden && Date.now() - asked > EVERY) refresh();
		};

		const script = "/gents/gents.js";
		import(/* webpackIgnore: true */ script)
			.then(() => {
				if (gone || !box.current) return;
				el = document.createElement("a-gents") as GentsElement;
				el.setAttribute("src", "none"); // the numbers come from here, not from a gents server
				el.setAttribute("show", "tokens");
				box.current.append(el);
				document.addEventListener("visibilitychange", back);
				return refresh();
			})
			.catch(() => {}); // the summary on the page still has the total

		return () => {
			gone = true;
			clearTimeout(timer);
			document.removeEventListener("visibilitychange", back);
			el?.remove();
		};
	}, [days]);

	return (
		<>
			<div ref={box} className="token-tracker" />
			<p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
				Counted from the logs on my computer. Updated {updated ?? updatedLabel}.
			</p>
		</>
	);
}
