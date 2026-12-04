// src/features/hero/hero.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps } from 'react'
import { describe, it, expect, vi } from 'vitest'
import Hero from './hero'
import { hero } from '../../data/hero'

// Plays the role of App: supplies the props Hero now requires.
// Each test can override only what it cares about.
// Test written with genAI
function renderHero(props: Partial<ComponentProps<typeof Hero>> = {}) {
  return render(<Hero sidebar_active toggleSidebar={vi.fn()} {...props} />)
}

describe('Hero', () => {
  it('renders the name', () => {
    renderHero()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(hero.name)
  })

  it('renders the role', () => {
    renderHero()
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(hero.role)
  })

  it('renders the description', () => {
    renderHero()
    const description = document.getElementById('description-text')
    expect(description).toBeInTheDocument()
  })

  it('renders the portrait image with alt text', () => {
    renderHero()
    expect(screen.getByAltText('personal picture')).toBeInTheDocument()
  })

  it('calls toggleSidebar when the sidebar button is clicked', async () => {
    const toggleSidebar = vi.fn()
    const user = userEvent.setup()
    renderHero({ toggleSidebar })

    // If Hero ever has several buttons, narrow this with { name: /.../ }.
    await user.click(screen.getByText('hide'))

    expect(toggleSidebar).toHaveBeenCalledTimes(1)
  })
})
