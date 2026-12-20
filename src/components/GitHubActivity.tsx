import { useEffect, useState } from 'react'

type ContributionDay = { date: string; count: number; level: number }
type Slot = ContributionDay | null

const USER = 'Thoyzvamsi'

export default function GitHubActivity() {
  const [days, setDays] = useState<ContributionDay[] | null>(null)

  useEffect(() => {
    let active = true
    // Current calendar year so the timeline reads Jan -> Dec instead of a trailing 365-day window.
    const year = new Date().getFullYear()
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=${year}`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error('Request failed'))))
      .then((data: { contributions: ContributionDay[] }) => {
        if (active) setDays(data.contributions)
      })
      .catch(() => {
        if (active) setDays([])
      })
    return () => {
      active = false
    }
  }, [])

  if (!days || days.length === 0) return null

  // Drop future dates the API fills with zeros, so the chart ends at the current week.
  const today = new Date().toISOString().slice(0, 10)
  const pastDays = days.filter((day) => day.date <= today)

  const total = pastDays.reduce((sum, day) => sum + day.count, 0)
  const leadingDays = new Date(`${pastDays[0].date}T00:00:00`).getDay()
  const slots: Slot[] = [...Array.from({ length: leadingDays }, () => null), ...pastDays]
  while (slots.length % 7 !== 0) slots.push(null)

  const weeks: Slot[][] = []
  for (let i = 0; i < slots.length; i += 7) weeks.push(slots.slice(i, i + 7))

  let previousMonth = ''
  const monthLabels = weeks.map((week) => {
    const first = week.find((slot): slot is ContributionDay => slot !== null)
    const month = first ? first.date.slice(5, 7) : previousMonth
    const changed = month !== previousMonth
    previousMonth = month
    if (!changed || !first) return ''
    return new Date(`${first.date}T00:00:00`).toLocaleString('en-US', { month: 'short' })
  })

  return (
    <section className="section github-section" id="github">
      <div className="shell">
        <header className="section-head">
          <span className="section-eyebrow"><b>05</b>GitHub activity</span>
          <h2>Shipping in public</h2>
        </header>
        <div className="gh-scroller">
        <div className="gh-chart" role="img" aria-label={`${total} GitHub contributions in ${new Date().getFullYear()}`}>
          <div className="gh-months" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${weeks.length}, 14px)` }}>
            {monthLabels.map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
          <div className="gh-grid">
            {slots.map((slot, index) =>
              slot ? (
                <span
                  key={slot.date}
                  className="gh-cell"
                  style={{ background: `var(--gh-${slot.level})` }}
                  title={`${slot.count} contributions on ${slot.date}`}
                />
              ) : (
                <span key={`pad-${index}`} className="gh-cell gh-cell-empty" />
              ),
            )}
          </div>
        </div>
      </div>
        <div className="gh-meta">
          <span>
            <strong>{total.toLocaleString()}</strong> contributions in {new Date().getFullYear()}
          </span>
          <span className="gh-legend">
            Less
            <i style={{ background: 'var(--gh-0)' }} />
            <i style={{ background: 'var(--gh-1)' }} />
            <i style={{ background: 'var(--gh-2)' }} />
            <i style={{ background: 'var(--gh-3)' }} />
            <i style={{ background: 'var(--gh-4)' }} />
            More
          </span>
        </div>
      </div>
    </section>
  )
}
