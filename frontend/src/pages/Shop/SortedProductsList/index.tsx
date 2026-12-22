import { ProductCard } from "@/components/products/ProductCard"
import { useProductContext } from "@/context/useProductContext"
import { Product } from "@/types/Product"
import { useTranslation } from "@/hooks/useTranslation"
import styles from "./sortedProductsList.module.scss"

export const SortedProductsList = ({
  query = "",
  sort = "featured",
}: {
  query?: string
  sort?: string
}) => {
  const { language } = useTranslation()
  const { products, sortCategory, categories } = useProductContext()
  const productsList =
    sortCategory &&
    categories.some((category) => category.name === sortCategory)
      ? products.filter((product) => product.category?.name === sortCategory)
      : products

  const matches = productsList.filter((product) =>
    `${product.name} ${product.brand}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  matches.sort((a, b) =>
    sort === "price-low"
      ? a.price - b.price
      : sort === "price-high"
        ? b.price - a.price
        : sort === "name"
          ? a.name.localeCompare(b.name, language)
          : 0,
  )
  if (matches.length === 0)
    return (
      <p role='status'>
        {language === "de"
          ? "Keine passenden Öle gefunden."
          : "No oils found. Try another search or category."}
      </p>
    )
  return (
    <>
      <p className={styles.count} role='status'>
        {matches.length}{" "}
        {language === "de" ? "Öle in der Auswahl" : "oils to explore"}
      </p>
      <ul className={styles.container} aria-label='products list'>
        {matches.map((product: Product) => (
          <li key={product.id} aria-label='products list item'>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  )
}
