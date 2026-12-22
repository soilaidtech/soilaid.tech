import Home from '@/app/page'
import { render, screen } from '@testing-library/react'

describe('Homepage', () => {
	it('renders the main heading', () => {
		render(<Home />)

		expect(
			screen.getByRole('heading', {
				level: 1,
				name: 'Sustainable Waste Solutions for a Greener Future',
			})
		).toBeInTheDocument()
	})

	it('provides navigation from the hero to the offerings section', () => {
		render(<Home />)

		expect(
			screen.getByRole('link', {
				name: 'Explore our offerings',
			})
		).toHaveAttribute('href', '#our-offerings-section')

		expect(
			screen.getByRole('region', { name: 'Our Offerings' })
		).toHaveAttribute('id', 'our-offerings-section')
	})
})
