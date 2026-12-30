import type { Metadata } from "next";
import Link from "next/link";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import Separator from "../components/separator";

const siteUrl = "https://rakeshisanengineer.tech";
const pageUrl = `${siteUrl}/opencardboard`;
const repoUrl = "https://github.com/rakesh0x/OpenCardboard";
const downloadUrl = `${repoUrl}/releases/latest`;

const title = "OpenCardboard: Open-Source AI Video Editor That Runs Locally";
const description =
	"Edit video by typing what you want. OpenCardboard cuts pauses, adds captions and syncs cuts to music on a real timeline, and your video files stay on your computer. Free and MIT licensed.";

const ogImage = {
	url: "/opencardboard/og.png",
	width: 1200,
	height: 630,
	alt: "OpenCardboard video editor with a captioned clip on the timeline",
};

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: { absolute: title },
	description,
	alternates: {
		canonical: "/opencardboard",
	},
	openGraph: {
		type: "website",
		url: pageUrl,
		title,
		siteName: "Rakesh Jha",
		description,
		images: [ogImage],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: [ogImage],
		creator: "@shittyengineer9",
		site: "@shittyengineer9",
	},
};

const quickStart = `brew install ffmpeg whisper-cpp
git clone https://github.com/rakesh0x/OpenCardboard
cd OpenCardboard
pnpm install
pnpm dev`;

export default function OpenCardboardPage() {
	const softwareJsonLd = {
		"@context": "https://schema.org",
		"@type": "SoftwareApplication",
		name: "OpenCardboard",
		description,
		url: pageUrl,
		image: `${siteUrl}${ogImage.url}`,
		applicationCategory: "MultimediaApplication",
		operatingSystem: "macOS, Windows, Linux",
		license: "https://opensource.org/license/mit",
		sameAs: repoUrl,
		downloadUrl,
		offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
		author: { "@type": "Person", name: "Rakesh Jha", url: siteUrl },
	};

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: siteUrl },
		{ name: "Projects", url: `${siteUrl}/projects` },
		{ name: "OpenCardboard", url: pageUrl },
	]);

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
			/>

			<h1 className="font-medium text-2xl mb-2 tracking-tight">
				OpenCardboard
			</h1>
			<p className="text-lg text-neutral-700 dark:text-neutral-300">
				A video editor you talk to. Type &ldquo;cut out the pauses&rdquo; and
				watch the timeline change. Your video files stay on your computer.
			</p>

			<div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-5 mb-6">
				<a
					href={downloadUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="rounded-md bg-neutral-900 text-white dark:bg-white dark:text-black px-4 py-2 text-sm font-medium transition-opacity hover:opacity-80"
				>
					Download for Mac
				</a>
				<a
					href={repoUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="text-sm font-medium underline underline-offset-4"
				>
					View on GitHub
				</a>
				<span className="text-sm text-neutral-600 dark:text-neutral-400">
					Free, MIT licensed, 100+ stars. Needs Apple Silicon.
				</span>
			</div>

			<figure>
				<video
					src="/opencardboard/demo.mp4"
					poster="/opencardboard/poster.jpg"
					width={1600}
					height={1200}
					autoPlay
					muted
					loop
					playsInline
					controls
					aria-label="Screen recording: OpenCardboard removes the pauses from a clip, then adds captions that highlight each word"
					className="w-full h-auto rounded-lg border border-neutral-200 dark:border-neutral-800"
				/>
				<figcaption className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
					Recorded in the real app, on a clip from one of my YouTube Shorts. A
					script ran these edits using the same tools the AI chat uses. No sound.
				</figcaption>
			</figure>

			<Separator />

			<div className="prose prose-neutral dark:prose-invert">
				<h2>What you can ask for</h2>
				<ul>
					<li>
						<strong>Cut the boring parts.</strong> It finds the pauses and
						repeated takes in your speech and removes them.
					</li>
					<li>
						<strong>Add captions.</strong> They are timed to each word, with the
						current word highlighted if you like.
					</li>
					<li>
						<strong>Cut to the beat.</strong> It finds the beat in your music and
						lines up the cuts.
					</li>
					<li>
						<strong>Edit by what was said.</strong> For example, &ldquo;show the
						brushes whenever I mention them&rdquo;.
					</li>
				</ul>
				<p>
					Every change lands on a normal timeline, so you can adjust it by hand or
					undo it. It only edits footage you import. It never generates fake
					video.
				</p>

				<h2>What stays on your computer</h2>
				<p>
					Your video files are never uploaded. Transcription and beat detection run
					on your machine.
				</p>
				<p>
					The chat needs an AI model, and you choose which one. With Ollama,
					everything stays local. With Anthropic, OpenAI or Google, the model gets
					text such as your transcript, and sometimes single frames, but not your
					video files.
				</p>

				<h2>Use it from Claude Code or Cursor</h2>
				<p>
					OpenCardboard has a built-in MCP server, so your own AI agent can edit the
					open project. It is off by default. To turn it on, open a project and click
					&ldquo;MCP off&rdquo; in the top bar.
				</p>

				<h2>Try it</h2>
				<p>
					On a Mac with an Apple chip,{" "}
					<a href={downloadUrl} target="_blank" rel="noopener noreferrer">
						download the app
					</a>{" "}
					and drag it into Applications. Apple hasn&rsquo;t notarised it yet, so
					macOS blocks it the first time. Try to open it once, then go to System
					Settings, Privacy &amp; Security, and click &ldquo;Open Anyway&rdquo;.
				</p>
				<p>
					On Windows, Linux or an Intel Mac, run it from source. You need Node 20 or
					newer, pnpm, ffmpeg and whisper.cpp. With Homebrew on a Mac, that is:
				</p>
				<pre className="text-neutral-900 dark:text-neutral-100">
					<code className="text-inherit">{quickStart}</code>
				</pre>
				<p>
					The app window says &ldquo;Cutboard&rdquo;. That is the app&rsquo;s name;
					OpenCardboard is the project.
				</p>

				<h2>Read more</h2>
				<ul>
					<li>
						<Link href="/blog/video-editor-ai-agents-can-control">
							How I built a video editor that AI agents can control
						</Link>
					</li>
					<li>
						<Link href="/blog/open-source-cardboard-alternatives">
							Open-source alternatives to Cardboard
						</Link>
					</li>
				</ul>
				<p>
					Found a bug or want a feature?{" "}
					<a href={`${repoUrl}/issues`} target="_blank" rel="noopener noreferrer">
						Open an issue
					</a>
					. You can also see <Link href="/projects">my other projects</Link>.
				</p>
			</div>
		</section>
	);
}
