import { Offering } from '@/data/offerings'
import Image from 'next/image'

interface OfferingsCardProps {
	offering: Offering
}

export default function OfferingsCard({ offering }: OfferingsCardProps) {
	return (
		<article className="flex flex-col py-4">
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
			<h3 className="mt-6 text-2xl font-semibold text-[var(--brand-black)]">
				{offering.name}
			</h3>
			<p className="mt-3 text-base text-[var(--ink)]">
				{offering.description}
			</p>
		</article>
	)
}
