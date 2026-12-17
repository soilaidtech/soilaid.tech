import Home from '@/app/page'
import { render, screen } from '@testing-library/react'

jest.mock(
	'@lineiconshq/react-lineicons',
	() => ({
		Lineicons: () => null,
	}),
	{ virtual: true }
)

jest.mock(
	'@lineiconshq/free-icons',
	() => ({
		FacebookOutlined: 'facebook',
		XOutlined: 'x',
		LinkedinOutlined: 'linkedin',
		InstagramOutlined: 'instagram',
		TiktokOutlined: 'tiktok',
		Envelope1Outlined: 'envelope',
	}),
	{ virtual: true }
)

describe('Homepage', () => {
	it('renders the main heading', () => {
		render(<Home />)

		expect(
			screen.getByRole('heading', {
				level: 1,
				name: 'Clean Cities, Healthy Farms',
			})
		).toBeInTheDocument()
	})

	it('renders the company logo', () => {
		render(<Home />)
		expect(
			screen.getByRole('img', { name: 'SoilAid Tech logo' })
		).toBeInTheDocument()
	})

	it.each([
		['Facebook', 'https://www.facebook.com/soilaidtech/'],
		['X', 'https://x.com/soilaidtech'],
		['LinkedIn', 'https://ke.linkedin.com/company/soilaidtech'],
		['Instagram', 'https://www.instagram.com/soilaid.tech/'],
		['TikTok', 'https://www.tiktok.com/@soilaid.tech'],
		['Email SoilAid Tech', 'mailto:soilaidtech@gmail.com'],
	])('provides the correct link for %s', (name, href) => {
		render(<Home />)
		expect(screen.getByRole('link', { name: name })).toHaveAttribute(
			'href',
			href
		)
	})
})
