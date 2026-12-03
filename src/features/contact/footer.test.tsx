import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from './footer'

describe('Footer', () => {
  it('renders the GitHub and LinkedIn labels', () => {
    render(<Footer />)
    expect(screen.getByText('My Github')).toBeInTheDocument()
    expect(screen.getByText('My linkedin')).toBeInTheDocument()
  })
})
