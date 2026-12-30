import type { Metadata } from "next";
import Link from "next/link";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import Separator from "../components/separator";
import Badge from "../components/Badge";
import { config } from "../config/config";

const storyDescription =
	"From learning C in a college classroom to founding TurboChat — Rakesh Jha on building AI products, experimenting with LLMs, and shipping things that matter.";

const ogImage = {
	url: "/ogs/ogs-bg.png",
	width: 1200,
	height: 630,
	alt: "Rakesh Jha — Full Stack AI Engineer and Founder",
};

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "My Story",
	description: storyDescription,
	keywords: [
		"Rakesh Jha",
		"Rakesh Jha Story",
		"Rakesh Jha Biography",
		"AI Engineer India",
		"Developer from New Delhi",
		"TurboChat",
		"Full Stack AI Engineer Journey",
		"Software Engineer Biography",
	],
	alternates: {
		canonical: "/story",
	},
	openGraph: {
		type: "article",
		locale: "en_US",
		url: "https://rakeshisanengineer.tech/story",
		title: "My Story — From Classroom Code to AI Products",
		siteName: "Rakesh Jha",
		description: storyDescription,
		images: [ogImage],
	},
	twitter: {
		card: "summary_large_image",
		title: "My Story — From Classroom Code to AI Products",
		description: storyDescription,
		images: [ogImage],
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

export default function StoryPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://rakeshisanengineer.tech" },
		{ name: "My Story", url: "https://rakeshisanengineer.tech/story" },
	]);

	const articleJsonLd = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: "My Story",
		name: "My Story — Rakesh Jha",
		description: storyDescription,
		url: "https://rakeshisanengineer.tech/story",
		image: ogImage.url,
		inLanguage: "en-US",
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": "https://rakeshisanengineer.tech/story",
		},
		author: {
			"@type": "Person",
			name: "Rakesh Jha",
			url: "https://rakeshisanengineer.tech",
			jobTitle: "Full Stack AI Engineer / Founder",
			address: {
				"@type": "PostalAddress",
				addressLocality: "New Delhi",
				addressCountry: "IN",
			},
		},
		publisher: {
			"@type": "Person",
			name: "Rakesh Jha",
			url: "https://rakeshisanengineer.tech",
		},
	};

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(articleJsonLd),
				}}
			/>
			<h1 className='font-medium text-2xl mb-6 tracking-tight font-["monospace"]'>
				My Story 📖
			</h1>
			<p className="sr-only">{storyDescription}</p>

			<div className="prose prose-neutral dark:prose-invert">
				<p>
					I'm Rakesh. I build stuff with code and run{" "}
					<span className="not-prose">
						<Badge href={config.companies.turbochat}>
							TurboChat
						</Badge>
					</span>
					. Here's how I got here.
				</p>
			</div>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>School and College</h2>
				<p>
					Grew up in New Delhi. Normal middle-class life, nothing unusual. School
					was fine, I wasn't especially good or especially bad at anything. Didn't touch code
					until I joined Noida International University for CS.
				</p>
				<p>
					First year was mostly C and Java in class. I did the assignments, showed
					up for exams. It wasn't until later that I started coding for fun —
					building random things, breaking them, figuring out why they broke.
				</p>
			</div>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>First Job</h2>
				<p>
					April 2024, I joined{" "}
					<span className="not-prose">
						<Badge href={config.companies.alfastack}>
							Alfastack Solutions
						</Badge>
					</span>
					. My title was Full Stack AI Engineer but honestly I was just figuring
					things out as I went. Built an AI pipeline in three weeks that connected
					Frappe with LLMs. It cut manual work by 40%. That's when I realized code
					can actually move numbers.
				</p>
				<p>
					Then at{" "}
					<span className="not-prose">
						<Badge href={config.companies.aisolv}>
							AiSolv
						</Badge>
					</span>
					, I built automation agents — lead scrapers, workflow stuff, whatever
					saved people time.
				</p>
			</div>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>Chakra Labs</h2>
				<p>
					At{" "}
					<span className="not-prose">
						<Badge href={config.companies.chakraLabs}>
							Chakra Labs
						</Badge>
					</span>
					, I'm on the Dojo project. It's a platform for RL researchers. I build
					the frontend — dashboards, training viz, that sort of thing. The
					requirements change a lot because research moves fast. You just have to
					keep up.
				</p>
			</div>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>Starting TurboChat</h2>
				<p>
					I started TurboChat in early 2026. The idea was dead simple — paste a
					URL, get a chatbot. No setup, no infrastructure. It just works.
				</p>
				<p>
					It's at 600+ signups now. What I learned building it is that people
					don't care about your tech stack. They care if the thing solves their
					problem.
				</p>
			</div>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>Random Stuff I've Built</h2>
				<p>
					A blockchain document verifier. A voice AI agent that runs in the
					browser. An image-to-dataset tool for ML. A developer memory layer
					called Shadow. A Go HTTP server from scratch. A GEO tool that tracks
					AI citations.
				</p>
				<p>
					I just build whatever seems interesting at the time. Some of it works,
					some doesn't. I learn either way.
				</p>
			</div>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>Now</h2>
				<p>
					Still in college (NIU, CS). Balancing classes with building TurboChat
					and working with Chakra. I don't have it all figured out — I just keep
					building.
				</p>
				<p>
					Dates and tech stacks on my{" "}
					<Link href="/resume">resume</Link>. Projects{" "}
					<Link href="/projects">here</Link>. Wanna talk?{" "}
					<Link href="/contact">Email me</Link>.
				</p>
			</div>
		</section>
	);
}
