import { DEMO_MODE, demoResponse, demoProducts } from "@/demo/catalog"
import axios, { AxiosResponse } from "axios"
import { PRODUCTS } from "@/constants/api"
import type { Product } from "@/types/Product"

export async function getProducts(): Promise<AxiosResponse<Product[]>> {
  if (DEMO_MODE) return demoResponse(demoProducts)
  try {
    const url = `${import.meta.env.VITE_APP_API_URL}${PRODUCTS}`
    const response = await axios.get<Product[]>(url)

    if (response.status !== 200) {
      throw new Error(`Got status ${response.status}`)
    }

    return response
  } catch (error) {
    console.error("Error fetching products", error)
    throw error
  }
}
