/**
 * @file src/sync/syncLoyaltyRecords.ts
 * Responsible for syncing loyalty point transactions (accruals and redemptions).
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Loyalty' table and upserts it into
 * the warehouse's raw.loyalty table.
 *  Extracts all data from the production 'LoyaltyRecord' table and upserts it into
 * the warehouse's raw.loyalty_records table.

 */
export async function syncLoyalty() {
  console.log("   -> Syncing Loyalty Records...")
  try {
    const { data: loyalty, error: loyaltyError } = await production
      .from("Loyalty")
      .select("*")

    // Fetch core loyalty record data
    const { data: records, error: recordsError } = await production
      .from("LoyaltyRecord")
      .select("*")

    if (loyaltyError) {
      throw new Error(`Error fetching loyalty records: ${loyaltyError.message}`)
    }

    if (recordsError) {
      throw new Error(`Error fetching loyalty records: ${recordsError.message}`)
    }

    if (!records || records.length === 0) {
      console.log("No loyalty records found in production database.")
      return
    }

    // Upserting the record model
    const { error: recordUpsertError } = await warehouse
      .schema("raw")
      .from("loyalty_records")
      .upsert(records, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    const { error: loyaltyUpsertError } = await warehouse
      .schema("raw")
      .from("loyalties")
      .upsert(loyalty, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    if (loyaltyUpsertError) {
      throw new Error(
        `Error upserting loyalties: ${loyaltyUpsertError.message}`,
      )
    }

    if (recordUpsertError) {
      throw new Error(
        `Error upserting loyalty records: ${recordUpsertError.message}`,
      )
    }
    console.log(`✅ Synced ${records.length} loyalty records`)
  } catch (error) {
    throw new Error(`Failed to sync loyalty records: ${error}`)
  }
}
