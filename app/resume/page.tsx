import type { Metadata } from "next";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import WorkExperienceItem from "../components/work-experience-item";
import EducationItem from "../components/education-item";

import { config } from "../config/config";

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "Resume",
	description:
		"Rakesh Jha's resume: Founder of TurboChat. Full Stack AI Engineer experienced in AI, LLMs, React, Next.js, TypeScript & Node.js.",
	keywords: [
		"Rakesh Jha Resume",
		"AI Engineer Resume",
		"Full Stack Developer Resume",
		"TurboChat",
		"Software Engineer Resume",
		"Work Experience",
		"Hire Developer India",
		"TypeScript Developer Resume",
	],
	alternates: {
		canonical: "/resume",
	},
	openGraph: {
		type: "article",
		url: "https://rakeshisanengineer.tech/resume",
		title: "Resume - Full Stack AI Engineer | Rakesh Jha",
		siteName: "Rakesh Jha",
		description:
			"Founder of TurboChat. Full Stack AI Engineer experienced in AI, LLMs, React, Next.js, TypeScript & Node.js.",
		images: [
			{
				url: "/ogs/ogs-bg.png",
				width: 1200,
				height: 630,
				alt: "Rakesh Jha's Resume",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Resume - Full Stack AI Engineer | Rakesh Jha",
		description:
			"Founder of TurboChat. Full Stack AI Engineer experienced in AI, LLMs, React, Next.js, TypeScript & Node.js.",
		images: ["/ogs/ogs-bg.png"],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

const resumeData = {
	workExperience: [
		{
			company: "TurboChat",
			logo: "/Turbochatlogo.png",
			location: "Remote",
			website: config.companies.turbochat,
			positions: [
				{
					role: "Founder",
					period: "Jan 2026 - Present",
					workType: "Full-time",
					technologies: [
						"Next.js",
						"TypeScript",
						"RAG",
						"LLMs",
						"PostgreSQL",
						"OpenAI",
					],
					responsibilities: [
						"Building TurboChat — paste a URL, get a chatbot that knows your content",
						"Built a pipeline that crawls a site and generates a chatbot in under 10 seconds",
						"No scraping, no embedding setup, no infra to manage. Just a single embed script",
						"Designed response generation with source-based context to reduce hallucinations",
						"Built a widget system that works with React, Next.js, Webflow, and plain HTML",
					],
				},
			],
		},
		{
			company: "Caudal AI",
			logo: "/logos/caudal_labs_logo.jpeg",
			location: "Remote",
			website: config.companies.caudal,
			positions: [
				{
					role: "Product Development Engineer",
					period: "Feb 2026 - Present",
					workType: "Full-time",
					technologies: [
						"AI Training",
						"LLM Evaluation",
						"Model Benchmarking",
						"Python",
						"TypeScript",
						"Next.js",
					],
					responsibilities: [
						"Built products under gocaudal that helped modern AI trainers upskill in AI training, LLM evaluation, and model benchmarking",
						"Developed an evaluation layer for AI trainers to assess and improve their models",
						"Worked on various AI training platforms including Snorkel, Micro1, and Handshake",
						"Gained deep expertise in AI training pipelines, data labeling, and model evaluation workflows",
					],
				},
			],
		},
		{
			company: "Chakra Labs",
			logo: "/logos/chakra_labs_logo.jpeg",
			location: "Remote",
			website: config.companies.chakraLabs,
			positions: [
				{
					role: "Full Stack Developer",
					period: "Oct 2025 - Present",
					workType: "Full-time",
					technologies: [
						"Next.js",
						"TypeScript",
						"Node.js",
						"React",
						"Python",
					],
					responsibilities: [
						"Working on the Dojo project — an SPA for reinforcement learning workflows",
						"Building dashboards for monitoring and evaluating RL agents in real-time",
						"Live training visualizations and feedback loops so researchers can iterate faster",
						"Working closely with researchers to support whatever experiments they need",
					],
				},
			],
		},
		{
			company: "AiSolv.io",
			logo: "/logos/logo.png",
			location: "Remote",
			website: config.companies.aisolv,
			positions: [
				{
					role: "Full Stack Developer",
					period: "Dec 2025 - Jan 2026",
					workType: "Contract",
					technologies: [
						"n8n",
						"Python",
						"TypeScript",
						"AI Agents",
						"Node.js",
					],
					responsibilities: [
						"Built AI agents with n8n to automate internal workflows and customer-facing stuff",
						"Wrote a Python agent that scrapes leads from Twitter, LinkedIn, and Google Maps",
						"Cleaned, enriched, and deduplicated lead data so sales actually called the right people",
						"Piped everything straight into the platform. Outbound got way more efficient.",
					],
				},
			],
		},
		{
			company: "Alfastack Solutions Pvt. Ltd.",
			logo: "/logos/alfastack_solution_private_limited_logo.jpeg",
			location: "Remote",
			website: config.companies.alfastack,
			positions: [
				{
					role: "Full Stack AI Engineer",
					period: "Apr 2024 - Jan 2025",
					workType: "Full-time",
					technologies: [
						"Frappe",
						"LLMs",
						"Python",
						"JavaScript",
						"MCP",
						"Docker",
					],
					responsibilities: [
						"Built an end-to-end AI pipeline in 3 weeks — connecting Frappe with LLMs via MCP",
						"Automated manual ops, cut busywork by about 40%, improved customer retention",
						"Added AI analytics for real-time decision-making on dashboards",
						"Worked with the team on deployment, scaling, and not breaking things",
					],
				},
			],
		},
	],
	education: [
		{
			institution: "Noida International University, Noida, UP",
			logo: "",
			degree: "B.E. Computer Science and Engineering",
			period: "2023 - 2027",
			location: "Noida, India",
		},
	],
};

export default function WorkPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://rakeshisanengineer.tech" },
		{ name: "Resume", url: "https://rakeshisanengineer.tech/resume" },
	]);

	const profileJsonLd = {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		mainEntity: {
			"@type": "Person",
			name: "Rakesh Jha",
			url: "https://rakeshisanengineer.tech",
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
			alumniOf: [
				{
					"@type": "EducationalOrganization",
					name: "Noida International University",
				},
			],
			knowsAbout: [
				"AI",
				"LLMs",
				"React",
				"Next.js",
				"TypeScript",
				"Node.js",
				"PostgreSQL",
				"Docker",
			],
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
					__html: JSON.stringify(profileJsonLd),
				}}
			/>
			<div className="flex">
				<h1 className='font-medium text-2xl mb-2 tracking-tight font-["monospace"]'>
					My Resume 📝
				</h1>
			</div>
			<p className="sr-only">
				Professional resume of Rakesh Jha, a Full Stack AI Engineer from New Delhi, India. Founder of TurboChat, building a no-code AI chatbot platform. Full Stack Developer at Chakra Labs working on RL environments. Previously at AiSolv and Alfastack Solutions. Experienced in AI, LLMs, RAG, React, Next.js, TypeScript, Node.js, PostgreSQL, and Docker. Education includes a B.E. in Computer Science from Noida International University (CGPA: 8.2).
			</p>

			{/* Work Section */}
			<div className="prose prose-neutral dark:prose-invert">
				<h2 className="font-medium text-2xl mb-4">Work Experience</h2>
				{resumeData.workExperience.map((job, index) => (
					<WorkExperienceItem key={index} job={job} />
				))}
			</div>

			<hr className="my-6 border-neutral-100 dark:border-neutral-800" />

			{/* Education Section */}
			<div className="prose prose-neutral dark:prose-invert">
				<h2 className="font-medium text-2xl mb-4">Education</h2>
				{resumeData.education.map((edu, index) => (
					<EducationItem key={index} edu={edu} />
				))}
			</div>


		</section>
	);
}
