import { ButtonHTMLAttributes } from "react"
import styles from "./button.module.scss"

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }
export const Button = ({
  loading = false,
  disabled,
  children,
  type = "button",
  className = "",
  ...props
}: Props) => (
  <button
    {...props}
    type={type}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={`${styles.button} ${className}`}
  >
    {children}
    {loading && <span aria-hidden='true'> …</span>}
  </button>
)
