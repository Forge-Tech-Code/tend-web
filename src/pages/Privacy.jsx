import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { site } from '../siteInfo'

/* The app's privacy policy. The source is tend/PRIVACY.md: change both together. */
export default function Privacy() {
  return (
    <Prose title="Privacy">
      <Seo title="Privacy · Tend" description="Tend keeps everything on your phone." path="privacy/" />
      <p className="lede">
        Tend, an app by Forge-Tech LLC, has no account, no analytics, no advertising and no tracking. It has no
        internet access. What you put in it stays on your phone, unless you save a backup file yourself. You choose
        where that file goes, and Forge-Tech never receives it. It is not encrypted, so anyone who has it can read it.
        Reminders are optional, and made on the phone itself: Tend asks to send notifications only when you set one.
        Phone backups to Google are switched off, so uninstalling the app deletes your data. Save a backup file first,
        in Settings, if you want to keep it. Uninstalling does not delete backup files you saved.
      </p>

      <h2>Payment</h2>
      <p>Tend is bought through Google Play. Google handles the payment; the app never sees your payment details.</p>

      <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Prose>
  )
}
