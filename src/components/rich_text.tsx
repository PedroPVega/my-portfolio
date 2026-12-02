// File made using gen AI
interface RichTextProps {
  readonly text: string
}

export function RichText({ text }: RichTextProps) {
  // With a capture group, split() puts the text between ** markers at odd indexes.
  const parts = text.split(/\*\*(.+?)\*\*/g)

  return (
    <>
      {parts.map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part))}
    </>
  )
}
