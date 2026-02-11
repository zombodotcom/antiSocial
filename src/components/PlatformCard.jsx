import styles from './PlatformCard.module.css'

/**
 * Single platform card: header, timing, actions, done checkbox, notes.
 * showRevokeSteps: when false, hide the "Revoke Connected Apps" button.
 * done, notes, onDoneChange, onNotesChange: controlled progress (persisted in App).
 */
export function PlatformCard({
  platform,
  showRevokeSteps = true,
  done = false,
  notes = '',
  onDoneChange,
  onNotesChange,
}) {
  const { id, name, emoji, timing, note, links } = platform

  return (
    <article className={styles.card} data-platform={id}>
      <div className={styles.cardHeader}>
        <span className={styles.cardEmoji} aria-hidden="true">
          {emoji}
        </span>
        <h2 className={styles.cardName}>{name}</h2>
      </div>
      <p className={styles.cardTiming}>⏱ {timing}</p>
      <p className={styles.cardNote}>📝 {note}</p>
      <div className={styles.cardActions}>
        <a
          href={links.downloadData}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.actionLink}
        >
          📥 Download My Data
        </a>
        {showRevokeSteps && links.revokeApps && links.revokeApps !== '#' && (
          <a
            href={links.revokeApps}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionLink}
          >
            🔓 Revoke Connected Apps
          </a>
        )}
        <a
          href={links.deleteDeactivate}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.actionLink}
        >
          🗑️ Deactivate / Delete
        </a>
      </div>
      <div className={styles.cardDone}>
        <input
          type="checkbox"
          id={`done-${id}`}
          aria-label={`Mark ${name} as done`}
          className={styles.doneCheckbox}
          checked={done}
          onChange={(e) => onDoneChange?.(e.target.checked)}
        />
        <label htmlFor={`done-${id}`}>Done</label>
      </div>
      <div className={styles.cardNotes}>
        <label htmlFor={`notes-${id}`}>Notes</label>
        <textarea
          id={`notes-${id}`}
          placeholder="e.g. email used, 2FA number…"
          aria-label={`Notes for ${name}`}
          className={styles.notesTextarea}
          value={notes}
          onChange={(e) => onNotesChange?.(e.target.value)}
        />
      </div>
    </article>
  )
}
