import { useState } from "react"
import { Button } from "@/components/storefront/Button"
import { useProductContext } from "@/context/useProductContext"
import { useTranslation } from "@/hooks/useTranslation"
import { SortedProductsList } from "./SortedProductsList"
import styles from "./shop.module.scss"
export const Shop = () => {
  const { language } = useTranslation()
  return (
    <main className={styles.wrapper} aria-label='Shop page'>
      <header>
        <p>THE BOTANICAL EDIT / 01</p>
        <h1>{language === "de" ? "Die Kollektion" : "The collection"}</h1>
        <p>
          {language === "de"
            ? "Entdecke Öle nach Kategorie oder Name."
            : "Explore oils by category or find a familiar favourite."}
        </p>
      </header>
      <section className={styles.productsSection}>
        <Catalog />
      </section>
    </main>
  )
}
const Catalog = () => {
  const {
    categories,
    sortCategory,
    setSortCategory,
    loading,
    catalogError,
    retryCatalog,
  } = useProductContext()
  const { language } = useTranslation()
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState("featured")
  const de = language === "de"
  return (
    <>
      <div className={styles.filters}>
        <label>
          {de ? "Suche" : "Search"}
          <input
            type='search'
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          {de ? "Kategorie" : "Category"}
          <select
            value={
              categories.some((c) => c.name === sortCategory)
                ? sortCategory
                : ""
            }
            onChange={(e) => setSortCategory(e.target.value)}
          >
            <option value=''>{de ? "Alle Öle" : "All oils"}</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {de ? "Sortieren nach" : "Sort by"}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value='featured'>
              {de ? "Unsere Auswahl" : "Featured"}
            </option>
            <option value='price-low'>
              {de ? "Preis: aufsteigend" : "Price: low to high"}
            </option>
            <option value='price-high'>
              {de ? "Preis: absteigend" : "Price: high to low"}
            </option>
            <option value='name'>{de ? "Name: A–Z" : "Name: A–Z"}</option>
          </select>
        </label>
      </div>
      {(query || sortCategory || sort !== "featured") && (
        <button
          type='button'
          className={styles.reset}
          onClick={() => {
            setQuery("")
            setSortCategory("")
            setSort("featured")
          }}
        >
          {de ? "Filter zurücksetzen" : "Reset filters"} ×
        </button>
      )}
      {loading ? (
        <p role='status'>
          {de ? "Kollektion wird geladen…" : "Loading collection…"}
        </p>
      ) : catalogError ? (
        <div role='alert'>
          <p>
            {de
              ? "Die Kollektion ist derzeit nicht erreichbar."
              : "The collection is currently unavailable."}
          </p>
          <Button onClick={retryCatalog}>
            {de ? "Erneut versuchen" : "Try again"}
          </Button>
        </div>
      ) : (
        <SortedProductsList query={query} sort={sort} />
      )}
    </>
  )
}
