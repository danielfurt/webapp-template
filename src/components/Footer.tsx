export default function Footer() {
	const year = new Date().getFullYear()

	return (
		<footer className="border-t border-border px-4 py-5">
			<div className="mx-auto flex max-w-5xl items-center justify-between">
				<p className="m-0 text-xs text-muted-foreground">
					&copy; {year} deco. All rights reserved.
				</p>
				<a
					href="https://decocms.com"
					target="_blank"
					rel="noreferrer"
					className="text-xs font-medium text-muted-foreground no-underline transition hover:text-foreground"
				>
					Built with deco
				</a>
			</div>
		</footer>
	)
}
