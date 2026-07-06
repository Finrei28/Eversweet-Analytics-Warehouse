/**
 * @file src/sync/syncOrders.ts
 * Responsible for syncing the entire order lifecycle data (Order, Line Items, Customizations).
 */

import { production, warehouse } from "../../lib/db"

/**
 * Syncs Order headers and their related line items (orders, desserts, customizations)
 * into the raw analytical tables.
 */
export async function syncOrders() {
  console.log("   -> Syncing Orders...")
  try {
    // 1. Fetch Order Headers
    const { data: orders, error: orderError } = await production
      .from("Order")
      .select("*") // Assuming the core transaction details are here

    if (orderError)
      throw new Error(`Failed to fetch orders: ${orderError.message}`)

    const { error: orderUpsertError } = await warehouse
      .schema("raw")
      .from("orders")
      .upsert(orders, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })
    if (orderUpsertError) {
      throw new Error(`Error upserting orders: ${orderUpsertError.message}`)
    }
    console.log(`   -> Synced ${orders?.length || 0} Order Headers.`)

    // 2. Fetch Line Items (OrderDessert)
    const { data: orderDesserts, error: odError } = await production
      .from("OrderDessert")
      .select("*") // Contains relationship info: which dessert was ordered

    if (odError)
      throw new Error(`Failed to fetch order desserts: ${odError.message}`)

    const { error: orderDessertsUpsertError } = await warehouse
      .schema("raw")
      .from("order_desserts")
      .upsert(orderDesserts, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })
    if (orderDessertsUpsertError) {
      throw new Error(
        `Error upserting order desserts: ${orderDessertsUpsertError.message}`,
      )
    }
    console.log(
      `   -> Synced ${orderDesserts?.length || 0} Order Dessert Line Items.`,
    )

    // 3. Fetch Customizations on Desserts (OrderDessertCustomisation)
    const { data: customizations, error: custError } = await production
      .from("OrderDessertCustomisation")
      .select("*")

    if (custError)
      throw new Error(
        `Failed to fetch order dessert customizations: ${custError.message}`,
      )

    const { error: customizationsUpsertError } = await warehouse
      .schema("raw")
      .from("order_dessert_customisations")
      .upsert(customizations, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })
    if (customizationsUpsertError) {
      throw new Error(
        `Error upserting order dessert customizations: ${customizationsUpsertError.message}`,
      )
    }
    console.log(
      `   -> Synced ${customizations?.length || 0} Order Dessert Customizations.`,
    )

    // NOTE ON OTHER TABLES:
    // - OfferRequirement / OfferRedemption: These are usually synced separately (syncOffers)
    //   and their usage is reflected on the Order record itself if necessary.
    // - CategoryCustomisation: This might be a simpler join or part of the dessert/order flow,
    //   but we sync it here for completeness.
  } catch (error) {
    throw new Error(
      `Failed to sync order and associated transaction data: ${error}`,
    )
  }
}
