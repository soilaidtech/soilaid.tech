import OurOfferingsCatalogue from '@/components/our-offerings-catalogue'
import {
	within,
	screen,
	render,
	fireEvent,
	getByRole,
} from '@testing-library/react'

function getDisplayedOfferings() {
	const catalogue = screen.getByRole('region', {
		name: 'Scrollable Offerings',
	})

	return within(catalogue)
		.getAllByRole('heading', { level: 3 })
		.map((heading) => heading.textContent)
}

describe('Offerings catalogue', () => {
	it('displays products by default', () => {
		render(<OurOfferingsCatalogue />)

		expect(getDisplayedOfferings()).toEqual([
			'Dried Black Soldier Fly Larvae',
			'Frass Fertiliser',
			'Live Black Soldier Fly Larvae',
		])

		expect(
			screen.getByRole('button', { name: 'Products' })
		).toHaveAttribute('aria-pressed', 'true')
	})

	it('displays services when Services is selected', () => {
		render(<OurOfferingsCatalogue />)

		fireEvent.click(screen.getByRole('button', { name: 'Services' }))

		expect(getDisplayedOfferings()).toEqual([
			'Waste Collection',
			'Waste Processing',
			'Community Development and Training',
		])

		expect(
			screen.getByRole('button', { name: 'Services' })
		).toHaveAttribute('aria-pressed', 'true')

		expect(
			screen.getByRole('button', { name: 'Products' })
		).toHaveAttribute('aria-pressed', 'false')
	})

	it('displays technology when Technology is selected', () => {
		render(<OurOfferingsCatalogue />)

		fireEvent.click(screen.getByRole('button', { name: 'Technology' }))

		expect(getDisplayedOfferings()).toEqual([
			'ColonyTrace',
			'SafiDere',
			'SafiCiti',
			'SafiWeb',
		])

		expect(
			screen.getByRole('button', { name: 'Products' })
		).toHaveAttribute('aria-pressed', 'false')

		expect(
			screen.getByRole('button', { name: 'Services' })
		).toHaveAttribute('aria-pressed', 'false')

		expect(
			screen.getByRole('button', { name: 'Technology' })
		).toHaveAttribute('aria-pressed', 'true')
	})

	it('allows users to return to Products category', () => {
		render(<OurOfferingsCatalogue />)
		fireEvent.click(screen.getByRole('button', { name: 'Technology' }))
		fireEvent.click(screen.getByRole('button', { name: 'Products' }))

		expect(getDisplayedOfferings()).toHaveLength(3)

		expect(
			screen.getByRole('button', { name: 'Products' })
		).toHaveAttribute('aria-pressed', 'true')
	})
})
