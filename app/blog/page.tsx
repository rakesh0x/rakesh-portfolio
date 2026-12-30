import type { Metadata } from "next";
import Link from "next/link";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import { formatPostDate } from "./format-date";
import { getPosts } from "./posts";

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "Blog",
	description:
		"Thoughts on building AI products, software engineering, and things I'm learning.",
	keywords: [
		"Rakesh Jha Blog",
		"AI Blog",
		"Software Engineering",
		"TurboChat",
		"AI Products",
	],
	alternates: {
		canonical: "/blog",
	},
	openGraph: {
		title: "Blog — Rakesh Jha",
		description:
			"Thoughts on building AI products, software engineering, and things I'm learning.",
		url: "https://rakeshisanengineer.tech/blog",
		siteName: "Rakesh Jha",
		images: [
			{
				url: "/ogs/ogs-bg.png",
				width: 1200,
				height: 630,
				alt: "Rakesh Jha's Blog",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Blog — Rakesh Jha",
		description:
			"Thoughts on building AI products, software engineering, and things I'm learning.",
		images: ["/ogs/ogs-bg.png"],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

export default function BlogPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://rakeshisanengineer.tech" },
		{ name: "Blog", url: "https://rakeshisanengineer.tech/blog" },
	]);

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<h1 className='font-medium text-2xl mb-6 tracking-tight font-["monospace"]'>
				Blog ✍️
			</h1>
			<p className="sr-only">
				Blog posts by Rakesh Jha about building AI products, software engineering, and things he's learning.
			</p>

			<ul className="space-y-8">
				{getPosts().map(post => (
					<li key={post.slug}>
						<Link href={`/blog/${post.slug}`} className="group block">
							<h2 className="font-medium text-lg tracking-tight group-hover:underline underline-offset-4">
								{post.title}
							</h2>
							<p className="mt-1 text-neutral-700 dark:text-neutral-300">
								{post.description}
							</p>
							<time
								dateTime={post.date}
								className="mt-1 block text-sm text-neutral-600 dark:text-neutral-400"
							>
								{formatPostDate(post.date)}
							</time>
						</Link>
					</li>
				))}
			</ul>
		</section>
	);
}
