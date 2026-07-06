/**
 * @file src/sync/syncDesserts.ts
 * Responsible for syncing public.dessert -> raw.desserts
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Dessert' table and upserts it into
 * the warehouse's raw.products table.
 * NOTE: This basic sync assumes a one-to-one mapping for core fields.
 * Complex relationships (ingredients, promos) should be handled in dedicated steps
 * or specialized functions later.
 */
export async function syncDesserts() {
  console.log("   -> Syncing Desserts...")
  try {
    // Fetch core dessert data
    const { data: desserts, error } = await production
      .from("Dessert")
      .select("*")

    if (error) {
      throw new Error(`Error fetching desserts: ${error.message}`)
    }

    if (!desserts || desserts.length === 0) {
      console.log("No desserts found in production database.")
      return
    }

    // Upserting the core dessert model
    const { error: upsertError } = await warehouse
      .schema("raw")
      .from("products")
      .upsert(desserts, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    if (upsertError) {
      throw new Error(`Error upserting desserts: ${upsertError.message}`)
    }
    console.log(`✅ Synced ${desserts.length} desserts`)
  } catch (error) {
    throw new Error(`Failed to sync desserts: ${error}`)
  }
}
