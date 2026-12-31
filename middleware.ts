import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The project's original address. It serves the same site, so send it to the real domain.
const OLD_HOST = "allaboutrakesh.vercel.app";

export function middleware(request: NextRequest) {
	const host = request.headers.get("host") || "";
	if (host === OLD_HOST) {
		const { pathname, search } = request.nextUrl;
		return NextResponse.redirect(
			`https://rakeshisanengineer.tech${pathname}${search}`,
			301,
		);
	}
	if (host.startsWith("www.")) {
		const newUrl = new URL(request.url);
		newUrl.host = host.replace("www.", "");
		return NextResponse.redirect(newUrl, 301);
	}
}

export const config = {
	matcher: "/((?!_next/static|_next/image|favicon|funding/_next|funding/api).*)",
};
