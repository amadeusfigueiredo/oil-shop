import { Button } from "@/components/storefront/Button"
import { ProductImage } from "@/components/storefront/ProductImage"
import { Money } from "@/components/storefront/Money"
import { PRODUCTS } from "@/constants/routes"
import { useCart } from "@/hooks/useCart"
import { useTranslation } from "@/hooks/useTranslation"
import { Product } from "@/types/Product"
import { titleCase } from "@/utils/titleCase"
import { Link } from "react-router-dom"
import styles from "./productCard.module.scss"
export const ProductCard = ({ product }: { product: Product }) => {
  const { components } = useTranslation()
  const { addProduct } = useCart()
  return (
    <article className={styles.wrapper} aria-label={`product: ${product.name}`}>
      <Link className={styles.body} to={`${PRODUCTS}/${product.id}`}>
        <div className={styles.imageContainer}>
          <ProductImage
            loading='lazy'
            className={styles.image}
            src={product.image}
            alt={product.name}
          />
        </div>
        <div className={styles.data}>
          <p className={styles.brand}>{product.brand}</p>
          <h3 className={styles.name}>{titleCase(product.name, "_")}</h3>
          <p className={styles.size}>{product.size} ml</p>
          <p className={styles.price}>
            <Money value={product.price} />
          </p>
        </div>
      </Link>
      <Button
        onClick={() => addProduct(product, 1)}
        aria-label={`${components.productCard.addProductButton}: ${product.name}`}
      >
        {components.productCard.addProductButton}
      </Button>
    </article>
  )
}
