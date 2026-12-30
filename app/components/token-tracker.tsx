"use client";

import { useEffect, useRef } from "react";

type Days = Record<string, Record<string, number>>;

type GentsElement = HTMLElement & {
	update(state: Record<string, unknown>): void;
};

/**
 * Shows saved daily totals in the gents widget (public/gents, MIT, by Karan Handa).
 * src="none" keeps it from looking for a live server.
 */
export function TokenTracker({ days, updated }: { days: Days; updated: string }) {
	const box = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let el: GentsElement | undefined;
		let gone = false;
		const script = "/gents/gents.js";
		import(/* webpackIgnore: true */ script)
			.then(() => {
				if (gone || !box.current) return;
				el = document.createElement("a-gents") as GentsElement;
				el.setAttribute("src", "none");
				el.setAttribute("show", "tokens");
				box.current.append(el);
				const now = Date.now();
				el.update({ now, at: now, today: updated, delay: 1, agents: [], last: null, days, cost: {} });
			})
			.catch(() => {}); // the summary below still has the total
		return () => {
			gone = true;
			el?.remove();
		};
	}, [days, updated]);

	return <div ref={box} className="token-tracker" />;
}
