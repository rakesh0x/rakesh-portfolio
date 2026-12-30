// pages/ContactPage.tsx

import type { Metadata } from "next";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import Image from "next/image";
import Separator from "../components/separator";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { config } from "../config/config";

export const metadata: Metadata = {
	metadataBase: new URL("https://rakeshisanengineer.tech"),
	title: "Contact",
	description:
		"Get in touch with Rakesh Jha for AI consulting, freelance projects, collaborations, or job opportunities.",
	keywords: [
		"Contact Rakesh Jha",
		"Hire AI Engineer",
		"Freelance Developer India",
		"AI Consulting",
		"Full Stack Developer for Hire",
	],
	alternates: {
		canonical: "/contact",
	},
	openGraph: {
		title: "Contact Rakesh Jha - AI Engineer & Founder",
		description:
			"Get in touch with Rakesh Jha for AI consulting, freelance projects, collaborations, or job opportunities.",
		url: "https://rakeshisanengineer.tech/contact",
		siteName: "Rakesh Jha",
		images: [
			{
				url: "/ogs/ogs-bg.png",
				width: 1200,
				height: 630,
				alt: "Contact Rakesh Jha",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Contact Rakesh Jha - AI Engineer & Founder",
		description:
			"Get in touch with Rakesh Jha for AI consulting, freelance projects, collaborations, or job opportunities.",
		images: ["/ogs/ogs-bg.png"],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

export default function ContactPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://rakeshisanengineer.tech" },
		{ name: "Contact", url: "https://rakeshisanengineer.tech/contact" },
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
				Contact 📧
			</h1>
			<p className="sr-only">
				Contact Rakesh Jha, Full Stack AI Engineer available for AI consulting, freelance projects, and collaboration. Based in New Delhi, India. Specializing in AI, LLMs, React, Next.js, TypeScript, and Node.js development.
			</p>

			{/* Email Contact */}
			<div className="prose prose-neutral dark:prose-invert">
				<p>Feel free to reach out to me via email:</p>
				<div className="flex items-center mb-4">
					<EnvelopeSimple size={24} />
					<a
						href={`mailto:${config.socials.email}`}
						className="underline text-sm ml-1"
					>
						{config.socials.email}
					</a>
				</div>

				<Separator />

				<p>
					Whether it's AI consulting, building a product together, or just a
					conversation about tech — reach out and I'll get back to you.
				</p>
			</div>
		</section>
	);
}
