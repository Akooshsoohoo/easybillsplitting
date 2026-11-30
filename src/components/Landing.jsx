import { useEffect, useState } from 'react'
import { randomTeaScene } from '../teaScene.js'
import AppStoreBadge from './AppStoreBadge.jsx'

// Website start section. The tea scene is picked in an effect (not during render) so the
// prerendered HTML and the first client render match; the box reserves its height meanwhile.
export default function Landing({ onPickEven, onPickItem, showScene = true }) {
  const [scene, setScene] = useState('')
  useEffect(() => { setScene(randomTeaScene()) }, [])
  return (
    <section style={{ padding: '56px 0 8px' }}>
      <div className={showScene ? 'hero hero-app' : 'hero'}>
        <div className="hero-copy">
          <h1 className="rise" style={{ animationDelay: '0ms', margin: 0, fontSize: 44, lineHeight: 1.05, fontWeight: 600, letterSpacing: '-0.035em', textWrap: 'balance' }}>
            Split any bill in seconds
          </h1>
          <p className="rise" style={{ animationDelay: '80ms', margin: '14px 0 0', fontSize: 17, lineHeight: 1.5, color: '#4a463e', maxWidth: '36ch' }}>
            No accounts, no math. Split evenly or divide the check item by item, right from your phone.
          </p>
          {showScene && (
            // No slide-in here: the badge is drawn once, sharp.
            <div className="hero-get">
              <AppStoreBadge height={80} />
            </div>
          )}
        </div>
        {showScene && (
          <div className="hero-shot">
            <div className="hero-screen"><img src="/app/screen-results.jpg" alt="The iPhone app showing what each person owes" width="598" height="1300" /></div>
          </div>
        )}
      </div>
      {showScene && <div className="hero-or">or split it here</div>}
      <div className="rise" style={{ animationDelay: '160ms', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: showScene ? 18 : 30 }}>
        <button
          className="mode-btn"
          onClick={onPickEven}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5,
            padding: '20px 22px', border: '2px solid #1c1b18', borderRadius: 10,
            background: '#19b083', color: '#ffffff', boxShadow: '4px 4px 0 #1c1b18', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
          }}
        >
          <span style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-0.02em' }}>Split evenly</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,.88)' }}>One total, everyone pays the same</span>
        </button>
        <button
          className="mode-btn"
          onClick={onPickItem}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5,
            padding: '20px 22px', border: '2px solid #1c1b18', borderRadius: 10,
            background: '#19b083', color: '#ffffff', boxShadow: '4px 4px 0 #1c1b18', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
          }}
        >
          <span style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-0.02em' }}>Split by item</span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,.88)' }}>Each person pays for what they ordered, with tax and tip</span>
        </button>
      </div>
      {showScene && (
        <div
          className="rise"
          aria-hidden={scene ? undefined : 'true'}
          style={{ animationDelay: '240ms', marginTop: 28, aspectRatio: '300 / 130', width: '100%', maxWidth: 460, marginLeft: 'auto', marginRight: 'auto' }}
          dangerouslySetInnerHTML={{ __html: scene }}
        />
      )}
    </section>
  )
}
