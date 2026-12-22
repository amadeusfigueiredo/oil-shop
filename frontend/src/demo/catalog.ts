import { AxiosHeaders, type AxiosResponse } from "axios"
import type { Product, Category } from "@/types/Product"
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true"
export const demoCategories: Category[] = [{ id: 2, name: "essential oil" }]
// Snapshot of repository seed records; these are not live prices or availability.
export const demoProducts: Product[] = [
  {
    id: 5,
    name: "lavender",
    size: 15,
    price: 22.44,
    image: "lavender.jpg",
  },
  {
    id: 3,
    name: "grapefruit",
    size: 15,
    price: 17.25,
    image: "grapefruit.jpg",
  },
  {
    id: 2,
    name: "eucalyptus blue",
    size: 15,
    price: 16.45,
    image: "eucalyptus-blue.jpg",
  },
  {
    id: 1,
    name: "angelica",
    size: 5,
    price: 15.88,
    image: "angelica.jpg",
  },
].map((product) => ({
  ...product,
  image: `/assets/catalog/${product.image}`,
  brand: "Young Living",
  categoryId: 2,
  category: { name: "essential oil" },
  description: "",
  details: "",
}))
export const demoResponse = <T>(data: T, status = 200): AxiosResponse<T> => ({
  data,
  status,
  statusText: status === 200 ? "OK" : "Not Found",
  headers: new AxiosHeaders(),
  config: { headers: new AxiosHeaders() },
})
