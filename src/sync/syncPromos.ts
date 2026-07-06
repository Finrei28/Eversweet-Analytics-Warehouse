/**
 * @file src/sync/syncPromos.ts
 * Responsible for syncing public.promo -> raw.promos
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Promo' table and upserts it into
 * the warehouse's raw.promos table.
 */
export async function syncPromos() {
  console.log("   -> Syncing Promotions...")
  try {
    const { data: promos, error: promosErrors } = await production
      .from("Promo")
      .select("*")

    if (promosErrors) {
      throw new Error(`Error fetching promos: ${promosErrors.message}`)
    }

    if (!promos || promos.length === 0) {
      console.log("No promotions found in production database.")
      return
    }

    const { error: upsertError } = await warehouse
      .schema("raw")
      .from("promos")
      .upsert(promos, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    if (upsertError) {
      throw new Error(`Error upserting promos: ${upsertError.message}`)
    }
    console.log(`✅ Synced ${promos.length} promotions`)
  } catch (error) {
    throw new Error(`Failed to sync promotions: ${error}`)
  }
}
