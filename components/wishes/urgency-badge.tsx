export function UrgencyBadge({ urgent }: { urgent: boolean }) {
  if (!urgent) return null
  return (
    <span className="badge badge-urgent">Urgent</span>
  )
}
