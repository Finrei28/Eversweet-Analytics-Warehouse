import { createClient, SupabaseClient } from "@supabase/supabase-js"
import * as dotenv from "dotenv"
import { Client } from "pg"

// Load environment variables from .env file
dotenv.config()

export const production = createClient(
  process.env.PRODUCTION_SUPABASE_URL!,
  process.env.PRODUCTION_SUPABASE_PUBLISHABLE_KEY!,
)

export const warehouse = createClient(
  process.env.WAREHOUSE_SUPABASE_URL!,
  process.env.WAREHOUSE_SUPABASE_PUBLISHABLE_KEY!,
)

export const warehouseClient = new Client({
  connectionString: process.env.WAREHOUSE_PG_DATABASE_URL!,
})
