import Image from 'next/image'

export default function OurProductsComponent() {
	return (
		<section
			className="bg-[var(--surface-bg)] pt-16 sm:pt-24 xl:pt-40"
			id="our-products-section"
			aria-labelledby="our-products-headline"
		>
			<div
				className="mx-auto w-fit rounded-full bg-[var(--brand-light-green)] px-6 py-2 text-center"
				id="our-products-label-container"
			>
				<p
					className="text-[var(--brand-black)] font-semibold"
					id="our-products-label"
				>
					Our Products
				</p>
			</div>
			<div>
				<h2
					className="pt-8 text-center text-2xl font-bold text-[var(--brand-dark-green)] sm:text-3xl lg:text-[42px]"
					id="our-products-headline"
				>
					Our Products
				</h2>
				<p className="mx-auto mt-5 max-w-[60ch] px-4 text-center text-base text-[var(--ink)] sm:text-lg">
					We Promote Sustainable Waste Recycling in Kenya
				</p>
			</div>

			<div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 xl:max-w-[1440px] xl:px-0 pt-12">
				<div role="tablist" className="products-tabs">
					<button
						role="tab"
						className="px-8 py-4 text-[var(--brand-white)] font-semibold rounded-full rounded-tl-[40px] rounded-tr-[24px] rounded-br-[40px] rounded-bl-[24px] bg-[var(--brand-brown-500)]"
					>
						Animal Feeds
					</button>
					<button
						role="tab"
						className="px-8 py-4 text-[var(--brand-black)] font-semibold"
					>
						Fertilisers
					</button>
				</div>
			</div>
		</section>
	)
}
