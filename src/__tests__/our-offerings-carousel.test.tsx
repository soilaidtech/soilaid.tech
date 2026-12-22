import OurOfferingsCarousel from '@/components/our-offerings-carousel'
import { offerings } from '@/data/offerings'
import { fireEvent, render, screen } from '@testing-library/react'

const technologyOfferings = offerings.filter(
	(offering) => offering.type === 'technology'
)

function renderCarousel(scrollWidth: number, clientWidth: number) {
	render(<OurOfferingsCarousel offerings={technologyOfferings} />)

	const track = screen.getByRole('region', {
		name: 'Scrollable Offerings',
	})

	const scrollBy = jest.fn()

	Object.defineProperties(track, {
		scrollWidth: { configurable: true, value: scrollWidth },
		clientWidth: { configurable: true, value: clientWidth },
		scrollLeft: { configurable: true, writable: true, value: 0 },
		scrollBy: { configurable: true, value: scrollBy },
	})

	fireEvent.scroll(track)

	return { track, scrollBy }
}

describe('Offerings carousel', () => {
	it('hides navigation when all offerings fit', () => {
		renderCarousel(1200, 1200)

		expect(
			screen.queryByRole('button', { name: 'Next Offering' })
		).not.toBeInTheDocument()

		expect(
			screen.queryByRole('button', { name: 'Previous Offering' })
		).not.toBeInTheDocument()
	})

	it('disable backwards navigation at the beginning', () => {
		renderCarousel(1272, 300)

		expect(
			screen.getByRole('button', { name: 'Previous Offering' })
		).toBeDisabled()

		expect(
			screen.getByRole('button', { name: 'Next Offering' })
		).toBeEnabled()
	})

	it('disables forward navigation at the end', () => {
		const { track } = renderCarousel(1272, 300)
		track.scrollLeft = 972
		fireEvent.scroll(track)
		expect(
			screen.getByRole('button', { name: 'Next Offering' })
		).toBeDisabled()

		expect(
			screen.getByRole('button', { name: 'Previous Offering' })
		).toBeEnabled()
	})

	it('scrolls forward by one card and its gap', () => {
		const { track, scrollBy } = renderCarousel(1272, 300)
		const card = track.firstElementChild

		if (!card) {
			throw new Error('Carousel card not found')
		}

		jest.spyOn(card, 'getBoundingClientRect').mockReturnValue(
			new DOMRect(0, 0, 300, 300)
		)

		track.style.columnGap = '24px'

		const originalMatchMedia = Object.getOwnPropertyDescriptor(
			window,
			'matchMedia'
		)

		Object.defineProperty(window, 'matchMedia', {
			configurable: true,
			value: jest.fn().mockReturnValue({ matches: false }),
		})

		try {
			fireEvent.click(
				screen.getByRole('button', { name: 'Next Offering' })
			)

			expect(scrollBy).toHaveBeenLastCalledWith({
				left: 324,
				behavior: 'smooth',
			})
		} finally {
			if (originalMatchMedia) {
				Object.defineProperty(window, 'matchMedia', originalMatchMedia)
			} else {
				Reflect.deleteProperty(window, 'matchMedia')
			}
			jest.restoreAllMocks()
		}
	})
})
