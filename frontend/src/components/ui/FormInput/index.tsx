import { camelToTitleCase } from "@/utils/camelToTitleCase"
import { ChangeEvent, FC, useId } from "react"
import styles from "./formInput.module.scss"

interface FormInputProps {
  name: string
  value: string
  onChangeListener: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  label: string
  type?: string
  error?: string
  help?: string
  file?: File
}

export const FormInput: FC<FormInputProps> = ({
  name,
  value,
  onChangeListener,
  label,
  type = "text",
  error,
  help,
}) => {
  const fieldId = useId()
  return (
    <>
      {name === "image" ? (
        <div className={styles.inputContainer}>
          <label htmlFor={fieldId}>{label}</label>
          <input
            type='file'
            name='image'
            id={fieldId}
            onChange={onChangeListener}
            required
          />
        </div>
      ) : (
        <div className={styles.item}>
          <div className={styles.inputContainer}>
            <label className={styles.label} htmlFor={fieldId}>
              {camelToTitleCase(label)}
            </label>
            <input
              className={styles.input}
              type={type}
              id={fieldId}
              aria-invalid={!!error}
              aria-describedby={error || help ? `${fieldId}-help` : undefined}
              name={name}
              onChange={onChangeListener}
              value={value}
              required
              autoComplete={
                name === "email"
                  ? "email"
                  : name === "password"
                    ? "current-password"
                    : "on"
              }
            />
            {(error || help) && (
              <p id={`${fieldId}-help`} role={error ? "alert" : undefined}>
                {error || help}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
