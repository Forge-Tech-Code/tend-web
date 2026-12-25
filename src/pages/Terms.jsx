import Prose from '../components/Prose'
import Seo from '../components/Seo'
import { site } from '../siteInfo'

/* Draft terms, not reviewed by a lawyer. Bump the date below when the wording changes. */
export default function Terms() {
  return (
    <Prose title="Terms">
      <Seo title="Terms · Tend" description="The terms for using Tend." path="terms/" />
      <p className="lede">
        These terms cover the Tend app, made by <a href={site.companyUrl}>{site.company}</a>. By using Tend you
        agree to them.
      </p>
      <p>Last updated 25 December 2026.</p>

      <h2>Buying Tend</h2>
      <p>
        Tend is a one-time purchase through Google Play. There is no subscription and nothing to buy inside the app.
        Google Play's terms and refund policy apply to the purchase.
      </p>

      <h2>Your data is yours</h2>
      <p>
        What you add stays on your phone, unless you save a backup file yourself; see
        the <a href="../privacy/">privacy policy</a>. Uninstalling the app or losing the phone loses anything you
        haven't saved in a backup file. Keeping that file safe is up to you.
      </p>

      <h2>Responsibility</h2>
      <p>
        Tend is provided as it is. As far as the law allows, we are not liable for lost data or for indirect losses
        from using the app. Nothing in these terms limits rights you have under the consumer law of the country you
        live in, or any responsibility that cannot be excluded by law.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms. The date above shows the latest version.</p>

      <p>Questions: <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </Prose>
  )
}
