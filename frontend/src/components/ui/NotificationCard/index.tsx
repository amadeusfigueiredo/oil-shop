import styles from "./notificationCard.module.scss"
export const NotificationCard = ({ message }: { message: string }) => (
  <div
    className={styles.container}
    role='status'
    aria-live='polite'
    aria-atomic='true'
  >
    {message && (
      <div className={styles.card}>
        <span aria-hidden='true'>✓</span>
        {message}
      </div>
    )}
  </div>
)
