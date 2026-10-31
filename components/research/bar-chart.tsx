import { percent } from "@/lib/study"

export function BarChart({
  rows,
  label,
}: {
  rows: { label: string; count: number }[]
  label: string
}) {
  return (
    <figure className="bar-chart" aria-label={label}>
      <figcaption className="eyebrow">{label} · n = 109</figcaption>
      <ul>
        {rows.map((row) => (
          <li key={row.label}>
            <div className="bar-label">
              <span>{row.label}</span>
              <span>
                {percent(row.count)}% <small>({row.count})</small>
              </span>
            </div>
            <div className="bar-track" aria-hidden="true">
              <div style={{ width: `${percent(row.count)}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}
