import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Logo from '@/components/logo'

describe('Logo Component', () => {
	it('renders the accessible company logo', () => {
		// render the logo component
		render(<Logo />)
		// assert homepage is loaded
		expect(
			screen.getByRole('img', { name: 'SoilAid Tech Logo' })
		).toBeInTheDocument()
	})

	it('links to the homepage', () => {
		render(<Logo />)
		expect(
			screen.getByRole('link', { name: 'SoilAid Tech Logo' })
		).toHaveAttribute('href', '/')
	})
})
