import { Quantity } from "@/components/storefront/Quantity"
import { Money } from "@/components/storefront/Money"
import { Button } from "@/components/storefront/Button"
import { ProductImage } from "@/components/storefront/ProductImage"
import { useCart } from "@/hooks/useCart"
import { CartItem as ICartItem } from "@/types/Cart"
import { titleCase } from "@/utils/titleCase"
import { FC } from "react"
import styles from "./cartItem.module.scss"

interface CartItemProps {
  item: ICartItem
}

export const CartItem: FC<CartItemProps> = ({ item }) => {
  const { removeProduct, updateProductQuantity } = useCart()
  return (
    <article className={styles.cartItem} aria-label='cart item'>
      <div className={styles.body}>
        <ProductImage
          src={item.product.image}
          alt={item.product.name}
          className={styles.image}
        />
        <div className={styles.details}>
          <span className={styles.detailsName}>
            {titleCase(item.product.name, "_")}
          </span>
          <span className={styles.detailsItem}>{item.product.brand}</span>
          <span className={styles.detailsItem}>{item.product.size} ml</span>
        </div>
      </div>
      <div className={styles.selectors}>
        <Quantity
          name={item.product.name}
          value={item.quantity}
          onChange={(value) => updateProductQuantity(item.product.name, value)}
        />
        <div className={styles.cost}>
          <Money value={item.quantity * Number(item.product.price)} />
        </div>
        <div className={styles.deleteButtonWrapper}>
          <Button
            aria-label={`Remove ${item.product.name}`}
            onClick={() => removeProduct(item.product.name)}
          >
            ×
          </Button>
        </div>
      </div>
    </article>
  )
}
