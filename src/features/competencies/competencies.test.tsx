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
    expect(
      screen.getByText(`Fluent in: ${competencies.prog_languages.join(', ')}`),
    ).toBeInTheDocument()
    expect(
      screen.getByText(`Python Frameworks: ${competencies.python_frameworks.join(', ')}`),
    ).toBeInTheDocument()
    expect(screen.getByText(`Databases: ${competencies.databases.join(', ')}`)).toBeInTheDocument()
    expect(
      screen.getByText(`Monitoring tools: ${competencies.monitoring.join(', ')}`),
    ).toBeInTheDocument()
    expect(
      screen.getByText(`Deployment tools: ${competencies.tools.join(', ')}`),
    ).toBeInTheDocument()
    expect(
      screen.getByText(`Other know-how's: ${competencies.others.join(', ')}`),
    ).toBeInTheDocument()
  })

  it('renders the soft skills', () => {
    render(<CompetenciesColumn />)
    expect(screen.getByText(competencies.fluency)).toBeInTheDocument()
    expect(screen.getByText(competencies.management)).toBeInTheDocument()
    expect(screen.getByText(competencies.engagements)).toBeInTheDocument()
    expect(screen.getByText(competencies.qualities)).toBeInTheDocument()
  })
})
