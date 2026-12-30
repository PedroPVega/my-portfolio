type kind = 'Portfolio' | 'Personal project' | 'Uni project'

export interface Project {
  readonly kind: kind
  readonly skills: string[]
  readonly live_url?: string
  readonly source_code?: string
  readonly name: string
  readonly short_description: string
  readonly long_description: string
  readonly members: string
}
