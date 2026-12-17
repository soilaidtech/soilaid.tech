import '@testing-library/jest-dom'
import { fireEvent, render, screen } from '@testing-library/react'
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
})
