import { useState, useEffect, useCallback } from 'react'
import { PLATFORMS } from './data/platforms'
import { PlatformCard } from './components/PlatformCard'
import { Disclaimer } from './components/Disclaimer'
import { loadProgress, saveProgress } from './storage'
import styles from './App.module.css'

const OPT_OUT_URL = 'https://www.optoutproject.net/social-media-1/'

function defaultProgress() {
  return Object.fromEntries(
    PLATFORMS.map((p) => [p.id, { done: false, notes: '' }])
  )
}

export function App() {
  const [remindExportData, setRemindExportData] = useState(true)
  const [showRevokeSteps, setShowRevokeSteps] = useState(true)
  const [progress, setProgress] = useState(() => {
    const stored = loadProgress()
    const defaults = defaultProgress()
    return Object.fromEntries(
      PLATFORMS.map((p) => [
        p.id,
        {
          done: stored[p.id]?.done ?? defaults[p.id].done,
          notes: stored[p.id]?.notes ?? defaults[p.id].notes,
        },
      ])
    )
  })

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const setPlatformDone = useCallback((platformId, done) => {
    setProgress((prev) => ({
      ...prev,
      [platformId]: { ...prev[platformId], done },
    }))
  }, [])

  const setPlatformNotes = useCallback((platformId, notes) => {
    setProgress((prev) => ({
      ...prev,
      [platformId]: { ...prev[platformId], notes },
    }))
  }, [])

  return (
    <>
      <a href="#main" className={styles.skipLink}>
        Skip to main content
      </a>
      <h1 className={styles.title}>Delete My Socials</h1>
      <p className={styles.subtitle}>Direct links to delete, download data, and revoke access</p>

      <Disclaimer />

      <section className={styles.toggles} aria-label="Preferences">
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={remindExportData}
            onChange={(e) => setRemindExportData(e.target.checked)}
          />
          <span>Remind me to export data first</span>
        </label>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={showRevokeSteps}
            onChange={(e) => setShowRevokeSteps(e.target.checked)}
          />
          <span>Show revoke connected-apps steps</span>
        </label>
      </section>

      {remindExportData && (
        <p className={styles.reminder} role="status">
          Download your data before deleting. Archives can take days to prepare.
        </p>
      )}

      <main id="main" className={styles.cards} tabIndex={-1}>
        {PLATFORMS.map((platform) => (
          <PlatformCard
            key={platform.id}
            platform={platform}
            showRevokeSteps={showRevokeSteps}
            done={progress[platform.id]?.done ?? false}
            notes={progress[platform.id]?.notes ?? ''}
            onDoneChange={(done) => setPlatformDone(platform.id, done)}
            onNotesChange={(notes) => setPlatformNotes(platform.id, notes)}
          />
        ))}
      </main>
      <footer className={styles.footer}>
        <a href={OPT_OUT_URL} target="_blank" rel="noopener noreferrer">
          Learn more: plan, remove ties, then delete — The Opt Out Project
        </a>
      </footer>
    </>
  )
}
