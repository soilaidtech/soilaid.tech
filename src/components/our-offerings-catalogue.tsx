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
		<div
			role="group"
			aria-label="Filter Offerings"
			className=" flex flex-wrap gap-2"
		>
			<div>
				{categories.map((category) => (
					<button
						key={category.value}
						type="button"
						value={category.value}
						onClick={handleCategoryChange}
						aria-pressed={selectedType === category.value}
						className={`px-6 py-4 font-semibold rounded-tl-[40px] rounded-tr-[24px] rounded-br-[40px] rounded-bl-[24px] ${
							selectedType === category.value
								? 'bg-[var(--brand-brown-500)] text-white'
								: 'text-[var(--brand-black)] hover:bg-[var(--hover-bg)]'
						}`}
					>
						{category.label}
					</button>
				))}
				{selectedType === 'technology' && (
					<p className="mt-6 text-[var(--ink)]">
						SafiTech — our technology ecosystem for waste management
						and circular manufacturing.
					</p>
				)}
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
					{filteredOfferings.map((offering) => (
						<OfferingsCard key={offering.id} offering={offering} />
					))}
				</div>
			</div>
		</div>
	)
}
