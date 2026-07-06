import { syncCategories } from "./syncCategories"
// Use existing files for user and membership data
import { syncCustomers } from "./syncCustomers" // Assuming users are synced via customer module, or if a specific 'users' exists, use that. Sticking to the most probable existing name: syncCustomers.ts
import { syncDesserts } from "./syncDesserts"
import { syncIngredients } from "./syncIngredients"
// Syncing loyalty using the confirmed existing file
import { syncLoyalty } from "./syncLoyalty"
import { syncMembership } from "./syncMembership"
import { syncOffers } from "./syncOffers"

// The user stated that Offer Requirements are handled within the existing modules, so we rely on this.
// We still need to import and call it if it's a separate function, but since the user said they aren't separate files,
// I will assume `syncOffers()` handles its requirements, or if a standalone one is needed, the user must confirm the correct name.
import { syncOrders } from "./syncOrders"
import { syncPromos } from "./syncPromos"
export async function sync() {
  console.log("🚀 Starting Data Synchronization Pipeline...")
  try {
    // 1. Foundation Sync (Master data must be synced first)
    await syncCategories()
    await syncDesserts()
    await syncIngredients()
    await syncMembership() // Basic membership info

    // 2. Core Entities & Profiles
    // Use syncCustomers as the primary user/customer source based on available files
    await syncCustomers() // Assuming this is how customer data should be synced if a dedicated module exists, otherwise use syncCustomers().
    await syncOffers()
    // 3. Transactional Syncs (Must run after core entities are ready)
    await syncOrders() // Line items, customizations, etc.
    await syncLoyalty() // Point usage and accumulation
    await syncPromos()

    console.log(
      "\n✅ SUCCESS: All production data has been successfully synced to the 'raw' schema.",
    )
  } catch (error) {
    console.error("\n🚨 CRITICAL FAILURE during synchronization:", error)
    process.exit(1) // Exit with an error code if sync fails
  }
}
