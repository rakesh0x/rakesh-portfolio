const SITE_URL = process.env.APP_URL || "https://rakeshisanengineer.tech";

export const GET = async (req: Request) => {
	const rss = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
    <title><![CDATA[Rakesh Jha]]></title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss" rel="self" type="application/rss+xml" />
    <description><![CDATA[Rakesh Jha - Building AI products. Founder of TurboChat.]]></description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    </channel>
    </rss>`;

	return new Response(rss, {
		headers: {
			"Content-Type": "application/xml",
		},
	});
};
