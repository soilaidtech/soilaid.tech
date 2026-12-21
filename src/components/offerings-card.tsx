import { Offering } from '@/data/offerings'
import Image from 'next/image'

interface OfferingsCardProps {
	offering: Offering
}

export default function OfferingsCard({ offering }: OfferingsCardProps) {
	return (
		<article className="flex min-w-0 flex-col">
			<div className="relative aspect-[430/532] overflow-hidden rounded-[20px]">
				{offering.imageSrc && (
					<Image
						src={offering.imageSrc}
						alt={offering.imageAlt}
						fill
						className="object-cover"
						sizes="(min-width: 1440px) 430px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
					/>
				)}
			</div>
			<h3 className="mt-4 text-xl font-semibold text-[var(--brand-black)] sm:mt-6 sm:text-2xl">
				{offering.name}
			</h3>
			<p className="mt-2 text-base text-[var(--ink)] sm:mt-3">
				{offering.description}
			</p>
		</article>
	)
}
