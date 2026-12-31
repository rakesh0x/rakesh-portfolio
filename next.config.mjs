const ContentSecurityPolicy = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' www.googletagmanager.com www.google-analytics.com cdn.vercel-insights.com vercel.live va.vercel-scripts.com;
    style-src 'self' 'unsafe-inline';
    img-src * blob: data:;
    media-src 'self';
    connect-src * www.google-analytics.com;
    font-src 'self' data:;
    frame-src 'self' platform.twitter.com;
`;

const securityHeaders = [
	{
		key: "Content-Security-Policy",
		value: ContentSecurityPolicy.replace(/\n/g, "").replace(/\s+/g, " ").trim(),
	},
	{
		key: "Referrer-Policy",
		value: "strict-origin-when-cross-origin",
	},
	{
		key: "X-Frame-Options",
		value: "DENY",
	},
	{
		key: "X-Content-Type-Options",
		value: "nosniff",
	},
	{
		key: "X-DNS-Prefetch-Control",
		value: "on",
	},
	{
		key: "Strict-Transport-Security",
		value: "max-age=31536000; includeSubDomains; preload",
	},
	{
		key: "Permissions-Policy",
		value: "camera=(), microphone=(), geolocation=()",
	},
];

const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**.vercel.app",
				port: "",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "avatars.githubusercontent.com",
				port: "",
				pathname: "/**",
			},
		],
	},
	trailingSlash: false,
	rewrites() {
		return {
			// The funding newspaper is its own Vercel project. This has to come first:
			// later, Vercel has already renamed the paper's data requests to .rsc files.
			beforeFiles: ["/funding", "/funding/:path*"].map((source) => ({
				source,
				destination: `https://the-daily-raise.vercel.app${source}`,
			})),
			// Static demos copied from their own repos.
			afterFiles: ["eval-trust", "tailor-check"].map((name) => ({
				source: `/${name}`,
				destination: `/${name}/index.html`,
			})),
		};
	},
	headers() {
		return [
			{
				source: "/(.*)",
				headers: securityHeaders,
			},
		];
	},
};

export default nextConfig;
