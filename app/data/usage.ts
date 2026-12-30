import { formatPostDate } from "../blog/format-date";
import { type Days, groupTools } from "./group-tools";
import usage from "./usage.json";

/** The totals built into the site, shown until the live ones arrive. */
export function getUsage() {
	const saved = usage.days as unknown as Days;
	return {
		...groupTools(saved),
		since: formatPostDate(Object.keys(saved)[0]),
		updatedLabel: formatPostDate(usage.updated),
	};
}
