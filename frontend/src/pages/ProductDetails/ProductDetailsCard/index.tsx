import { Button } from "@/components/storefront/Button"
import { ProductImage } from "@/components/storefront/ProductImage"
import { Quantity } from "@/components/storefront/Quantity"
import { Money } from "@/components/storefront/Money"
import { SHOP } from "@/constants/routes"
import { useCart } from "@/hooks/useCart"
import { useProductDetails } from "@/hooks/useProductDetails"
import { useTranslation } from "@/hooks/useTranslation"
import { titleCase } from "@/utils/titleCase"
import { Link } from "react-router-dom"
import styles from "./productDetailsCard.module.scss"
export const ProductDetailsCard = () => {
  const { product, quantity, setQuantity } = useProductDetails()
  const { addProduct } = useCart()
  const { components, language } = useTranslation()
  if (!product)
    return (
      <p role='status'>
        {language === "de" ? "Öl wird geladen…" : "Loading oil…"}
      </p>
    )
  return (
    <article className={styles.card}>
      <Link to={SHOP}>
        ← {language === "de" ? "Zur Kollektion" : "Back to the collection"}
      </Link>
      <div className={styles.body}>
        <div className={styles.imageContainer}>
          <ProductImage
            className={styles.image}
            src={product.image}
            alt={product.name}
          />
        </div>
        <section className={styles.data}>
          <p>{product.brand}</p>
          <h1>{titleCase(product.name, "_")}</h1>
          <p>
            {product.category?.name} · {product.size} ml
          </p>
          <p className={styles.price}>
            <Money value={product.price} />
          </p>
          <p className={styles.priceInfo}>
            {components.productDetailsCard.priceInfo}
          </p>
          <details className={styles.disclosure}>
            <summary>
              {language === "de" ? "Produktinformationen" : "The details"}
            </summary>
            <p>
              {product.brand} · {product.size} ml · {product.category?.name}
            </p>
            <p>
              {language === "de"
                ? "Bitte vor der Anwendung die Hinweise des Herstellers beachten."
                : "Please follow the manufacturer's directions before use."}
            </p>
          </details>
          <div className={styles.buttonContainer}>
            <Quantity
              name={product.name}
              value={quantity}
              onChange={setQuantity}
            />
            <Button onClick={() => addProduct(product, quantity)}>
              {components.addOneToCartButton.text}
            </Button>
          </div>
        </section>
      </div>
    </article>
  )
}
