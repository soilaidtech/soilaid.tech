import OurOfferingsCatalogue from './our-offerings-catalogue'

export default function OurOfferingsComponent() {
	return (
		<section
			className="bg-[var(--surface-bg)] pt-16 sm:pt-24 xl:pt-40"
			id="our-offerings-section"
			aria-labelledby="our-offerings-headline"
		>
			<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 xl:px-12">
				<div
					className="mx-auto w-fit rounded-full bg-[var(--brand-light-green)] px-6 py-2 text-center"
					id="our-offerings-label-container"
				>
					<p
						className="text-[var(--brand-black)] font-semibold"
						id="our-offerings-label"
					>
						Our Offerings
					</p>
				</div>
				<div>
					<h2
						className="pt-8 text-center text-2xl font-bold text-[var(--brand-dark-green)] sm:text-3xl lg:text-[42px]"
						id="our-offerings-headline"
					>
						Our Offerings
					</h2>
					<p className="mx-auto mt-5 max-w-[60ch] px-4 text-center text-base text-[var(--ink)] sm:text-lg">
						Discover our sustainable agricultural products, waste
						management services and technology solutions.
					</p>
				</div>
				<div className="pt-8 sm:pt-12">
					<OurOfferingsCatalogue />
				</div>
			</div>
		</section>
	)
}
