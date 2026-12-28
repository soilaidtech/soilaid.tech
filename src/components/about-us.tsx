import Image from 'next/image'
import { CircleCheck } from 'lucide-react'

const benefits = [
	'Reduce waste through technology',
	'Improve soil health',
	'Promote livestock health',
]

type WasteImpact = {
	recoveredTonnesLowerBound: number
	reportingYear: number
}

const wasteImpact: WasteImpact = {
	recoveredTonnesLowerBound: 9,
	reportingYear: 2026,
}

function ImpactMetricsCard({ metrics }: { metrics: WasteImpact | null }) {
	return (
		<div className="mt-4 rounded-2xl bg-white p-5 text-[var(--brand-black)] shadow-lg sm:absolute sm:bottom-5 sm:left-5 sm:mt-0 sm:w-[260px]">
			<h3 className="font-semibold text-[var(--brand-dark-green)]">
				Environmental Impact
			</h3>
			<dl className="mt-3">
				<dt className="text-sm">Total waste recovered</dt>
				<dd className="mt-1 text-3xl font-bold tabular-nums text-[var(--brand-dark-green)]">
					{metrics?.recoveredTonnesLowerBound}+ tonnes
				</dd>
			</dl>
			<p className="mt-2 text-sm text-[var(--ink)]">
				{metrics?.reportingYear} reported impact
			</p>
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
