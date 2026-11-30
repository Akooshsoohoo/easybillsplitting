import AppStoreBadge from './AppStoreBadge.jsx'
import { colors } from '../theme.js'

const SHOTS = [
  { src: '/app/screen-start.jpg', alt: 'The start screen of the iPhone app' },
  { src: '/app/screen-assign.jpg', alt: 'Assigning items to people in the iPhone app' },
  { src: '/app/screen-results.jpg', alt: 'Each person\'s total in the iPhone app' },
]

// Website only: the block about the iPhone app, below the calculator.
export default function AppSection() {
  return (
    <section id="iphone-app" style={{ marginBottom: 44 }}>
      <h2 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.03em', margin: '0 0 10px' }}>Take it to the table</h2>
      <p style={{ fontSize: 15, lineHeight: 1.65, color: colors.muted1, margin: 0 }}>
        EasyBillSplitting is now an iPhone app. Take a photo of the receipt and check the items it fills in,
        then share who owes what to Messages or any other app. The photo is read on your phone. The app is
        free, with a small banner ad and no account.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, margin: '22px 0' }}>
        {SHOTS.map((shot) => (
          <img
            key={shot.src}
            src={shot.src}
            alt={shot.alt}
            width="600"
            height="1304"
            loading="lazy"
            style={{ width: '100%', height: 'auto', border: '2px solid #1c1b18', borderRadius: 14, boxShadow: '4px 4px 0 #1c1b18' }}
          />
        ))}
      </div>
      <AppStoreBadge />
    </section>
  )
}
