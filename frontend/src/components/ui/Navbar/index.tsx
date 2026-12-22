import { DEMO_MODE } from "@/demo/catalog"
import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import {
  HOME,
  ABOUT,
  FAQ,
  SHOP,
  CART,
  LOGIN,
  CURRENT_ADMIN,
  CURRENT_CUSTOMER,
} from "@/constants/routes"
import { useUserContext } from "@/context/userContext"
import { useCart } from "@/hooks/useCart"
import { useTranslation } from "@/hooks/useTranslation"
import styles from "./navbar.module.scss"
export const Navbar = () => {
  const { language, setLanguage } = useTranslation()
  const { isLoggedIn, user } = useUserContext()
  const { getAllProductsQuantity } = useCart()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const de = language === "de"
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
  return (
    <header
      className={styles.header}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      {DEMO_MODE && (
        <p className={styles.demo}>
          {de
            ? "Demo · Beispieldaten · Keine echten Zahlungen"
            : "Demo · Sample catalog · No real payments"}
        </p>
      )}
      <nav
        className={styles.navbar}
        aria-label={de ? "Hauptnavigation" : "Main navigation"}
      >
        <Link className={styles.logo} to={HOME} aria-label='Oylo home'>
          oylo<span>THE BOTANICAL EDIT</span>
        </Link>
        <div className={styles.desktop}>
          <NavLink to={SHOP}>
            {de ? "Die Kollektion" : "The collection"}
          </NavLink>
          <NavLink to={ABOUT}>{de ? "Über Oylo" : "Our story"}</NavLink>
          <NavLink to={FAQ}>FAQ</NavLink>
        </div>
        <div className={styles.actions}>
          <button
            type='button'
            aria-label={de ? "Switch to English" : "Auf Deutsch wechseln"}
            onClick={() => setLanguage(de ? "en" : "de")}
          >
            {language.toUpperCase()}
          </button>
          <Link
            to={
              isLoggedIn
                ? user?.role?.name === "admin"
                  ? CURRENT_ADMIN
                  : CURRENT_CUSTOMER
                : LOGIN
            }
          >
            {de ? "Konto" : "Account"}
          </Link>
          <Link
            to={CART}
            aria-label={`${de ? "Warenkorb" : "Shopping cart"}: ${getAllProductsQuantity}`}
          >
            {de ? "Tasche" : "Bag"}{" "}
            <span className={styles.count}>{getAllProductsQuantity}</span>
          </Link>
          <button
            ref={menuButton}
            aria-label={de ? "Menü" : "Menu"}
            type='button'
            className={styles.toggle}
            aria-expanded={open}
            aria-controls='mobile-navigation'
            onClick={() => setOpen(!open)}
          >
            {open ? "×" : "☰"}
            <span className={styles.srOnly}>{de ? "Menü" : "Menu"}</span>
          </button>
        </div>
      </nav>
      {open && (
        <nav
          id='mobile-navigation'
          className={styles.mobile}
          aria-label={de ? "Mobile Navigation" : "Mobile navigation"}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false)
              menuButton.current?.focus()
            }
          }}
        >
          <Link to={SHOP} onClick={() => setOpen(false)} key={location.key}>
            {de ? "Kollektion entdecken" : "Explore all oils"} →
          </Link>
          <Link to={ABOUT} onClick={() => setOpen(false)}>
            {de ? "Über Oylo" : "Our story"}
          </Link>
          <Link to={FAQ} onClick={() => setOpen(false)}>
            FAQ
          </Link>
        </nav>
      )}
    </header>
  )
}
