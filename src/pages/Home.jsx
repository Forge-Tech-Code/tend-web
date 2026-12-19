import Layout from '../components/Layout'
import PlayButton from '../components/PlayButton'
import Seo from '../components/Seo'
import ThemeButton from '../components/ThemeButton'
import { asset } from '../images'

// One day, top to bottom. `sky` darkens the page; dusk and night always use the night picture.
const DAY = [
  { at: '07:00', name: 'First kettle', line: 'Before anything else.', photo: 'kettle', sky: 'morning' },
  { at: '08:00', name: 'Stretch', line: 'Five minutes counts.', photo: 'stretch', sky: 'morning' },
  { at: '13:00', name: 'A few lines', line: 'Write one thing down.', photo: 'desk', sky: 'noon' },
  { at: '21:00', name: 'Bath', line: 'Let the day go.', photo: 'bath', sky: 'dusk' },
  { at: '23:00', name: 'Lights out', line: 'Rest is a habit too.', photo: 'bed', sky: 'night' },
]

function Photo({ name, alt, evening }) {
  const img = (time, cls) => (
    <img className={cls} src={asset(`photos/${name}-${time}.webp`)} width="1344" height="768" loading="lazy" alt={alt} />
  )
  if (evening) return img('night')
  return <>{img('day', 'light')}{img('night', 'dark')}</>
}

export default function Home() {
  return (
    <Layout>
      <Seo title="Tend: a gentle habit tracker for Android" description="Small habits, quietly growing. One-time purchase on Google Play." />
      <main>
        <header className="dawn">
          <div className="corner"><ThemeButton /></div>
          <h1>Tend</h1>
          <p>Small habits, quietly growing.</p>
        </header>
        <ol className="day">
          {DAY.map((m) => (
            <li key={m.at} className={m.sky}>
              <div className="moment">
                <figure><Photo name={m.photo} alt={m.name} evening={m.sky === 'dusk' || m.sky === 'night'} /></figure>
                <div><time>{m.at}</time><h2>{m.name}</h2><p>{m.line}</p></div>
              </div>
            </li>
          ))}
        </ol>
        {/* Seasonal: take the Christmas half out in early January, and the rest at the end of January. */}
        <section className="season">
          <figure><img src={asset('photos/desk-christmas.webp')} width="1344" height="768" loading="lazy"
            alt="A steaming mug and an open notebook beside fairy lights and fir, with snow at the window" /></figure>
          <div>
            <h2>The desk, dressed for Christmas.</h2>
            <p>Tend has a Christmas look. Turn it on in Settings, whenever you like.</p>
            <h2>Start the year with one small habit.</h2>
            <p>A New Year's resolution does not have to be big. Pick one thing, and check it off today.</p>
          </div>
        </section>
        <section className="close">
          <h2>Tomorrow, again.</h2>
          {/* What the app does today (`../tend`: ui/home). */}
          <p className="what">Write down a few habits and check them off with one tap. See your days in a row and the last seven days. Miss one, and nobody scolds you.</p>
          <PlayButton />
          <p className="small">Android 8.0 and up · one-time purchase, no ads</p>
        </section>
      </main>
    </Layout>
  )
}
