import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import bannerImage1 from '../../public/assets/images/banner-image-1.png'
import bannerImage2 from '../../public/assets/images/banner-image-2.jpg'
import dotOrnamentImage from '../../public/assets/images/dot-ornament.svg'
import spiralArrowImage from '../../public/assets/images/group-8.svg'
import bigCircularLinesImage from '../../public/assets/images/big_circular_lines.svg'
import group9Image from '../../public/assets/images/group-9.svg'
import HeroRegistrationForm from './hero-registration-form'

export default function HeroComponent() {
	return (
		<section
			className="relative isolate overflow-hidden bg-[var(--surface-bg)] xl:w-full xl:min-w-0"
			id="hero-section"
			aria-labelledby="hero-headline"
		>
			<div
				className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 xl:max-w-[1440px] xl:px-0"
				id="hero-container"
			>
				<div
					className="grid grid-cols-1 items-center gap-8 py-12 sm:py-16 md:grid-cols-2 xl:relative xl:block xl:aspect-[1440/830] xl:py-0"
					id="hero-layout"
				>
					<div
						className="relative order-2 mx-auto w-full max-w-[500px] xl:absolute xl:left-0 xl:top-0 xl:mx-0 xl:w-[39%] xl:max-w-none"
						id="hero-primary-image-container"
					>
						<div
							className="relative aspect-square w-full overflow-hidden rounded-[20px]"
							id="hero-primary-image-frame"
						>
							<Image
								src={bannerImage1}
								alt="waste collection truck"
								fill
								priority
								className="object-cover"
								id="hero-banner-image"
							/>
						</div>

						<Image
							src={dotOrnamentImage}
							alt=""
							width={120}
							height={120}
							className="pointer-events-none absolute -bottom-10 -left-8 -z-10 opacity-70 xl:top-[87%] xl:bottom-auto xl:left-[6.5%] xl:w-[23%] xl:h-auto"
							id="hero-dot-ornament"
						/>
						<Image
							src={bigCircularLinesImage}
							alt=""
							width={700}
							height={700}
							className="pointer-events-none absolute -left-24 -top-20 -z-10 opacity-80 xl:left-[-58%] xl:top-[-71.5%] xl:w-[187%] xl:max-w-none xl:h-auto"
							id="hero-big-circular-lines-ornament"
						/>
					</div>

					<div className="contents" id="hero-content-container">
						<h1
							className="text-center sm:text-[clamp(2.2rem,4vw+1rem,4.2rem)] order-1 md:col-span-2 font-black leading-tight text-[var(--text-primary)] [font-family:'DM_Sans',Helvetica,sans-serif] text-[clamp(2.2rem,4vw+1rem,4.2rem)] xl:absolute xl:left-[30.49%] xl:top-[5.30%] xl:pt-8 xl:h-[25.06%] xl:w-[54.72%] xl:z-10"
							id="hero-headline"
						>
							Sustainable Waste <br className="hidden sm:block" />
							Solutions for a <br className="hidden sm:block" />
							<span
								className="mt-2 inline-block rounded-lg bg-[var(--brand-dark-green)] px-4 py-2 text-[clamp(1.6rem,2.2vw+1rem,3rem)] font-extrabold text-[var(--brand-light-green)] shadow-md xl:absolute xl:left-[9.77%] xl:top-[104.33%] xl:h-[58.17%] xl:w-[85.15%] xl:mt-0 xl:flex xl:items-center xl:justify-center"
								id="hero-headline-accent"
							>
								Greener Future
							</span>
						</h1>

						<Image
							src={spiralArrowImage}
							alt=""
							width={230}
							height={150}
							className="mx-auto hidden xl:block mt-4 opacity-80 xl:absolute xl:left-[52.5%] xl:top-[37.23%] xl:mt-0 xl:mx-0 xl:w-[17.66%] xl:h-auto xl:z-[5]"
							id="hero-spiral-arrow"
						/>

						<HeroRegistrationForm />

						<p
							className="mx-auto order-4 md:order-5 md:col-span-2 mt-6 max-w-[60ch] text-center text-base sm:text-lg text-[var(--ink)] xl:absolute xl:left-[4%] xl:top-[80%] xl:m-0 xl:w-[58%] xl:max-w-none xl:text-left"
							id="hero-description"
						>
							SoilAid Technologies, founded in 2023 in Kirinyaga
							County, integrates waste and farm management
							technologies to improve soil health, reduce waste,
							and foster environmental sustainability in Kenya.
						</p>
					</div>
					<div
						className="relative order-5 md:order-3 mx-auto w-full max-w-[260px] sm:max-w-[320px] xl:absolute xl:right-0 xl:top-[31.45%] xl:mx-0 xl:w-[31.60%] xl:max-w-none"
						id="hero-secondary-image-container"
					>
						<div
							className="relative aspect-square w-full rounded-b-full overflow-hidden"
							id="hero-secondary-image-frame"
						>
							<Image
								src={bannerImage2}
								alt="hands planting a tree"
								fill
								priority
								className="object-cover"
								id="hero-secondary-image"
							/>
						</div>

						<Image
							src={group9Image}
							alt=""
							width={220}
							height={220}
							className="pointer-events-none absolute -right-10 -top-6 -z-10 opacity-70 xl:right-0 xl:top-[-46%] xl:w-[31.5%] xl:h-auto"
							id="hero-secondary-ornament"
						/>
					</div>
				</div>
			</div>
			<div
				className="relative flex justify-center pb-4 xl:absolute xl:inset-x-0 xl:bottom-2 xl:pb-0"
				id="hero-scroll-indicator"
			>
				<a
					href="#our-offerings-section"
					aria-label="Explore our offerings"
					id="hero-scroll-circle"
					className="flex size-[72px] items-center justify-center rounded-full border-[1.5px] border-[var(--brand-dark-green)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
				>
					<ArrowDown
						size={42}
						strokeWidth={1.25}
						className="text-[var(--brand-dark-green)]"
						aria-hidden="true"
						id="hero-scroll-arrow"
					/>
				</a>
			</div>
		</section>
	)
}
