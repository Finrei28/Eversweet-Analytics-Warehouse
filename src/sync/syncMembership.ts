/**
 * @file src/sync/syncPlans.ts
 * Responsible for syncing public.MembershipPlan -> raw.membership_plans and public.Membership -> raw.memberships
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Membership' table and upserts it into
 * the warehouse's raw.memberships table.
 *  Extracts all data from the production 'MembershipPlan' table and upserts it into
 * the warehouse's raw.membership_plans table.

 */
export async function syncMembership() {
  console.log("   -> Syncing Membership Details...")
  try {
    const { data: memberships, error: membershipDetailsError } =
      await production.from("Membership").select("*")
    if (membershipDetailsError) {
      throw new Error(
        `Error fetching membership details: ${membershipDetailsError.message}`,
      )
    }

    const { data: plans, error: plansError } = await production
      .from("MembershipPlan")
      .select("*")

    if (plansError) {
      throw new Error(`Error fetching membership plans: ${plansError.message}`)
    }

    if (!plans || plans.length === 0) {
      console.log("No membership plans found in production database.")
      return
    }

    const { error: membershipUpsertError } = await warehouse
      .schema("raw")
      .from("memberships")
      .upsert(memberships, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    const { error: upsertError } = await warehouse
      .schema("raw")
      .from("membership_plans")
      .upsert(plans, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    if (upsertError || membershipUpsertError) {
      throw new Error(
        `Error upserting membership plans: ${upsertError?.message || membershipUpsertError?.message}`,
      )
    }
    console.log(`✅ Synced ${plans.length} membership plans`)
  } catch (error) {
    throw new Error(`Failed to sync membership plans: ${error}`)
  }
}
