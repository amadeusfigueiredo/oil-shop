import { Link } from "react-router-dom"
import { useState } from "react"
import { useCart } from "@/hooks/useCart"
import { useTranslation } from "@/hooks/useTranslation"
import { Money } from "@/components/storefront/Money"
import { Button } from "@/components/storefront/Button"
import { CART, SHOP } from "@/constants/routes"
import { SHIPPING_COST } from "@/constants/cart"
import { getTotalCost } from "@/utils/getTotalCost"
import styles from "./checkout.module.scss"
export const DemoCheckout = () => {
  const { cart } = useCart()
  const { language } = useTranslation()
  const [reviewed, setReviewed] = useState(false)
  const de = language === "de"
  return (
    <div className={styles.checkout}>
      <Link to={CART}>← {de ? "Zur Tasche" : "Back to bag"}</Link>
      <h1>{de ? "Demo-Checkout" : "Demo checkout"}</h1>
      <p>
        {de
          ? "Beispieldaten. Es wird nichts bezahlt, gespeichert oder versendet."
          : "Sample data. Nothing will be charged, saved to a server or shipped."}
      </p>
      {cart.length ? (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.product.id}>
                <span>
                  {item.product.name} · {item.product.size} ml × {item.quantity}
                </span>
                <Money value={item.product.price * item.quantity} />
              </li>
            ))}
          </ul>
          <p>
            {de ? "Versand (Demo)" : "Shipping (demo)"}:{" "}
            <Money value={SHIPPING_COST} />
          </p>
          <p>
            {de ? "Gesamt" : "Total"}:{" "}
            <Money value={getTotalCost(cart) + SHIPPING_COST} />
          </p>
          <Button onClick={() => setReviewed(true)}>
            {de ? "Demo-Bestellung prüfen" : "Review demo order"}
          </Button>
          {reviewed && (
            <p role='status'>
              {de
                ? "Demo geprüft. Keine Bestellung erstellt; deine Tasche bleibt erhalten."
                : "Demo reviewed. No order was created; your bag is unchanged."}
            </p>
          )}
        </>
      ) : (
        <Link to={SHOP}>
          {de ? "Kollektion entdecken" : "Explore the collection"} →
        </Link>
      )}
    </div>
  )
}
