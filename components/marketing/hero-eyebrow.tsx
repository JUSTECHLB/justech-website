/**
 * The pill above a hero headline. It sits inside the H1 so the heading carries
 * the plain search term as well as the brand line.
 */
export default function HeroEyebrow({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<>
			<span className="block w-fit max-w-full px-4 py-2 mb-6 bg-blue/10 rounded-full text-blue-light text-sm font-medium leading-normal tracking-normal">
				{children}
			</span>
			<span className="sr-only">: </span>
		</>
	);
}
