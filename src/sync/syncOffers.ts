/**
 * @file src/sync/syncOffers.ts
 * Responsible for syncing public.offer -> raw.offers
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Offer' table and upserts it into
 * the warehouse's raw.offers table.
 *  Extracts all data from the production 'OfferRequirement' table and upserts it into
 * the warehouse's raw.offer_requirements table.
 *  Extracts all data from the production 'OfferRedemption' table and upserts it into
 * the warehouse's raw.offer_redemptions table.
 */
export async function syncOffers() {
  console.log("   -> Syncing Offers...")
  try {
    // Fetch core offer data, including associated requirement details if necessary for full sync.
    const { data: offers, error: offerError } = await production
      .from("Offer")
      .select("*")
    const { data: requirements, error: requirementsError } = await production
      .from("OfferRequirement")
      .select("*")
    const { data: redemptionsData, error: redemptionsDataError } =
      await warehouse.from("OfferRedemption").select("*")
    if (redemptionsDataError) {
      throw new Error(
        `Error fetching offer redemptions: ${redemptionsDataError.message}`,
      )
    }
    if (offerError) {
      throw new Error(`Error fetching offers: ${offerError.message}`)
    }

    if (!offers || offers.length === 0) {
      console.log("No offers found in production database.")
      return
    }

    if (requirementsError) {
      throw new Error(
        `Error fetching offer requirements: ${requirementsError.message}`,
      )
    }

    if (!requirements || requirements.length === 0) {
      console.log("No offer requirements found in production database.")
      return
    }

    // Upserting the requirement model
    const { error: offerUpsertError } = await warehouse
      .schema("raw")
      .from("offers")
      .upsert(offers, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    const { error: offerRequirementsUpsertError } = await warehouse
      .schema("raw")
      .from("offer_requirements")
      .upsert(requirements, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    const { error: redemptionUpsertError } = await warehouse
      .schema("raw")
      .from("offer_redemptions")
      .upsert(redemptionsData, { onConflict: "id" })
    if (
      offerRequirementsUpsertError ||
      offerUpsertError ||
      redemptionUpsertError
    ) {
      throw new Error(
        `Error upserting offers: ${offerRequirementsUpsertError?.message || offerUpsertError?.message || redemptionUpsertError?.message}`,
      )
    }

    console.log(`✅ Synced ${requirements.length} offer requirement(s)`)
    console.log(`✅ Synced ${offers.length} offers`)
  } catch (error) {
    throw new Error(`Failed to sync offers: ${error}`)
  }
}
