import axios from "axios"
import { afterEach, expect, test, vi } from "vitest"
afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
  vi.restoreAllMocks()
})
test("demo catalog reads work without an API and preserve product destinations", async () => {
  vi.stubEnv("VITE_DEMO_MODE", "true")
  const network = vi.spyOn(axios, "get")
  const { getProducts } = await import("@/api/products/getProducts")
  const { getProductCategories } =
    await import("@/api/products/getProductCategories")
  const { getProductById } = await import("@/api/products/getProductById")
  const catalog = await getProducts()
  expect(catalog.data).toHaveLength(4)
  expect((await getProductCategories()).data).toHaveLength(1)
  for (const product of catalog.data)
    expect((await getProductById(product.id)).data).toEqual(product)
  expect((await getProductById(999)).status).toBe(404)
  expect(network).not.toHaveBeenCalled()
})
