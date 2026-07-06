/**
 * @file src/sync/syncCategories.ts
 * Responsible for syncing public.category -> raw.categories
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Category' table and upserts it into
 * the warehouse's raw.categories table.
 */
export async function syncCategories() {
  console.log("   -> Syncing Categories...")
  try {
    // Fetch core category data (excluding relations that might complicate a simple sync)
    const { data: categories, error } = await production
      .from("Category")
      .select("*") // Select key fields
      .order("sortOrder", { ascending: true }) // Optional: order by sortOrder for consistency

    if (error) {
      throw new Error(`Error fetching categories: ${error.message}`)
    }

    if (!categories || categories.length === 0) {
      console.log("No categories found in production database.")
      return
    }

    // We use the full data object for upserting to ensure all necessary fields are captured.
    const { error: upsertError } = await warehouse
      .schema("raw")
      .from("categories")
      .upsert(categories, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    if (upsertError) {
      throw new Error(`Error upserting categories: ${upsertError.message}`)
    }
    console.log(`✅ Synced ${categories.length} categories`)
  } catch (error) {
    throw new Error(`Failed to sync categories: ${error}`)
  }
}
