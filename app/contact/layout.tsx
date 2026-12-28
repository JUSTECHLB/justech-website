import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
	title: "Contact Us in Beirut, Lebanon",
	description:
		"Talk to JUSTECH about scaling revenue, automating operations, or modernizing your technology. Beirut, Lebanon.",
	path: "/contact",
});

export default function ContactLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return children;
}
