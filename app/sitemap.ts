import { getPosts } from "./blog/posts";

export default async function sitemap() {
	const baseUrl = "https://rakeshisanengineer.tech";

	const routes = [
		{
			url: baseUrl,
			lastModified: "2026-07-01T00:00:00.000Z",
			changeFrequency: "weekly" as const,
			priority: 1.0,
		},
		{
			url: `${baseUrl}/story`,
			lastModified: "2026-07-01T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/projects`,
			lastModified: "2026-07-01T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/funding`,
			lastModified: "2026-12-31T00:00:00.000Z",
			changeFrequency: "hourly" as const,
			priority: 0.9,
		},
		{
			url: `${baseUrl}/opencardboard`,
			lastModified: "2026-12-30T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.9,
		},
		{
			url: `${baseUrl}/eval-trust`,
			lastModified: "2026-12-30T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.7,
		},
		{
			url: `${baseUrl}/tailor-check`,
			lastModified: "2026-12-30T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.7,
		},
		{
			url: `${baseUrl}/resume`,
			lastModified: "2026-07-01T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: "2026-07-01T00:00:00.000Z",
			changeFrequency: "yearly" as const,
			priority: 0.5,
		},
		{
			url: `${baseUrl}/community`,
			lastModified: "2026-07-01T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.6,
		},
	];

	const posts = getPosts();
	const blogRoutes = [
		{
			url: `${baseUrl}/blog`,
			lastModified: posts[0]?.date,
			changeFrequency: "weekly" as const,
			priority: 0.8,
		},
		...posts.map(post => ({
			url: `${baseUrl}/blog/${post.slug}`,
			lastModified: post.date,
			changeFrequency: "monthly" as const,
			priority: 0.7,
		})),
	];

	return [...routes, ...blogRoutes];
}
