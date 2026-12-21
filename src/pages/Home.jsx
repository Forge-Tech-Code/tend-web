import { useState } from 'react'
import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'
import Year, { GOALS, yearOf } from '../components/Year'

/** What the app does today (`../tend`: ui/home, widget/). */
const WHAT = [
  ['Goals that fit your week', 'Every day, some days, or a number of times a week. Rest days never break your row.'],
  ['Reminders, if you want them', 'Give a habit its own time. Never a word once it is done.'],
  ['On your home screen', 'A widget with today\'s habits. One tap each.'],
  ['Forgot to check one off?', 'Tap the day and set it right.'],
  ['Nobody else\'s business', 'No account, no ads, no tracking, no internet access.'],
]

export default function Home() {
  const [done, setDone] = useState(false)
  const [goal, setGoal] = useState(0)
  const year = yearOf(goal, done)
  const total = year.flatMap((m) => m.days).filter((d) => d.split(' ').includes('on')).length
  return (
    <Layout>
      <Seo title="Tend: a gentle habit tracker for Android" description="One small dot a day: your year on one page, and a widget for your home screen. One-time purchase on Google Play." />
      <header className="bar wrap"><span className="name">Tend</span><PlayButton label="Get Tend" className="short" /><ThemeButton /></header>
      <main>
        <section className="hero wrap">
          <div className="say">
            <div>
              <h1>One small dot a day.</h1>
              <p>Tend is a gentle habit tracker. Check off a small thing, and watch the year fill in.</p>
            </div>
            <button type="button" className="do" aria-pressed={done} onClick={() => setDone(!done)}>{done ? 'Done today' : 'Stretch today'}</button>
          </div>
          <Year year={year} />
          <div className="under">
            <p><strong className="status" aria-live="polite">{total} days.</strong> A sample year. An empty dot is just a day off.</p>
            <div className="goals">
              {GOALS.map((name, i) => <button key={name} type="button" aria-pressed={i === goal} onClick={() => setGoal(i)}>{name}</button>)}
            </div>
          </div>
        </section>
        <section className="kind">
          <div className="wrap">
            <h2>Missed a day? Begin again today.</h2>
            <ul className="what">
              {WHAT.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
            </ul>
          </div>
        </section>
        {/* Seasonal: take the Christmas sentence out in early January. At the end of January, give this section a heading and text without the New Year. */}
        <section className="buy">
          <div className="wrap">
            <div>
              <h2>365 empty dots start on January 1.</h2>
              <p>Start the year with one small habit. Five minutes counts. One payment, no subscription, Android 8.0 and up. There is a Christmas look, in Settings.</p>
            </div>
            <PlayButton />
          </div>
        </section>
      </main>
    </Layout>
  )
}
