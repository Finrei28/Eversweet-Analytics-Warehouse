/**
 * @file src/sync/syncCustomers.ts
 * Responsible for syncing public.customers -> raw.customers
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'User' table and upserts it into
 * the warehouse's raw.customers table.
 */
export async function syncCustomers() {
  console.log("   -> Syncing Customers...")

  try {
    const { data: customers, error } = await production
      .from("User")
      .select("*")
      .eq("role", "USER")

    if (error) {
      throw new Error(`Error fetching customers: ${error.message}`)
    }

    if (!customers) {
      throw new Error("No customers returned from production database.")
    }

    const { error: upsertError } = await warehouse
      .schema("raw")
      .from("customers")
      .upsert(customers, {
        onConflict: "id",
      })
    if (upsertError) {
      throw new Error(`Error upserting customers: ${upsertError.message}`)
    }
    console.log(`✅ Synced ${customers.length} customers`)
  } catch (error) {
    throw new Error(`Failed to sync customers: ${error}`)
  }
}
