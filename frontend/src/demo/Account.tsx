import { Link } from "react-router-dom"
import { SHOP, CART } from "@/constants/routes"
import { useTranslation } from "@/hooks/useTranslation"
import styles from "./account.module.scss"
export const DemoAccount = () => {
  const { language } = useTranslation()
  const de = language === "de"
  return (
    <main className={styles.wrapper}>
      <p className={styles.eyebrow}>
        OYLO / {de ? "DEIN KONTO" : "YOUR ACCOUNT"}
      </p>
      <h1>
        {de ? (
          <>
            Schön, dass
            <br />
            du <em>da bist.</em>
          </>
        ) : (
          <>
            Make yourself
            <br />
            <em>at home.</em>
          </>
        )}
      </h1>
      <p>
        {de
          ? "Du siehst dir gerade die Oylo-Demo an. Konten und Anmeldung sind hier noch nicht verfügbar. Du kannst die Kollektion entdecken und deine Tasche ganz ohne Konto zusammenstellen."
          : "You're exploring the Oylo demo. Accounts and sign-in aren't available here yet. You can still explore the collection and build your bag without an account."}
      </p>
      <div>
        <Link className={styles.primary} to={SHOP}>
          {de ? "Kollektion entdecken" : "Explore the collection"} ↗
        </Link>
        <Link to={CART}>{de ? "Zu deiner Tasche" : "View your bag"} →</Link>
      </div>
    </main>
  )
}
