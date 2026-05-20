import { createFileRoute } from '@tanstack/react-router'
import { Blocks, LayoutDashboard, LayoutTemplate } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const Route = createFileRoute('/')({ component: Welcome })

interface Idea {
	icon: LucideIcon
	title: string
	description: string
	iconBg: string
	iconColor: string
	iconColorDark: string
}

const IDEAS: Idea[] = [
	{
		icon: LayoutTemplate,
		title: 'Landing page',
		description: 'Bring your product to life with a polished, conversion-ready page.',
		iconBg: 'rgba(208, 236, 26, 0.18)',
		iconColor: '#07401a',
		iconColorDark: '#d0ec1a',
	},
	{
		icon: LayoutDashboard,
		title: 'Dashboard',
		description: 'Visualize data, monitor metrics, and take action in one place.',
		iconBg: 'rgba(165, 149, 255, 0.18)',
		iconColor: '#151042',
		iconColorDark: '#a595ff',
	},
	{
		icon: Blocks,
		title: 'Custom app',
		description: 'Build any experience — forms, tools, portals, and more.',
		iconBg: 'rgba(255, 193, 22, 0.18)',
		iconColor: '#392b02',
		iconColorDark: '#ffc116',
	},
]

function Welcome() {
	return (
		<main className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-4 py-16">
			<div className="rise-in w-full max-w-3xl">
				<div className="mb-10 flex justify-center">
					<img src="/deco-light.svg" alt="deco" className="h-10 w-auto dark:hidden" />
					<img src="/deco-dark.svg" alt="deco" className="hidden h-10 w-auto dark:block" />
				</div>

				<div className="mb-10 text-center">
					<h1 className="mb-3 text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
						What are we
						<br />
						building today?
					</h1>
					<p className="text-base text-muted-foreground">
						Describe what you have in mind and watch it come to life.
					</p>
				</div>

				<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
					{IDEAS.map(({ icon: Icon, title, description, iconBg, iconColor, iconColorDark }, i) => (
						<article
							key={title}
							className="rise-in card-shadow rounded-xl bg-card p-6"
							style={{ border: '0.5px solid var(--border)', animationDelay: `${i * 80 + 140}ms` }}
						>
							<IdeaIcon Icon={Icon} bg={iconBg} color={iconColor} colorDark={iconColorDark} />
							<h2 className="mb-1 text-sm font-semibold text-foreground">
								{title}
							</h2>
							<p className="m-0 text-sm leading-relaxed text-muted-foreground">
								{description}
							</p>
						</article>
					))}
				</div>
			</div>
		</main>
	)
}

function IdeaIcon({
	Icon,
	bg,
	color,
	colorDark,
}: {
	Icon: LucideIcon
	bg: string
	color: string
	colorDark: string
}) {
	return (
		<div
			className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg"
			style={{ background: bg }}
		>
			<Icon
				size={15}
				strokeWidth={2}
				className="dark:hidden"
				style={{ color }}
			/>
			<Icon
				size={15}
				strokeWidth={2}
				className="hidden dark:block"
				style={{ color: colorDark }}
			/>
		</div>
	)
}
