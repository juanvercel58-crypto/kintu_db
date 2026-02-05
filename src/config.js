import { config } from "dotenv";

config();

export const ENVIRONMENT = process.env.ENVIRONMENT
export const MCW_SHOP_ID = process.env.MCW_SHOP_ID
export const MCW_API_PASSWORD = process.env.MCW_API_PASSWORD
export const MCW_PUBLIC_KEY = process.env.MCW_PUBLIC_KEY
export const MCW_HMAC = process.env.MCW_HMAC
export const SUPABASE_URL = process.env.SUPABASE_URL
export const SUPABASE_TOKEN = process.env.SUPABASE_TOKEN
export const URL_PAYMENT = 'https://api.micuentaweb.pe/api-payment/V4/Charge/CreatePayment';