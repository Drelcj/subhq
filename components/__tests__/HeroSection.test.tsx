import { render, screen } from '@testing-library/react'
import { HeroSection } from '@/components/hero-section'

// Mock the useInView hook
jest.mock('react-intersection-observer', () => ({
  useInView: () => [jest.fn(), true],
}));

describe('HeroSection', () => {
  it('renders the main heading', () => {
    render(<HeroSection />)
    const heading = screen.getByRole('heading', {
      name: /nigeria's #1 digital payment platform/i,
    })
    expect(heading).toBeInTheDocument()
  })
})
