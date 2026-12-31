import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

// Another Vercel project serves these, so opening one takes a full page load.
const OTHER_APPS = ["/funding"];

export const isOtherApp = (path: string) => OTHER_APPS.includes(path);

type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

export function SiteLink({ href, ...props }: SiteLinkProps) {
	return isOtherApp(href) ? (
		<a href={href} {...props} />
	) : (
		<Link href={href} {...props} />
	);
}
