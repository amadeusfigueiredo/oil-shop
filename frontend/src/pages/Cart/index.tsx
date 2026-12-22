import { useCart } from "@/hooks/useCart"
import { useTranslation } from "@/hooks/useTranslation"
import { CartItem as CartItemType } from "@/types/Cart"
import { FC } from "react"
import { CartItem } from "./CartItem"
import { CartOrderSummary } from "./CartOrderSummary"
import styles from "./cart.module.scss"

export const Cart: FC = () => {
  const { cart } = useCart()
  const { translate, language } = useTranslation()
  const text = translate.pages.cart

  return (
    <main className={styles.cartPage}>
      <h1>{language === "de" ? "Deine Tasche" : "Your bag"}</h1>
      <section className={styles.container}>
        <ul className={styles.list} aria-label='items list'>
          {cart.length > 0 ? (
            cart.map((item: CartItemType) => (
              <li
                className={styles.item}
                key={`${item.product.name}${item.product.price}`}
              >
                <CartItem item={item} />
                <hr />
              </li>
            ))
          ) : (
            <li className={styles.message}>
              <h3>{text.emptyCart}</h3>
            </li>
          )}
        </ul>
        <CartOrderSummary />
      </section>
    </main>
  )
}
