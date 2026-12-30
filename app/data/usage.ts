import { formatPostDate } from "../blog/format-date";
import usage from "./usage.json";

type Days = Record<string, Record<string, number>>;

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

/** Daily tokens per tool, with tools under 1% of the total grouped as "other". */
export function getUsage() {
	const saved = usage.days as unknown as Days;
	const totals: Record<string, number> = {};
	for (const tools of Object.values(saved)) {
		for (const [tool, n] of Object.entries(tools)) totals[tool] = (totals[tool] ?? 0) + n;
	}
	const total = sum(Object.values(totals));

	const days: Days = {};
	for (const [day, tools] of Object.entries(saved)) {
		days[day] = {};
		for (const [tool, n] of Object.entries(tools)) {
			const name = totals[tool] < total * 0.01 ? "other" : tool;
			days[day][name] = (days[day][name] ?? 0) + n;
		}
	}

	return {
		days,
		total,
		since: formatPostDate(Object.keys(saved)[0]),
		updated: usage.updated,
		updatedLabel: formatPostDate(usage.updated),
	};
}
