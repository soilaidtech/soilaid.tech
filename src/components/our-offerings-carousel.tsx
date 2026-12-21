'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import OfferingsCard from './offerings-card'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Offering } from '@/data/offerings'

interface OfferingsCarouselProps {
	offerings: readonly Offering[]
}

export default function OurOfferingsCarousel({
	offerings,
}: OfferingsCarouselProps) {
	const trackRef = useRef<HTMLDivElement>(null)
	const [canScrollLeft, setCanScrollLeft] = useState(false)
	const [canScrollRight, setCanScrollRight] = useState(false)
	const updateScrollState = useCallback(() => {
		const track = trackRef.current

		if (!track) return

		setCanScrollLeft(track.scrollLeft > 1)
		setCanScrollRight(
			track.scrollLeft < track.scrollWidth - track.clientWidth - 1
		)
	}, [])

	useEffect(() => {
		updateScrollState()

		window.addEventListener('resize', updateScrollState)
		return () => {
			window.removeEventListener('resize', updateScrollState)
		}
	}, [updateScrollState])

	const handleScroll = useCallback((event: MouseEvent<HTMLButtonElement>) => {
		const track = trackRef.current
		const card = track?.firstElementChild

		if (!track || !card) return

		const direction = event.currentTarget.value === 'next' ? 1 : -1

		const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0

		const distance = card.getBoundingClientRect().width + gap

		track.scrollBy({
			left: direction * distance,
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
				.matches
				? 'auto'
				: 'smooth',
		})
	}, [])

	return (
		<div className="relative mt-6">
			<div
				ref={trackRef}
				id="offerings-scroll-track"
				role="region"
				aria-label="Scrollable Offerings"
				tabIndex={0}
				onScroll={updateScrollState}
				className="grid grid-flow-col grid-rows-1 auto-cols-[100%] gap-x-6 overflow-x-auto snap-x snap-mandatory sm:auto-cols-[calc((100%_-_1.5rem)/2)] lg:auto-cols-[calc((100%_-_4rem)/3)] lg:gap-x-8"
			>
				{offerings.map((offering) => (
					<div key={offering.id} className="min-w-0 snap-start">
						<OfferingsCard offering={offering} />
					</div>
				))}
			</div>

			{(canScrollLeft || canScrollRight) && (
				<div className="pointer-events-none absolute inset-x-0 top-0 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
					<div className="relative col-start-1 row-start-1 aspect-square">
						<button
							type="button"
							value="previous"
							onClick={handleScroll}
							disabled={!canScrollLeft}
							aria-label="Previous Offering"
							aria-controls="offerings-scroll-track"
							className="pointer-events-auto absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--brand-dark-green)] shadow-lg disabled:opacity-40"
						>
							<ChevronLeft aria-hidden="true" size={24} />
						</button>
					</div>
					<div className="relative col-start-1 row-start-1 aspect-square sm:col-start-2 lg:col-start-3">
						<button
							type="button"
							value="next"
							onClick={handleScroll}
							disabled={!canScrollRight}
							aria-label="Next Offering"
							aria-controls="offerings-scroll-track"
							className="pointer-events-auto absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--brand-dark-green)] shadow-lg disabled:opacity-40"
						>
							<ChevronRight aria-hidden="true" size={24} />
						</button>
					</div>
				</div>
			)}
		</div>
	)
}
