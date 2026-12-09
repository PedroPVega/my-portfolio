type kind =
  | 'language'
  | 'framework'
  | 'database'
  | 'observability'
  | 'infrastructure'
  | 'tool'
  | 'signal-processing'
  | 'front-end'
  | 'other'
type ColorValueHex = `#${string}`

export type { kind }
export type { ColorValueHex }
export interface Skill {
  readonly name: string
  readonly kind: kind
  readonly brand_color: ColorValueHex
}
