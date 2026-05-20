import { Link } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'

export default function Header() {
	return (
		<header className="sticky top-0 z-50 border-b border-border bg-background/80 px-4 backdrop-blur-md">
			<nav className="mx-auto flex max-w-5xl items-center py-3">
				<Link to="/" className="inline-flex items-center no-underline">
					<img src="/deco-light.svg" alt="deco" className="h-6 w-auto dark:hidden" />
					<img src="/deco-dark.svg" alt="deco" className="hidden h-6 w-auto dark:block" />
				</Link>

				<div className="ml-auto">
					<ThemeToggle />
				</div>
			</nav>
		</header>
	)
}
