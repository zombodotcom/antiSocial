import styles from './Disclaimer.module.css'

export function Disclaimer() {
  return (
    <section className={styles.disclaimer} aria-labelledby="disclaimer-heading">
      <h2 id="disclaimer-heading" className={styles.heading}>
        Important
      </h2>
      <ul className={styles.list}>
        <li>
          <strong>We do not delete accounts for you.</strong> Platforms require
          password/2FA confirmation. This tool provides guidance and links only.
        </li>
        <li>
          <strong>No credentials collected.</strong> Never enter passwords on
          this site. All actions happen on official platform sites.
        </li>
        <li>
          <strong>Data responsibility.</strong> Download your data before
          deleting. Deletion is often permanent and irreversible. Review
          platform-specific timing (grace periods).
        </li>
        <li>
          <strong>No guarantees.</strong> Links may change. Always verify
          you&apos;re on the official platform domain before entering any
          information.
        </li>
      </ul>
    </section>
  )
}
