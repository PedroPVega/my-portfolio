// src/components/RichText.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RichText } from './rich_text'

describe('RichText', () => {
  it('renders marked parts as strong and leaves the rest as plain text', () => {
    render(
      <p>
        Built a <RichText text="**RAG pipeline** with Milvus" />
      </p>,
    )

    expect(screen.getByText('RAG pipeline').tagName).toBe('STRONG')
    expect(screen.queryByText(/\*\*/)).not.toBeInTheDocument()
  })
})
