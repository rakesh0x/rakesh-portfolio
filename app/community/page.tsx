import type { Metadata } from "next";
import Link from "next/link";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import { config } from "../config/config";

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "Community",
	description:
		"Connect with Rakesh Jha on GitHub and X (Twitter). Follow along as he builds TurboChat and other AI products.",
	keywords: [
		"Rakesh Jha Community",
		"Developer Community",
		"Open Source",
		"AI Community",
		"TurboChat",
	],
	alternates: {
		canonical: "/community",
	},
	openGraph: {
		title: "Connect with Rakesh Jha",
		description:
			"Follow Rakesh Jha on GitHub and X (Twitter) for updates on AI products, open source projects, and more.",
		url: "https://rakeshisanengineer.tech/community",
		siteName: "Rakesh Jha",
		images: [
			{
				url: "/ogs/ogs-bg.png",
				width: 1200,
				height: 630,
				alt: "Rakesh Jha Community",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Connect with Rakesh Jha",
		description:
			"Follow Rakesh Jha on GitHub and X (Twitter) for updates on AI products, open source projects, and more.",
		images: ["/ogs/ogs-bg.png"],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

export default function CommunityPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://rakeshisanengineer.tech" },
		{ name: "Community", url: "https://rakeshisanengineer.tech/community" },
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
				Let's Connect 🌐
			</h1>
			<p className="sr-only">
				Connect with Rakesh Jha on GitHub and X (Twitter). Follow along as he builds TurboChat and other AI products.
			</p>

			<div className="prose prose-neutral dark:prose-invert">
				<p>
					The best way to follow what I'm building is on{" "}
					<a href={config.socials.github} target="_blank" rel="noopener noreferrer">
						GitHub
					</a>{" "}
					and{" "}
					<a href={config.socials.twitter} target="_blank" rel="noopener noreferrer">
						X (Twitter)
					</a>
					. I share updates on TurboChat, side projects, and things I'm learning
					about AI and software engineering.
				</p>

				<h2>Where to Find Me</h2>
				<ul>
					<li>
						<strong>GitHub:</strong> Follow my open source work and side projects
					</li>
					<li>
						<strong>X (Twitter):</strong> Daily updates on what I'm building and learning
					</li>
					<li>
						<strong>Email:</strong> For direct inquiries, just{" "}
						<Link href="/contact">reach out</Link>
					</li>
				</ul>

				<div className="not-prose mt-4">
					<a
						href={config.socials.github}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-medium rounded-lg hover:bg-neutral-700 dark:hover:bg-neutral-300 transition-colors mr-4"
					>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
						GitHub
					</a>
					<a
						href={config.socials.twitter}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-2 px-4 py-2.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-medium rounded-lg hover:bg-neutral-700 dark:hover:bg-neutral-300 transition-colors"
					>
						<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
						Follow on X
					</a>
				</div>
			</div>
		</section>
	);
}
