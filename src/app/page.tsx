import AboutUsComponent from '@/components/about-us'
import HeroComponent from '@/components/hero'
import OurOfferingsComponent from '@/components/our-offerings'

export default function Home() {
	return (
		<main>
			<HeroComponent />
			<OurOfferingsComponent />
			<AboutUsComponent />
		</main>
	)
}
