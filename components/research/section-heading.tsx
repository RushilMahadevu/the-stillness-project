export function SectionHeading({
  number,
  title,
  children,
}: {
  number: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{number}</p>
      <h2>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </div>
  )
}
