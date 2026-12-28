import Image from 'next/image'
import { CircleCheck, TrendingUp, TrendingDown, Minus } from 'lucide-react'

type WasteImpact = {
	recoveredTonnesLowerBound: number
	reportingYear: number
}
type MonthlyWasteIntake = {
	month: string
	tonnes: number
}
const benefits = [
	'Reduce waste through technology',
	'Improve soil health',
	'Promote livestock health',
]

const wasteImpact: WasteImpact = {
	recoveredTonnesLowerBound: 9,
	reportingYear: 2026,
}
const monthlyWasteIntake: MonthlyWasteIntake[] = [
	{ month: 'Feb', tonnes: 3500 },
	{ month: 'Mar', tonnes: 4000 },
	{ month: 'Apr', tonnes: 1600 },
]

const totalTonnes = monthlyWasteIntake.reduce(
	(total, record) => total + record.tonnes,
	0
)

const growth = calculateGrowth(
	monthlyWasteIntake[2].tonnes,
	monthlyWasteIntake[1].tonnes
)

function calculateGrowth(current: number, previous: number): number | null {
	if (previous <= 0) {
		return null
	}
	return ((current - previous) / previous) * 100
}

function GrowthIndicator({ growth }: { growth: number | null }) {
	if (growth === null) {
		return null
	}
	const Icon = growth > 0 ? TrendingUp : growth < 0 ? TrendingDown : Minus

	return (
		<span
			className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold} ${
				growth > 0
					? 'bg-green-100 text-green-800'
					: growth < 0
						? 'bg-red-100 text-red-800'
						: 'bg-gray-100 text-gray-700'
			}
		`}
		>
			<Icon size={14} aria-hidden="true" />
			{growth > 0 ? '+' : ''}
			{growth.toFixed(1)}%
		</span>
	)
}

function WasteIntakeChart({ data }: { data: MonthlyWasteIntake[] }) {
	if (data.length === 0) {
		return null
	}
	const maximum = Math.max(...data.map((item) => item.tonnes), 0) || 1
	return (
		<figure className="mt-4">
			<div className="flex h-24  items-end gap-2">
				{data.map((item) => (
					<div
						key={item.month}
						className="flex h-full flex-1 items-end"
					>
						<div
							className="w-full rounded-t bg-[var(--brand-dark-green)]"
							style={{
								height: `${(item.tonnes / maximum) * 100}%`,
							}}
						></div>
					</div>
				))}
			</div>
			<div className="mt-2 flex justify-between">
				{data.map((item) => (
					<span key={item.month} className="text-xs">
						{item.month}
					</span>
				))}
			</div>
			<figcaption className="mt-2 text-xs">
				Monthly waste recovery (tonnes)
			</figcaption>
		</figure>
	)
}

function ImpactMetricsCard({ metrics }: { metrics: WasteImpact | null }) {
	return (
		<div className="mt-4 rounded-2xl border border-white/30 bg-white/50 p-5 shadow-lg backdrop-blur-md text-[var(--brand-black)] sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:w-[260px]">
			<h3 className="font-semibold text-[var(--brand-dark-green)]">
				Environmental Impact
			</h3>

			<p className="mt-2 text-sm text-[var(--ink)]">
				{metrics?.reportingYear} reported impact
			</p>
			<p className="text-3xl font-bold text-[var(--brand-dark-green)]">
				{totalTonnes.toFixed(1)} tonnes
			</p>
			<GrowthIndicator growth={growth} />
			<p className="text-xs">April vs March 2026</p>
			<WasteIntakeChart data={monthlyWasteIntake} />
		</div>
	)
}

export default function AboutUsComponent() {
	return (
		<section
			id="about-us-section"
			aria-labelledby="about-us-headline"
			className="bg-[var(--surface-bg)] pt-16 sm:pt-24 xl:pt-40"
		>
			<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-12">
				<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
					<div className="relative">
						<Image
							src="/assets/images/about-us.svg"
							height={650}
							width={650}
							alt="A hand planting a tree in fertile soil"
							className="aspect-square w-full rounded-[20px] max-w-[650px] object-cover"
							sizes="(min-width: 1024px) 50vw, 100vw"
						/>

						<ImpactMetricsCard metrics={wasteImpact} />
					</div>
					<div id="" className="flex flex-col items-start gap-6">
						<p
							id=""
							className="w-fit rounded-full bg-[var(--brand-light-green)] px-6 py-2 font-semibold text-[var(--brand-black)]"
						>
							About Us
						</p>
						<h2
							id="about-us-headline"
							className="text-2xl font-bold leading-tight text-[var(--brand-dark-green)] sm:text-3xl lg:text-[42px]"
						>
							Transforming Waste into Thriving Farms
						</h2>
						<p
							id=""
							className="text-base leading-relaxed text-[var(--ink)] sm:text-lg"
						>
							SoilAid Technologies is a sustainability company
							based in Kirinyaga County, established in 2023.
						</p>
						<ul className="space-y-4">
							{benefits.map((benefit) => (
								<li
									key={benefit}
									className="flex items-start gap-3 text-[var(--ink)]"
								>
									<CircleCheck
										className="mt-0.5 size-5 shrink-0 text-[var(--brand-dark-green)]"
										aria-hidden="true"
									/>
									<span>{benefit}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	)
}
