export default function robots() {
	return {
		rules: [
			{
				userAgent: "*",
				allow: "/",
				disallow: ["/api/"],
			},
			{
				userAgent: "Googlebot",
				allow: "/",
				crawlDelay: 0,
			},
		],
		sitemap: "https://rakeshisanengineer.tech/sitemap.xml",
		host: "https://rakeshisanengineer.tech",
	};
}
