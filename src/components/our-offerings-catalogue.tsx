'use client'

import { offerings, OfferingType } from '@/data/offerings'
import { useCallback, useState } from 'react'
import type { MouseEvent } from 'react'
import OfferingsCard from './offerings-card'

const categories: readonly {
	value: OfferingType
	label: string
}[] = [
	{ value: 'products', label: 'Products' },
	{ value: 'services', label: 'Services' },
	{ value: 'technology', label: 'Technology' },
]

export default function OurOfferingsCatalogue() {
	const [selectedType, setSelectedType] = useState<OfferingType>('products')
	const filteredOfferings = offerings.filter(
		(offering) => offering.type === selectedType
	)
	const handleCategoryChange = useCallback(
		(event: MouseEvent<HTMLButtonElement>) => {
			const category = categories.find(
				(item) => item.value === event.currentTarget.value
			)
			if (category) {
				setSelectedType(category.value)
			}
		},
		[]
	)

	return (
		<div>
			<div
				role="group"
				aria-label="Filter Offerings"
				className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"
			>
				{categories.map((category) => (
					<button
						key={category.value}
						type="button"
						value={category.value}
						onClick={handleCategoryChange}
						aria-pressed={selectedType === category.value}
						className={`px-3 py-3 text-sm font-semibold sm:px-6 sm:py-4 sm:text-base rounded-tl-[40px] rounded-tr-[24px] rounded-br-[40px] rounded-bl-[24px] focus-visible:outline
                            focus-visible:outline-2
                            focus-visible:outline-offset-2
                            focus-visible:outline-[var(--brand-dark-green)] ${
								selectedType === category.value
									? 'bg-[var(--brand-brown-500)] text-white'
									: 'text-[var(--brand-black)] hover:bg-[var(--hover-bg)]'
							}`}
					>
						{category.label}
					</button>
				))}
			</div>
			<div>
				{selectedType === 'technology' && (
					<p className="mt-6 text-[var(--ink)]">
						SafiTech — our technology ecosystem for waste management
						and circular manufacturing.
					</p>
				)}
				<div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
					{filteredOfferings.map((offering) => (
						<OfferingsCard key={offering.id} offering={offering} />
					))}
				</div>
			</div>
		</div>
	)
}
