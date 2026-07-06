-- ========================================================================
-- STAGING DESSERT INGREDIENTS: Standardizes raw dessert_ingredients data from raw.dessert_ingredients -> staging.stg_dessert_ingredients
-- Goal: Create a unified dessert_ingredients view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_dessert_ingredients;

CREATE TABLE staging.stg_dessert_ingredients AS

SELECT
    dessertId AS dessert_id,
    ingredientId AS ingredient_id
FROM raw.dessert_ingredients;