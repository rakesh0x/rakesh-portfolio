import fs from "node:fs";
import path from "node:path";

export type Post = {
	slug: string;
	title: string;
	description: string;
	date: string;
	content: string;
};

const POSTS_DIR = path.join(process.cwd(), "content/blog");

function readPost(file: string): Post {
	const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
	const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
	if (!match) throw new Error(`${file} has no frontmatter`);

	const fields: Record<string, string> = {};
	for (const line of match[1].split("\n")) {
		const colon = line.indexOf(":");
		fields[line.slice(0, colon).trim()] = line
			.slice(colon + 1)
			.trim()
			.replace(/^"(.*)"$/, "$1");
	}
	const { title, description, date } = fields;
	if (!title || !description || !date) {
		throw new Error(`${file} needs a title, description and date`);
	}

	return {
		slug: file.replace(/\.md$/, ""),
		title,
		description,
		date,
		content: match[2].trim(),
	};
}

/** All posts, newest first. */
export function getPosts(): Post[] {
	return fs
		.readdirSync(POSTS_DIR)
		.filter(file => file.endsWith(".md"))
		.map(readPost)
		.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
