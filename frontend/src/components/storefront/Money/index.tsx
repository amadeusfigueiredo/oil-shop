import { useTranslation } from "@/hooks/useTranslation"
export const Money = ({ value }: { value: number }) => {
  const { language } = useTranslation()
  return (
    <>
      {new Intl.NumberFormat(language === "de" ? "de-DE" : "en-IE", {
        style: "currency",
        currency: "EUR",
      }).format(Number(value))}
    </>
  )
}
