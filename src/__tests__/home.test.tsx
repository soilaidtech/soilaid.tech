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
})
