/**
 * @file src/sync/syncIngredients.ts
 * Responsible for syncing public.ingredient -> raw.ingredients
 */

import { production, warehouse } from "../../lib/db"

/**
 * Extracts all data from the production 'Ingredient' table and upserts it into
 * the warehouse's raw.ingredients table.
 * Extracts all data from the production 'DessertIngredient' table and upserts it into
 * the warehouse's raw.dessert_ingredient table.
 */
export async function syncIngredients() {
  console.log("   -> Syncing Ingredients...")
  try {
    // Fetch core ingredient data
    const { data: ingredients, error } = await production
      .from("Ingredient")
      .select("*")

    const { data: dessertIngredients, error: dessertIngredientsError } =
      await production.from("DessertIngredient").select("*")

    const { data: categoryCustomisation, error: categoryCustomisationError } =
      await production.from("CategoryCustomisation").select("*")

    if (error || dessertIngredientsError || categoryCustomisationError) {
      throw new Error(
        `Error fetching ingredients: ${error?.message || dessertIngredientsError?.message || categoryCustomisationError?.message}`,
      )
    }

    if (!ingredients || ingredients.length === 0) {
      console.log("No ingredients found in production database.")
      return
    }

    const { error: upsertError } = await warehouse
      .schema("raw")
      .from("ingredients")
      .upsert(ingredients, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    const { error: upsertDessertIngredientsError } = await warehouse
      .schema("raw")
      .from("dessert_ingredients")
      .upsert(dessertIngredients, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    const { error: upsertCategoryCustomisationError } = await warehouse
      .schema("raw")
      .from("category_customisations")
      .upsert(categoryCustomisation, {
        onConflict: "id", // Assuming 'id' is the primary key used for conflict resolution
      })

    if (
      upsertError ||
      upsertDessertIngredientsError ||
      upsertCategoryCustomisationError
    ) {
      throw new Error(
        `Error upserting ingredients: ${upsertError?.message || upsertDessertIngredientsError?.message || upsertCategoryCustomisationError?.message}`,
      )
    }
    console.log(`✅ Synced ${ingredients.length} ingredients`)
  } catch (error) {
    throw new Error(`Failed to sync ingredients: ${error}`)
  }
}
