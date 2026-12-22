import { Link } from "react-router-dom"
import { useTranslation } from "@/hooks/useTranslation"
import { SHOP } from "@/constants/routes"
import { DEMO_MODE } from "@/demo/catalog"
import styles from "./faq.module.scss"
export const Faq = () => {
  const { language } = useTranslation()
  const de = language === "de"
  const questions = de
    ? [
        [
          "Wie finde ich ein Öl?",
          "Durchsuche die Kollektion nach Produktname oder Marke. Mit den Kategorie- und Preisfiltern kannst du die Auswahl eingrenzen.",
        ],
        [
          "Welche Produktinformationen werden angezeigt?",
          "Jede Produktseite zeigt Marke, Flaschengröße und Preis. Beachte für Anwendung und Inhaltsstoffe die Angaben des jeweiligen Herstellers.",
        ],
        [
          "Bleibt meine Tasche erhalten?",
          "Ja. Deine Auswahl wird im Browser auf diesem Gerät gespeichert. Du kannst Mengen ändern oder Produkte jederzeit entfernen.",
        ],
        [
          "Kann ich eine echte Bestellung aufgeben?",
          DEMO_MODE
            ? "Dies ist eine Portfolio-Demo mit Beispieldaten. Der Checkout zeigt nur eine Vorschau. Es werden keine Zahlungen verarbeitet und keine Bestellungen erstellt oder versendet."
            : "Im Checkout kannst du deine Auswahl prüfen. Die Zahlungsansicht ist eine Demonstration und verarbeitet keine echten Zahlungen.",
        ],
      ]
    : [
        [
          "How do I find an oil?",
          "Search the collection by product name or brand. Use the category filter and price sorting to narrow down your selection.",
        ],
        [
          "What product information can I see?",
          "Each product page lists the brand, bottle size and price. Refer to the manufacturer's own directions for ingredients and use.",
        ],
        [
          "Will my bag be saved?",
          "Yes. Your selection is saved in this browser on this device. You can change quantities or remove products whenever you like.",
        ],
        [
          "Can I place a real order?",
          DEMO_MODE
            ? "This is a portfolio demo with sample catalog data. Checkout is a preview only. No payments are processed and no orders are created or shipped."
            : "You can review your selection in checkout. The payment view is a demonstration and does not process real payments.",
        ],
      ]
  return (
    <main className={styles.wrapper}>
      <header>
        <p>OYLO / FAQ</p>
        <h1>
          {de ? (
            <>
              Gut zu
              <br />
              <em>wissen.</em>
            </>
          ) : (
            <>
              A little
              <br />
              <em>clarity.</em>
            </>
          )}
        </h1>
        <Link to={SHOP}>
          {de ? "Zur Kollektion" : "Back to the collection"} ↗
        </Link>
      </header>
      <section
        aria-label={de ? "Häufige Fragen" : "Frequently asked questions"}
      >
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </main>
  )
}
