import type { Metadata } from "next";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import ProjectCard from "../components/project-card";

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "Projects",
	description:
		"Explore projects by Rakesh Jha: TurboChat, TrustChain, Clientside Voice AI, Shadow, and more. AI, full stack, and blockchain projects.",
	keywords: [
		"Rakesh Jha Projects",
		"AI Projects",
		"TurboChat",
		"RAG Chatbot",
		"React Projects",
		"Next.js Projects",
		"Open Source",
		"Full Stack Projects",
		"Blockchain Projects",
	],
	alternates: {
		canonical: "/projects",
	},
	openGraph: {
		title: "Projects - AI & Full Stack | Rakesh Jha",
		description:
			"Explore projects by Rakesh Jha: TurboChat, TrustChain, Clientside Voice AI, Shadow, and more. AI, full stack, and blockchain projects.",
		url: "https://rakeshisanengineer.tech/projects",
		siteName: "Rakesh Jha",
		images: [
			{
				url: "/ogs/ogs-bg.png",
				width: 1200,
				height: 630,
				alt: "Rakesh Jha's Projects",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Projects - AI & Full Stack | Rakesh Jha",
		description:
			"Explore projects by Rakesh Jha: TurboChat, TrustChain, Clientside Voice AI, Shadow, and more.",
		images: ["/ogs/ogs-bg.png"],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

const projectsData = [
	{
		project: "OpenCardboard (100+ GitHub stars)",
		description:
			"An open-source video editor you talk to. Type what you want and it cuts pauses, adds captions and syncs cuts to music on a real timeline. Your video files stay on your computer.",
		technologies: ["Electron", "React", "TypeScript", "ffmpeg", "MCP"],
		website: "/opencardboard",
		category: "AI",
		workType: "Open source",
	},
	{
		project: "TurboChat (600+ signups)",
		description:
			"Paste a website URL, get an AI chatbot that actually knows your content. No complex setup. Built with RAG so answers stay accurate. People seem to like it.",
		technologies: ["Next.js", "TypeScript", "RAG", "LLMs", "PostgreSQL"],
		website: "https://turbochat.live",
		category: "AI",
		workType: "Founder",
	},
	{
		project: "The Daily Raise",
		description:
			"A newspaper of startup funding that updates itself while you read. All day it reads 28 news feeds and works out who raised how much and from whom. You can search every raise by sector, country and size.",
		technologies: ["Next.js", "TypeScript", "RSS", "Vercel Blob"],
		website: "/funding",
		category: "News",
		workType: "Personal",
	},
	{
		project: "Eval Trust",
		description:
			"When an AI agent's score drops, did the agent get worse, or did some runs crash? Move a slider to see how crashes change the score, or compare two of your own jobs in the browser.",
		technologies: ["Python", "JavaScript", "AI evals"],
		website: "/eval-trust",
		category: "AI",
		workType: "Open source",
	},
	{
		project: "Tailor Check",
		description:
			"Finds AI resume rewrites that claim more than the original resume does without telling the person. Shows how one small prompt edit made the problem worse.",
		technologies: ["TypeScript", "LLMs", "AI evals"],
		website: "/tailor-check",
		category: "AI",
		workType: "Open source",
	},
	{
		project: "GeoAI (formerly GeoWorks, beta)",
		description:
			"Monitors how often your brand gets cited in ChatGPT, Perplexity, Gemini, and Claude. Scans 800+ authoritative sources, finds citation gaps your competitors are exploiting, and recommends fixes. Includes a content optimizer based on KDD 2024 GEO research.",
		technologies: ["Next.js", "TypeScript", "AI", "Analytics"],
		website: "https://geoworks.site",
		category: "AI",
		workType: "Personal",
	},
	{
		project: "TrustChain",
		description:
			"Store documents on Ethereum + IPFS so they can't be tampered with. Uses smart contracts for verification. A blockchain thing I built to learn Solidity.",
		technologies: ["Next.js", "Solidity", "Ethers.js", "IPFS"],
		website: "https://trust-chain-xi.vercel.app/",
		category: "Blockchain",
		workType: "Personal",
	},
	{
		project: "Clientside Voice AI",
		description:
			"A voice AI agent that runs in the browser. Talks back in real-time using WebRTC and LiveKit. No server-side voice processing needed.",
		technologies: ["Next.js", "WebRTC", "LiveKit", "OpenAI", "TypeScript"],
		website: "https://clientside-voice.vercel.app",
		category: "AI",
		workType: "Personal",
	},
	{
		project: "Shadow",
		description:
			"Watches what you do in your browser and terminal, then gives you context when you come back. Like a memory layer for developers. Local-first, so your data stays with you.",
		technologies: ["TypeScript", "AI", "Developer Tools"],
		website: "https://github.com/rakesh0x/shadow",
		category: "AI",
		workType: "Personal",
	},
	{
		project: "Magnified",
		description:
			"Turns images into datasets for ML training. Built because preprocessing was taking forever. Cut the time by about 60%.",
		technologies: ["Python", "ML", "TypeScript", "Next.js"],
		website: "#",
		category: "AI",
		workType: "Personal",
	},
	{
		project: "QuickLearn.ai",
		description:
			"Feed it a topic, get a quick summary. Built to help me study faster. Uses AI to generate concise learning material.",
		technologies: ["Next.js", "TypeScript", "AI", "OpenAI"],
		website: "https://quicklearn-ai.vercel.app",
		category: "AI",
		workType: "Personal",
	},
	{
		project: "tinyhttp",
		description:
			"Built an HTTP server from scratch using raw TCP in Go. No frameworks, just sockets. Wanted to really understand how the web works under the hood.",
		technologies: ["Go"],
		website: "https://github.com/rakesh0x/tinyhttp",
		category: "Backend",
		workType: "Personal",
	},
];



export default function ProjectsPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: "Rakesh Jha's Projects",
		description:
			"Portfolio of projects built by Rakesh Jha, including AI applications and open-source contributions.",
		url: "https://rakeshisanengineer.tech/projects",
		author: {
			"@type": "Person",
			name: "Rakesh Jha",
			url: "https://rakeshisanengineer.tech",
		},
		mainEntity: {
			"@type": "ItemList",
			itemListElement: projectsData.map((project, index) => ({
				"@type": "ListItem",
				position: index + 1,
				item: {
					"@type": "SoftwareApplication",
					name: project.project,
					description: project.description,
					applicationCategory: "WebApplication",
					url: new URL(project.website, "https://rakeshisanengineer.tech/projects").toString(),
				},
			})),
		},
	};

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://rakeshisanengineer.tech" },
		{ name: "Projects", url: "https://rakeshisanengineer.tech/projects" },
	]);

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<h1 className="font-medium text-2xl mb-4 tracking-tight">Projects 🚀</h1>
			<p className="sr-only">
				A showcase of projects built by Rakesh Jha, including AI applications, full stack web apps, blockchain projects, and developer tools. Projects use technologies like React, Next.js, TypeScript, Go, Python, Solidity, and various AI/LLM frameworks. Includes both personal projects and professional work.
			</p>

			{/* Projects Section */}
			<div className="prose prose-neutral dark:prose-invert">
				{projectsData.map((project, index) => (
					<ProjectCard
						key={index}
						title={project.project}
						description={project.description}
						technologies={project.technologies}
						website={project.website}
						category={project.category}
						workType={project.workType}
					/>
				))}
			</div>

			{/* Open Source Contributions Section */}
			{/* <h2 className="font-medium text-2xl mb-4">Open Source Contributions</h2>
      <p className="prose prose-neutral dark:prose-invert">
        These are various open-source projects maintained by me, as well as
        those to which I have contributed throughout my programming journey.
      </p>
      <div className="prose prose-neutral dark:prose-invert mt-4">
        {openSourceData.map((contribution, index) => (
          <ProjectCard
            key={index}
            title={contribution.project}
            logo={contribution.logo}
            description={contribution.description}
            technologies={contribution.technologies}
            website={contribution.website}
          />
        ))}
      </div> */}
		</section>
	);
}
