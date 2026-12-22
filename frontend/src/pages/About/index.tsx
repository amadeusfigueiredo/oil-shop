import { Link } from "react-router-dom"
import { SHOP } from "@/constants/routes"
import { useTranslation } from "@/hooks/useTranslation"
import styles from "./about.module.scss"
export const About = () => {
  const { language } = useTranslation()
  const de = language === "de"
  return (
    <main className={styles.wrapper} aria-label='about page'>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          {de ? "DIE IDEE HINTER OYLO" : "THE IDEA BEHIND OYLO"}
        </p>
        <h1>
          {de ? (
            <>
              Weniger Eile.
              <br />
              <em>Mehr Moment.</em>
            </>
          ) : (
            <>
              Less rush.
              <br />
              <em>More ritual.</em>
            </>
          )}
        </h1>
        <p>
          {de
            ? "Oylo ist eine kleine Einladung, botanische Öle mit Neugier zu entdecken. Namen, Größen und Preise stehen im Mittelpunkt — damit du in deinem eigenen Tempo stöbern kannst."
            : "Oylo is a small invitation to explore botanical oils with curiosity. Clear names, bottle sizes and prices give you space to browse at your own pace."}
        </p>
        <p>
          {de
            ? "Diese Portfolio-Demo zeigt eine Auswahl aus dem Beispielkatalog. Sie verarbeitet keine Zahlungen und versendet keine Bestellungen."
            : "This portfolio demo presents a selection from the sample catalog. It does not process payments or ship orders."}
        </p>
        <Link to={SHOP}>
          {de ? "Die Kollektion entdecken" : "Discover the collection"} ↗
        </Link>
      </div>
      <img
        src='/assets/oylo-editorial.webp'
        alt={
          de
            ? "Botanisches Stillleben mit Olivenzweig"
            : "Botanical still life with an olive branch"
        }
      />
    </main>
  )
}
