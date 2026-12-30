import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomMDX } from "app/components/mdx";
import calculateEstimateReadingTime from "app/utils/calculateEstimateReadingTime";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import { formatPostDate } from "../format-date";
import { getPosts } from "../posts";

const siteUrl = "https://rakeshisanengineer.tech";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
	return getPosts().map(({ slug }) => ({ slug }));
}

const findPost = (slug: string) => getPosts().find(post => post.slug === slug);

export function generateMetadata({ params }: Props): Metadata {
	const post = findPost(params.slug);
	if (!post) return {};
	const { title, description, date, slug } = post;
	const images = [{ url: "/ogs/ogs-bg.png", width: 1200, height: 630, alt: title }];

	return {
		title: { absolute: title },
		description,
		alternates: { canonical: `/blog/${slug}` },
		openGraph: {
			type: "article",
			title,
			description,
			url: `${siteUrl}/blog/${slug}`,
			siteName: "Rakesh Jha",
			publishedTime: date,
			authors: [siteUrl],
			images,
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images,
			creator: "@shittyengineer9",
			site: "@shittyengineer9",
		},
	};
}

export default function BlogPostPage({ params }: Props) {
	const post = findPost(params.slug);
	if (!post) notFound();
	const url = `${siteUrl}/blog/${post.slug}`;

	const articleJsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.title,
		description: post.description,
		datePublished: post.date,
		url,
		mainEntityOfPage: url,
		image: `${siteUrl}/ogs/ogs-bg.png`,
		author: { "@type": "Person", name: "Rakesh Jha", url: siteUrl },
	};
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: siteUrl },
		{ name: "Blog", url: `${siteUrl}/blog` },
		{ name: post.title, url },
	]);

	return (
		<article>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
			/>
			<h1 className="font-medium text-2xl mb-2 tracking-tight">{post.title}</h1>
			<p className="text-sm text-neutral-600 dark:text-neutral-400 mb-8">
				<time dateTime={post.date}>{formatPostDate(post.date)}</time>
				{" · "}
				{calculateEstimateReadingTime(post.content)} read
			</p>
			<div className="prose prose-neutral dark:prose-invert">
				<CustomMDX source={post.content} />
			</div>
			<p className="mt-10 text-sm">
				<Link href="/blog" className="underline underline-offset-4">
					All posts
				</Link>
			</p>
		</article>
	);
}
