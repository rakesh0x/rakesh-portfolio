import Link from "next/link";
import Image from "next/image";
import Badge from "./components/Badge";
import ArrowIcon from "./components/ArrowIcon";
import type { Metadata } from "next";
import Separator from "./components/separator";
import GitHubCalendar from "react-github-calendar";
import { config } from "./config/config";
import ExperienceCounter from "./components/experience-counter";
import { TokenTracker } from "./components/token-tracker";
import { getUsage } from "./data/usage";

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "Rakesh Jha - Building AI Products",
	description:
		"Rakesh Jha is a full-stack AI engineer and founder of TurboChat. Building AI products, RAG systems, and scalable web applications from New Delhi, India.",
	keywords: [
		"Rakesh Jha",
		"Full Stack AI Engineer",
		"AI Developer",
		"TurboChat",
		"React Developer",
		"Next.js Developer",
		"TypeScript Developer",
		"Node.js Developer",
		"AI Engineer",
		"New Delhi Developer",
		"Freelance Developer India",
		"Portfolio",
	],
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: "Rakesh Jha - Building AI Products",
		description:
			"Full-stack AI engineer and founder of TurboChat. Building AI products, RAG systems, and scalable web applications from New Delhi, India.",
		url: "https://rakeshisanengineer.tech",
		siteName: "Rakesh Jha",
		images: [
			{
				url: "https://rakeshisanengineer.tech/ogs/ogs-bg.png",
				width: 1200,
				height: 630,
				alt: "Rakesh Jha - AI Engineer & Founder",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Rakesh Jha - Building AI Products",
		description:
			"Full-stack AI engineer and founder of TurboChat. Building AI products, RAG systems, and scalable web applications from New Delhi, India.",
		images: ["https://rakeshisanengineer.tech/ogs/ogs-bg.png"],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

export default function Page() {
	const usage = getUsage();
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: "Rakesh Jha",
		url: "https://rakeshisanengineer.tech",
		image: "https://rakeshisanengineer.tech/ogs/ogs-bg.png",
		jobTitle: "Full Stack AI Engineer",
		worksFor: [
			{
				"@type": "Organization",
				name: "TurboChat",
				url: config.companies.turbochat,
			},
			{
				"@type": "Organization",
				name: "Chakra Labs",
				url: config.companies.chakraLabs,
			},
		],
		sameAs: [
			config.socials.github,
			config.socials.twitter,
			config.socials.linkedin,
		],
		knowsAbout: [
			"AI",
			"LLMs",
			"RAG Systems",
			"React",
			"Next.js",
			"TypeScript",
			"Node.js",
			"Full Stack Development",
		],
		address: {
			"@type": "PostalAddress",
			addressLocality: "New Delhi",
			addressCountry: "India",
		},
	};

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<p className="sr-only">
				Rakesh Jha is an AI engineer and founder based in New Delhi. He builds TurboChat, works with Chakra Labs, and makes things with code.
			</p>
			<header className="mb-6">
				<div className="flex items-center gap-3 mb-2 flex-wrap">
					<h1 className='font-medium text-2xl tracking-tight font-["monospace"]'>
						Hey, I'm Rakesh Jha 👋
					</h1>
					{config.profile.availableForFreelance && (
						<span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800 rounded-full">
							<span className="relative flex h-2 w-2">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
								<span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
							</span>
							Available for freelance
						</span>
					)}
				</div>
				<p className="text-lg prose prose-neutral dark:prose-invert">
					I write code, build AI stuff, and run TurboChat. Based in New Delhi.
				</p>
				<p className="mt-2 prose prose-neutral dark:prose-invert">
					Longer version? <Link href="/story">Read my story →</Link>
				</p>
			</header>

			<video
				src="/launch/launch.mp4"
				poster="/launch/poster.jpg"
				width={1920}
				height={1080}
				controls
				playsInline
				preload="none"
				aria-label="28-second animated introduction: a stickman Rakesh builds OpenCardboard, TurboChat and a web server. Captions are shown in the video."
				className="w-full h-auto rounded-lg border border-neutral-200 dark:border-neutral-800"
			/>

			<Separator />

			<div className="mb-8 prose prose-neutral dark:prose-invert">
				<h2>What I Do</h2>
				<p>
					I'm building{" "}
					<span className="not-prose">
						<Badge href={config.companies.turbochat}>
							TurboChat
						</Badge>
					</span>
					— you give it a website URL and it turns into an AI chatbot that
					actually knows your stuff. No scraping, no complex setup. 600+ people
					have signed up so far.
				</p>
				<p>
					At{" "}
					<span className="not-prose">
						<Badge href={config.companies.chakraLabs}>
							Chakra Labs
						</Badge>
					</span>
					, I work on the Dojo project — a platform for RL researchers. I build
					dashboards and tools so they can focus on experiments instead of
					fighting with frontend code.
				</p>
				<p>
					Before that, I built AI agents at{" "}
					<span className="not-prose">
						<Badge href={config.companies.aisolv}>
							AiSolv
						</Badge>
					</span>
					— automated lead gen, internal workflows, that kind of stuff. And at{" "}
					<span className="not-prose">
						<Badge href={config.companies.alfastack}>
							Alfastack Solutions
						</Badge>
					</span>
					, I connected Frappe with LLMs to automate operations. Details on my{" "}
					<Link href="/resume">resume</Link>.
				</p>
			</div>

			<Separator />

			<div className="mb-8 prose prose-neutral dark:prose-invert">
				<h2>How I Work</h2>
				<p>
					I just like building things that work. I've made a bunch of different
					stuff — a blockchain verifier, a voice AI agent, an image-to-dataset
					tool, a developer memory layer. The common thread is I ship it and fix
					it later if needed.
				</p>
				<p>
					Frontend, backend, AI, infra — I'll work on whatever it takes to get
					it done. I don't overthink architecture. I just start building.
				</p>
			</div>

			<Separator />

			<div className="mb-8">
				<div className="prose prose-neutral dark:prose-invert">
					<h2>AI Tokens</h2>
					<p className="sr-only">
						Rakesh Jha has used {usage.total.toLocaleString("en-US")} tokens in AI
						coding tools since {usage.since}.
					</p>
				</div>
				<TokenTracker days={usage.days} updated={usage.updated} />
				<p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
					Counted from the logs on my computer. Updated {usage.updatedLabel}.
				</p>
			</div>

			<Separator />

			<div className="mb-8 prose prose-neutral dark:prose-invert">
				<h2>GitHub Contributions</h2>
				<p className="sr-only">
					Rakesh Jha's GitHub contribution graph showing open-source coding activity. Actively contributes to repositories involving AI, TypeScript, Go, React, and Node.js projects on GitHub as rakesh0x.
				</p>
				<GitHubCalendar username="rakesh0x" />
			</div>

			<div className="prose prose-neutral dark:prose-invert mt-8">
				<article className="text-xs sm:hidden lg:block">
					Press ⌘+K to navigate with your keyboard.
				</article>
			</div>

			<nav aria-label="Quick links to connect with Rakesh Jha">
				<h2 className="sr-only">Get in Touch</h2>
				<ul className="flex flex-col md:flex-row mt-8 space-x-0 md:space-x-4 space-y-2 md:space-y-0 font-sm text-neutral-600 dark:text-neutral-300">
					<li>
						<a
							className="flex items-center hover:text-neutral-800 dark:hover:text-neutral-100 transition-all"
							rel="noopener noreferrer"
							target="_blank"
							href={config.socials.github}
						>
							<ArrowIcon />
							<p className="h-7 ml-2">GitHub</p>
						</a>
					</li>
					<li>
						<a
							className="flex items-center hover:text-neutral-800 dark:hover:text-neutral-100 transition-all"
							rel="noopener noreferrer"
							target="_blank"
							href={config.socials.twitter}
						>
							<ArrowIcon />
							<p className="h-7 ml-2">Follow me on X</p>
						</a>
					</li>
				</ul>

				<div>
					<a
						className="flex items-center hover:text-neutral-800 dark:hover:text-neutral-100 transition-all text-neutral-600 dark:text-neutral-300 mt-3"
						rel="noopener noreferrer"
						target="_blank"
						href={`mailto:${config.socials.email}?subject=Hello Rakesh!`}
					>
						<p className="h-7">
							<span className="mr-2 text-neutral-600">📧</span>
							{config.socials.email}
						</p>
						<span className="sr-only">Send an email to Rakesh Jha for freelance inquiries or collaboration</span>
					</a>
				</div>
			</nav>
		</section>
	);
}
