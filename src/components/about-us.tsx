import Image from 'next/image'

export default function AboutUsComponent() {
	return (
		<section
			id="about-us-section"
			aria-labelledby="about-us-headline"
			className="bg-[var-(--surface-bg)] pt-16 sm:pt-24 xl:pt-40"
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
							sizes="(min-width: 1024px) 50vw, 100vw)"
						/>
					</div>
					<div id="">
						<p id="">About Us</p>
						<h2 id="about-us-headline">
							Transforming Waste into Thriving Farms
						</h2>
						<p id="">
							SoilAid Technologies is a sustainability company
							based in Kirinyaga County, established in 2023.
						</p>
					</div>
				</div>
				{/* <div>
					<ul>
						<li>Leveraging Technology to Reduce Waste</li>
						<li>Boost Soil Health</li>
						<li>Promote livestock health</li>
					</ul>
					<button type="button">More About Us</button>
					<div>
						<p>Recycled waste</p>
						<p>Total Tonnes Recycled</p>
						<p>2,453</p>
						<ArrowUp /> 80%
						<div>GRAPH</div>
					</div>
				</div> */}
			</div>
		</section>
	)
}
