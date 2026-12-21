export type OfferingType = 'products' | 'services' | 'technology'

export interface Offering {
	id: string
	name: string
	description: string
	type: OfferingType
	imageSrc: string
	imageAlt: string
}

export const offerings: readonly Offering[] = [
	{
		id: 'dried-bsfl',
		name: 'Dried Black Soldier Fly Larvae',
		description: 'Sustainable insect protein for animal feed formulations',
		type: 'products',
		imageSrc: '/assets/images/our-products/placeholder-image.webp',
		imageAlt: 'Dried black soldier fly larvae',
	},
	{
		id: 'frass-fertiliser',
		name: 'Frass Fertiliser',
		description:
			'Organic fertiliser produced through black soldier fly bioconversion of organic waste.',
		type: 'products',
		imageSrc: '/assets/images/our-products/placeholder-image.webp',
		imageAlt: 'Frass fertiliser',
	},
	{
		id: 'live-bsfl',
		name: 'Live Black Soldier Fly Larvae',
		description:
			'Live black soldier fly larvae for animal feeding and breeding purposes.',
		type: 'products',
		imageSrc: '/assets/images/our-products/placeholder-image.webp',
		imageAlt: 'Live black soldier fly larvae',
	},
	{
		id: 'organic-waste-collection',
		name: 'Organic Waste Collection',
		description:
			'Collection and transportation of organic waste for sustainable processing.',
		type: 'services',
		imageSrc: '/assets/images/our-services/placeholder-image.webp',
		imageAlt: 'Organic waste collection service',
	},
	{
		id: 'organic-waste-processing',
		name: 'Organic Waste Processing',
		description:
			'Processing and recovery of organic and inorganic waste to create valuable resources and support a circular economy.',
		type: 'services',
		imageSrc: '/assets/images/our-services/placeholder-image.webp',
		imageAlt: 'Organic waste processing service',
	},
	{
		id: 'community-development-and-training',
		name: 'Community Development and Training',
		description:
			'Community education and capacity building in responsible waste management, waste separation, proper disposal, litter prevention and black soldier fly farming.',
		type: 'services',
		imageSrc: '/assets/images/our-services/placeholder-image.webp',
		imageAlt: 'Community development and training service',
	},
	{
		id: 'colonytrace',
		name: 'ColonyTrace',
		description:
			'Production management, traceability and operational intelligence for black soldier fly manufacturing facilities.',
		type: 'technology',
		imageSrc: '/assets/images/our-technology/placeholder-image.webp',
		imageAlt: 'ColonyTrace technology',
	},
	{
		id: 'safidere',
		name: 'SafiDere',
		description:
			'A mobile platform for waste collection teams to manage daily schedules, optimise collection routes, track pickups and report operational and environmental issues.',
		type: 'technology',
		imageSrc: '/assets/images/our-technology/placeholder-image.webp',
		imageAlt: 'SafiDere technology',
	},
	{
		id: 'saficiti',
		name: 'SafiCiti',
		description:
			'A community-facing platform that enables residents and businesses to access waste collection services, report waste-related issues and track their waste generation.',
		type: 'technology',
		imageSrc: '/assets/images/our-technology/placeholder-image.webp',
		imageAlt: 'SafiCiti technology',
	},
	{
		id: 'safiweb',
		name: 'SafiWeb',
		description:
			'A waste management platform for streamlining collection operations, managing fleets, tracking waste flows and generating environmental impact reports.',
		type: 'technology',
		imageSrc: '/assets/images/our-technology/placeholder-image.webp',
		imageAlt: 'SafiWeb technology',
	},
]
