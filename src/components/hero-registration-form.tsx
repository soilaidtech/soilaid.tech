export default function HeroRegistrationForm() {
	return (
		<div
			className="relative order-3 md:order-4 md:col-span-2 mx-auto w-full min-w-0 max-w-[720px] xl:mx-0 xl:max-w-none z-20 flex flex-col gap-6 rounded-xl bg-white p-6 shadow-xl xl:absolute xl:left-[10%] xl:top-[59%] xl:w-[52%] md:flex-row xl:items-center xl:px-9 xl:py-7"
			id="hero-registration-form"
		>
			<div
				className="flex min-w-0 flex-1 flex-col gap-2"
				id="hero-registration-fields-container"
			>
				<label
					htmlFor="hero-email"
					className="text-sm text-[var(--brand-black)]"
					id="hero-registration-label"
				>
					Register using email address
				</label>

				<input
					className="w-full rounded-md bg-transparent py-2 text-xl font-semibold focus-visible:outline-2 focus-visible:outline-[var(--brand-dark-green)] placeholder:text-[var(--ink)] "
					id="hero-email"
					name="email"
					type="email"
					placeholder="you@example.com"
					autoComplete="email"
				/>
			</div>
			<button
				type="button"
				className="shrink-0 w-full md:w-auto rounded-tl-[40px] rounded-tr-[24px] rounded-br-[40px] rounded-bl-[24px] bg-[var(--brand-light-green)] px-8 py-4 font-semibold text-[var(--brand-dark-green)] focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[var(--brand-dark-green)]"
				id="hero-registration-button"
			>
				Get Started Today
			</button>
		</div>
	)
}
