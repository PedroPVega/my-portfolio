import type { ReactNode } from 'react'

interface SidebarProps {
  children: ReactNode // must be named children
}

export default function Sidebar({ children }: SidebarProps) {
  return <section id="left">{children}</section>
}
