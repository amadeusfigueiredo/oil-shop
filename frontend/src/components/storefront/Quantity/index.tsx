import { useTranslation } from "@/hooks/useTranslation"
import styles from "./quantity.module.scss"
export const Quantity = ({
  value,
  onChange,
  name,
}: {
  value: number
  onChange: (value: number) => void
  name: string
}) => {
  const { language } = useTranslation()
  return (
    <div
      className={styles.quantity}
      role='group'
      aria-label={`${language === "de" ? "Menge" : "Quantity"}: ${name}`}
    >
      <button
        type='button'
        aria-label={
          language === "de" ? "Menge verringern" : "Decrease quantity"
        }
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <output aria-live='polite'>{value}</output>
      <button
        type='button'
        aria-label={language === "de" ? "Menge erhöhen" : "Increase quantity"}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}
