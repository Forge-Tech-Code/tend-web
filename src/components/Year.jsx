const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')
const LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const TODAY = { month: 11, day: 20 }

export const GOALS = ['Every day', 'Weekdays', '3 times a week']

/** A made-up year, the same on every load: which days were done, for each of GOALS. */
function wasDone(goal, month, day) {
  const weekday = new Date(2026, month, day).getDay(), luck = ((month * 31 + day) * 7919) % 100
  if (goal === 1) return weekday > 0 && weekday < 6 && luck < 88
  if (goal === 2) return [1, 3, 6].includes(weekday) && luck < 94
  return luck < 58 + month * 3
}

/** The year as rows of dots: 'on', 'off', 'later', and today's, which is also 'today'. */
export function yearOf(goal, done) {
  return MONTHS.map((name, month) => ({
    name,
    days: Array.from({ length: LENGTHS[month] }, (_, i) => {
      const day = i + 1
      if (month === TODAY.month && day === TODAY.day) return done ? 'today on' : 'today'
      if (month === TODAY.month && day > TODAY.day) return 'later'
      return wasDone(goal, month, day) ? 'on' : 'off'
    }),
  }))
}

export default function Year({ year }) {
  return (
    <div className="year" role="img" aria-label="A year of dots, one for every day">
      {year.map((m) => (
        <div key={m.name}>
          <span>{m.name}</span>
          {m.days.map((state, i) => <i key={i} className={state} />)}
        </div>
      ))}
    </div>
  )
}
