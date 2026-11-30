import ContentPage from '../components/ContentPage.jsx'
import { colors } from '../theme.js'
import { usePageMeta } from '../usePageMeta.js'

function Section({ title, children }) {
  return (
    <section style={{ marginTop: 26 }}>
      <h2 style={{ fontSize: 17, fontWeight: 500, margin: '0 0 8px' }}>{title}</h2>
      <div style={{ fontSize: 14.5, lineHeight: 1.7, color: colors.muted1 }}>{children}</div>
    </section>
  )
}

export default function Privacy() {
  usePageMeta(
    'Privacy Policy | EasyBillSplitting',
    'How EasyBillSplitting handles data: what the calculator does and does not collect, and how third-party ad providers use cookies.'
  )

  return (
    <ContentPage title="Privacy Policy" subtitle="Last updated 2026-11-30.">
      <Section title="What this site does not collect">
        <p>
          EasyBillSplitting has no user accounts, no login, and no backend server. The bill amounts, item
          names, prices, and person names you type into the calculator are never transmitted to, or stored on,
          any server we operate. See the next section for what happens to that data on your own device.
        </p>
      </Section>

      <Section title="Saved split history">
        <p>
          Once a split you calculate has real numbers in it, its totals are automatically written to your
          browser's local storage and shown on the History page, even after you close the browser and come back
          later. This happens without any extra action from you. The saved data stays on this device, is never
          transmitted to us or anyone else, and can be removed at any time by deleting individual entries or
          clicking "Clear all" on the History page. Clearing your browser's site data will also remove it.
        </p>
      </Section>

      <Section title="Receipt scanning">
        <p>
          The optional "Scan a receipt" feature reads your photo on your own device using open-source text
          recognition. The photo is never uploaded to us or anyone else. The first time you scan, your browser
          downloads the recognition engine and English language data from a public content delivery network
          (jsDelivr); that download does not include your photo or any of your bill details.
        </p>
      </Section>

      <Section title="The iPhone app">
        <p>
          The EasyBillSplitting iPhone app has no accounts and no analytics. Everything you enter, and your
          saved split history, stays on your device and is removed if you delete the app. If you scan a receipt,
          the photo is read on your device and is not uploaded. When you tap Share, the image of your split is
          handed to the iOS share sheet and goes only where you choose to send it.
        </p>
        <p>
          The app shows a banner ad served by Google AdMob. AdMob and its partners may collect a device
          identifier, approximate location, ad interaction data and diagnostics to serve and measure ads. Where
          the law requires it you are asked for consent first, and iOS asks whether the app may track you. You
          can change that choice in your iPhone settings. Learn more about{' '}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" style={{ color: colors.greenDark }}>
            how Google uses data from partner apps
          </a>.
        </p>
      </Section>

      <Section title="Advertising and cookies">
        <p>
          The website (not the iOS app) may show ads served by Google AdSense and its advertising partners. Google and its partners
          use cookies to serve ads based on a visitor's prior visits to this site or other sites on the internet.
          You can opt out of personalized advertising by visiting{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noreferrer" style={{ color: colors.greenDark }}>
            Google's Ads Settings
          </a>{' '}
          or, for third-party vendors more broadly,{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer" style={{ color: colors.greenDark }}>
            aboutads.info
          </a>.
        </p>
      </Section>

      <Section title="Analytics">
        <p>
          We may use basic, aggregated web analytics (such as page-view counts) to understand how the site is
          used. This does not include the contents of any bill you calculate.
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          If this policy changes, for example if a new analytics or advertising provider is added, the
          "last updated" date above will be revised.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about this policy can be sent to{' '}
          <a href="mailto:1sahakash1@gmail.com" style={{ color: colors.greenDark }}>1sahakash1@gmail.com</a>.
        </p>
      </Section>
    </ContentPage>
  )
}
