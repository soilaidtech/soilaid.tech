import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	/* config options here */
	eslint: {
		// ESLint is enforced separately by npm run build.
		// Disable Next.js's internal lint runner to avoid compatibility
		// issues with ESLint 9 flat configuration.
		ignoreDuringBuilds: true,
	},
}

export default nextConfig
