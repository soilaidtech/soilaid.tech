import Image from 'next/image'
import Link from 'next/link'

export default function Logo() {
	return (
		<div className="flex items-center ">
			<Link href="/" className="flex items-center">
				<Image
					src="/images/soilaid-logo.svg"
					priority
					width={160}
					height={40}
					alt="SoilAid Tech Logo"
				/>
			</Link>
		</div>
	)
}
