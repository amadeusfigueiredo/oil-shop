import { Link } from "react-router-dom"
import { SHOP, FAQ, LOGIN } from "@/constants/routes"
import { useTranslation } from "@/hooks/useTranslation"
import { DEMO_MODE } from "@/demo/catalog"
import styles from "./footer.module.scss"
export const Footer = () => {
  const { language } = useTranslation()
  const de = language === "de"
  return (
    <footer className={styles.footer}>
      <div>
        <Link className={styles.logo} to='/'>
          oylo
        </Link>
        <p>{de ? "Botanische Öle entdecken." : "Explore botanical oils."}</p>
        {DEMO_MODE && (
          <p>
            {de
              ? "Portfolio-Demo mit Beispieldaten."
              : "A portfolio demo with sample catalog data."}
          </p>
        )}
      </div>
      <nav aria-label={de ? "Footer-Navigation" : "Footer navigation"}>
        <Link to={SHOP}>{de ? "Kollektion" : "The collection"}</Link>
        <Link to={FAQ}>FAQ</Link>
        <Link to={LOGIN}>{de ? "Konto" : "Your account"}</Link>
      </nav>
    </footer>
  )
}
export default Footer
