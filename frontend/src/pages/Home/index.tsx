import { ProductCard } from "@/components/products/ProductCard"
import { SHOP, ABOUT } from "@/constants/routes"
import { useProductContext } from "@/context/useProductContext"
import { useTranslation } from "@/hooks/useTranslation"
import { Link } from "react-router-dom"
import styles from "./home.module.scss"
export const Home = () => {
  const { products, loading, catalogError, retryCatalog } = useProductContext()
  const { language } = useTranslation()
  const de = language === "de"
  return (
    <main className={styles.wrapper} aria-label='home page'>
      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            {de ? "DIE BOTANISCHE AUSWAHL" : "THE BOTANICAL EDIT"}{" "}
            <span>— 01</span>
          </p>
          <h1>
            {de ? (
              <>
                Zurück zum
                <br />
                <em>Wesentlichen.</em>
              </>
            ) : (
              <>
                A return to
                <br />
                <em>the essentials.</em>
              </>
            )}
          </h1>
          <p className={styles.intro}>
            {de
              ? "Weniger Eile. Mehr du. Entdecke ätherische Öle und finde Raum für dein eigenes kleines Ritual."
              : "A slower pace. A little space. Explore essential oils and make room for a ritual of your own."}
          </p>
          <Link className={styles.cta} to={SHOP}>
            {de ? "Die Kollektion entdecken" : "Discover the collection"}
            <span aria-hidden='true'>↗</span>
          </Link>
          <p className={styles.heroFoot}>
            {de
              ? "Botanische Öle. Kleine Alltagsrituale."
              : "Botanical oils. Everyday rituals."}
          </p>
        </div>
        <figure className={styles.visual}>
          <img
            className={styles.heroImage}
            src='/assets/oylo-editorial.webp'
            alt={
              de
                ? "Braunes Glasfläschchen mit Lavendel und Olivenzweig auf hellem Stein"
                : "Amber glass bottle with lavender and an olive branch on pale stone"
            }
            fetchPriority='high'
          />
          <figcaption>
            <span>OYLO STILL LIFE</span>
            <span>01 / BOTANICALS</span>
          </figcaption>
        </figure>
      </section>
      <div className={styles.note}>
        <span aria-hidden='true'>✳</span>
        <p>
          {de
            ? "Ein Duft. Ein Moment. Ganz deiner."
            : "One scent. One moment. Entirely yours."}
        </p>
        <span>
          {de ? "DIE KUNST DES EINFACHEN" : "THE ART OF KEEPING IT SIMPLE"}
        </span>
      </div>
      <section className={styles.collection}>
        <header>
          <div>
            <p className={styles.eyebrow}>
              {de ? "DEINE NÄCHSTE ENTDECKUNG" : "A GOOD PLACE TO BEGIN"}
            </p>
            <h2>
              {de ? (
                <>
                  Kleine Flaschen.
                  <br />
                  <em>Neue Entdeckungen.</em>
                </>
              ) : (
                <>
                  Small bottles.
                  <br />
                  <em>New discoveries.</em>
                </>
              )}
            </h2>
          </div>
          <div className={styles.collectionIntro}>
            <p>
              {de
                ? "Von Lavendel bis Grapefruit: Entdecke die botanische Auswahl, einen Duft nach dem anderen."
                : "From lavender to grapefruit, explore the botanical collection, one scent at a time."}
            </p>
            <Link className={styles.textLink} to={SHOP}>
              {de ? "Alle Öle entdecken" : "Explore all oils"}{" "}
              <span aria-hidden='true'>↗</span>
            </Link>
          </div>
        </header>
        {loading ? (
          <p role='status'>
            {de ? "Kollektion wird geladen…" : "Loading the collection…"}
          </p>
        ) : catalogError ? (
          <div role='alert'>
            <p>
              {de
                ? "Die Kollektion ist derzeit nicht erreichbar."
                : "The collection is temporarily unavailable."}
            </p>
            <button type='button' onClick={retryCatalog}>
              {de ? "Erneut versuchen" : "Try again"}
            </button>
          </div>
        ) : (
          <ul className={styles.grid}>
            {products.slice(0, 4).map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className={styles.ritual}>
        <div>
          <p className={styles.eyebrow}>A NOTE FROM OYLO</p>
          <h2>
            {de ? (
              <>
                Das Schöne liegt
                <br />
                im <em>Einfachen.</em>
              </>
            ) : (
              <>
                Good things,
                <br />
                in <em>small moments.</em>
              </>
            )}
          </h2>
          <Link className={styles.textLink} to={ABOUT}>
            {de ? "Über Oylo" : "Get to know Oylo"} ↗
          </Link>
        </div>
        <div className={styles.steps}>
          {(de
            ? [
                [
                  "Entdecke die Auswahl",
                  "Vergleiche Marke, Flaschengröße und Preis in aller Ruhe.",
                ],
                [
                  "Finde deinen Duft",
                  "Lass dich von Lavendel, Zitrusnoten und botanischen Namen inspirieren.",
                ],
                [
                  "Mach es zu deinem Ritual",
                  "Beachte vor der Anwendung immer die Hinweise des Herstellers.",
                ],
              ]
            : [
                [
                  "Explore at your own pace",
                  "Compare brands, bottle sizes and prices. A little curiosity is all you need.",
                ],
                [
                  "Find a familiar favourite",
                  "Follow a botanical name you love, or let something new catch your eye.",
                ],
                [
                  "Make it part of your day",
                  "Always follow the manufacturer's directions before using an essential oil.",
                ],
              ]
          ).map(([title, text], i) => (
            <article key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
