import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

const TITLE = "Software, Web & SEO Services in Lebanon";

export const metadata: Metadata = {
	// Sets the canonical. Without it this page inherits the homepage's from the
	// root layout, which tells search engines not to index it.
	...pageMetadata({
		title: TITLE,
		description:
			"Website design, custom software, SEO, Odoo implementation, and AWS consulting for businesses in Lebanon and MENA.",
		path: "/services",
	}),
	title: {
		// Bare, because the root layout's template appends the brand. The
		// template here is what gives child pages (odoo, aws-devops, ...) their
		// suffix, since a nested template stops the root one propagating.
		default: TITLE,
		template: "%s | JUSTECH",
	},
};

export default function ServicesLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
