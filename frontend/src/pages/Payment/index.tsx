import { DEMO_MODE } from "@/demo/catalog"
import { DemoCheckout } from "@/demo/Checkout"
import { scrollToTop } from "@/utils/scrollToTop"
import { FC } from "react"
import { PaymentForm } from "./PaymentForm"
import styles from "./payment.module.scss"

export const Payment: FC = () => {
  scrollToTop()

  return (
    <main className={styles.paymentPage}>
      <section className={styles.paymentFormContainer}>
        {DEMO_MODE ? <DemoCheckout /> : <PaymentForm />}
      </section>
    </main>
  )
}
