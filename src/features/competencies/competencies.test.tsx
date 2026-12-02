import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CompetenciesColumn from './competencies'
import { competencies } from '../../data/competencies'
import { hero } from '../../data/hero'

describe('CompetenciesColumn', () => {
  it('renders the section labels and nationality', () => {
    render(<CompetenciesColumn />)
    expect(screen.getByText('Nationality:')).toBeInTheDocument()
    expect(screen.getByText('Tech stack:')).toBeInTheDocument()
    expect(screen.getByText('Soft skills:')).toBeInTheDocument()
    expect(screen.getByText(hero.nationality)).toBeInTheDocument()
  })

  it('renders the tech stack lists joined by commas', () => {
    render(<CompetenciesColumn />)
    expect(screen.getByText(`Fluent in:`, { exact: false })).toBeInTheDocument()
    expect(screen.getByText(`Python Frameworks:`, { exact: false })).toBeInTheDocument()
    expect(screen.getByText(`Databases:`, { exact: false })).toBeInTheDocument()
    expect(screen.getByText(`Monitoring tools:`, { exact: false })).toBeInTheDocument()
    expect(screen.getByText(`Deployment tools:`, { exact: false })).toBeInTheDocument()
    expect(screen.getByText(`Other know-how's:`, { exact: false })).toBeInTheDocument()
  })

  it('renders the soft skills', () => {
    render(<CompetenciesColumn />)
    // Remove '**' from source strings to test correct text rendering
    const fluency = competencies.fluency.replaceAll('**', '')
    const management = competencies.fluency.replaceAll('**', '')
    const engagements = competencies.fluency.replaceAll('**', '')
    const qualities = competencies.fluency.replaceAll('**', '')
    // Search element by id
    const soft_skills_container = document.getElementById('soft-skills-container')
    // Tests
    expect(soft_skills_container).toHaveTextContent(fluency)
    expect(soft_skills_container).toHaveTextContent(management)
    expect(soft_skills_container).toHaveTextContent(engagements)
    expect(soft_skills_container).toHaveTextContent(qualities)
  })
})
