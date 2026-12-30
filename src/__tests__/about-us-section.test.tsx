import { render, screen, within } from '@testing-library/react'
import AboutUsComponent from '@/components/about-us'

describe('AboutUsComponent', () => {
	beforeEach(() => {
		render(<AboutUsComponent />)
	})

	it('renders the accessible about us section', () => {
		expect(
			screen.getByRole('region', {
				name: 'Transforming Waste into Thriving Farms',
			})
		).toBeInTheDocument()
	})

	it('renders the image with descriptive alternative text', () => {
		expect(
			screen.getByRole('img', {
				name: 'A hand planting a tree in fertile soil',
			})
		).toBeInTheDocument()
	})
	it('displays the three company benefits', () => {
		const list = screen.getByRole('list')

		expect(within(list).getAllByRole('listitem')).toHaveLength(3)

		expect(
			within(list).getByText('Reduce waste through technology')
		).toBeInTheDocument()

		expect(
			within(list).getByText('Improve soil health')
		).toBeInTheDocument()

		expect(
			within(list).getByText('Promote livestock health')
		).toBeInTheDocument()
	})

	it('displays the correct total waste intake', () => {
		expect(screen.getByText('9.1 tonnes')).toBeInTheDocument()
	})

	it('displays the correct reporting period', () => {
		expect(
			screen.getByText('Waste received · February–April 2026')
		).toBeInTheDocument()
	})

	it('displays the correct monthly growth rate', () => {
		expect(screen.getByText('-60.0%')).toBeInTheDocument()

		expect(screen.getByText('April vs March 2026')).toBeInTheDocument()
	})

	it.each([
		['Feb', '3.5 t'],
		['Mar', '4 t'],
		['Apr', '1.6 t'],
	])('displays the correct waste intake for %s', (month, tonnes) => {
		const monthLabel = screen.getByText(month)

		expect(monthLabel.parentElement).toHaveTextContent(tonnes)
	})

	it('links to the about us page', () => {
		expect(
			screen.getByRole('link', {
				name: 'More About Us',
			})
		).toHaveAttribute('href', '/about-us')
	})
})
