import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/footer'

describe('Footer', () => {
  it('renders the copyright notice', () => {
    render(<Footer />)
    const currentYear = new Date().getFullYear()
    const copyrightNotice = screen.getByText(`© ${currentYear} SubHQ. All rights reserved.`)
    expect(copyrightNotice).toBeInTheDocument()
  })
})
