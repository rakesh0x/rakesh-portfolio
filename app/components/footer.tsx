import {
	EnvelopeSimple,
	GithubLogo,
	LinkedinLogo,
	XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { FC } from "react";
import { config } from "../config/config";

const socialLinks = [
	{
		name: "Email",
		url: `mailto:${config.socials.email}`,
		logo: EnvelopeSimple,
	},
	{
		name: "GitHub",
		url: config.socials.github,
		logo: GithubLogo,
	},
	{
		name: "X",
		url: config.socials.twitter,
		logo: XLogo,
	},
	{
		name: "LinkedIn",
		url: config.socials.linkedin,
		logo: LinkedinLogo,
	},
];

const Footer: FC = () => {
	return (
		<footer className="mt-8" aria-label="Footer">
			<h2 className="sr-only">Connect with Rakesh Jha on social media</h2>
			<p className="sr-only">
				Follow Rakesh Jha on GitHub, X (Twitter), and LinkedIn. Send an email to get in touch about AI consulting or freelance projects.
			</p>
			<nav aria-label="Social media links" className="flex justify-center">
				<ul className="flex gap-4">
					{socialLinks.map((social, index) => (
					<li key={index}>
						<a
							href={social.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${social.name} - Connect with Rakesh Jha`}
							className="inline-block p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full"
						>
							<social.logo size={24} aria-hidden="true" />
						</a>
					</li>
					))}
				</ul>
			</nav>
		</footer>
	);
};

export default Footer;
