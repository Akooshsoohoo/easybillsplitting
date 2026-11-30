export const APP_STORE_URL = 'https://apps.apple.com/app/easybillsplitting/id6832764218'

// Apple's official badge artwork, used unmodified. Website only: never render this inside the app.
export default function AppStoreBadge({ height = 48 }) {
  return (
    <a href={APP_STORE_URL} style={{ display: 'inline-block', lineHeight: 0 }}>
      <img src="/app/app-store-badge.svg" alt="Download on the App Store" width={Math.round(height * 2.9916)} height={height} />
    </a>
  )
}
