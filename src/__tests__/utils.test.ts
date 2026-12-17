import { cn } from '@/lib/utils'

describe('cn utility', () => {
	it('combines class names', () => {
		expect(cn('flex', 'items-center')).toBe('flex items-center')
	})

	it('excludes conditional false values', () => {
		expect(cn('flex', false, undefined)).toBe('flex')
	})

	it('resolves conflicting Tailwind classes', () => {
		expect(cn('p-2', 'p-4')).toBe('p-4')
	})
})
