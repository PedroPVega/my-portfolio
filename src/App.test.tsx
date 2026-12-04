// src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

// tests written by genAI
describe('App', () => {
  it('renders the page landmarks', () => {
    render(<App />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /skip to content/i })).toBeInTheDocument()
  })

  it('shows no raw bold markers anywhere on the page', () => {
    render(<App />)

    expect(document.body).not.toHaveTextContent('**')
  })

  it('hides the competencies column when the toggle is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)
    const sidebarHeading = /Tech Stack/i // text unique to the sidebar

    expect(screen.getByText(sidebarHeading)).toBeInTheDocument()

    await user.click(screen.getByRole('toggle-sidebar'))

    expect(screen.queryByText(sidebarHeading)).not.toBeInTheDocument()
  })
})
