import type { Metadata } from "next";

interface SEOMetadataProps {
	title: string;
	description: string;
	canonical: string;
	keywords?: string[];
	ogImage?: string;
	type?: "website" | "article";
	publishedTime?: string;
}

export function generateSEOMetadata({
	title,
	description,
	canonical,
	keywords = [],
	ogImage = "/ogs/ogs-bg.png",
	type = "website",
	publishedTime,
}: SEOMetadataProps): Metadata {
	const baseUrl = "https://rakeshisanengineer.tech";
	const fullUrl = `${baseUrl}${canonical}`;
	const fullTitle = title === "Rakesh Jha" ? title : `${title} | Rakesh Jha`;

	const metadata: Metadata = {
		metadataBase: new URL(baseUrl),
		title: fullTitle,
		description,
		keywords,
		alternates: {
			canonical,
		},
		openGraph: {
			title: fullTitle,
			description,
			url: fullUrl,
			siteName: "Rakesh Jha",
			images: [
				{
					url: ogImage,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
			type,
			...(publishedTime && type === "article" ? { publishedTime } : {}),
		},
	twitter: {
		card: "summary_large_image",
		title: fullTitle,
		description,
		images: [
			{
				url: ogImage,
				width: 1200,
				height: 630,
				alt: title,
			},
		],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				"max-video-preview": -1,
				"max-image-preview": "large",
				"max-snippet": -1,
			},
		},
	};

	return metadata;
}

// Common keywords across the site
export const commonKeywords = [
	"Rakesh Jha",
	"AI Engineer",
	"Full Stack Developer",
	"React",
	"Next.js",
	"TypeScript",
	"Node.js",
];
