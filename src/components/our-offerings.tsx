import OfferingsCard from '@/components/offerings-card'
import { offerings } from '@/data/offerings'

const products = offerings.filter((offering) => offering.type === 'products')

export default function OurOfferingsComponent() {
	return (
		<section
			className="bg-[var(--surface-bg)] pt-16 sm:pt-24 xl:pt-40 px-16"
			id="our-offerings-section"
			aria-labelledby="our-offerings-headline"
		>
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

			<div className="mx-auto max-w-[var(--max-width)] px-4 sm:px-6 xl:max-w-[1440px] xl:px-0 pt-12">
				<div role="tablist" className="offerings-tabs">
					<button
						role="tab"
						className="px-8 py-4 text-white font-semibold rounded-full rounded-tl-[40px] rounded-tr-[24px] rounded-br-[40px] rounded-bl-[24px] bg-[var(--brand-brown-500)]"
					>
						Products
					</button>
					<button
						role="tab"
						className="px-8 py-4 text-[var(--brand-black)] font-semibold"
					>
						Services
					</button>
					<button
						role="tab"
						className="px-8 py-4 text-[var(--brand-black)] font-semibold"
					>
						Technology
					</button>
				</div>
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{products.map((offering) => (
						<OfferingsCard key={offering.id} offering={offering} />
					))}
				</div>
			</div>
		</section>
	)
}
