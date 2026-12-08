import { CircleDashed } from 'lucide-react'

export function PlaceholderBadge({ note, label = 'Placeholder' }: { note?: string; label?: string }) {
  return (
    <span className="placeholder-badge" title={note}>
      <CircleDashed size={11} aria-hidden /> {label}
    </span>
  )
}
