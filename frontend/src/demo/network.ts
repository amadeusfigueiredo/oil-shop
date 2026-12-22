import axios from "axios"
import { DEMO_MODE } from "./catalog"
// Catalog reads are served locally. Never send credentials or mutations in demo mode.
if (DEMO_MODE)
  axios.interceptors.request.use(() => {
    throw new Error(
      "Demo mode: accounts and server operations are unavailable.",
    )
  })
