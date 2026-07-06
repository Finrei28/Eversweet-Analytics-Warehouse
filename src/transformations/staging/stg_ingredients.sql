-- ========================================================================
-- STAGING INGREDIENTS: Standardizes raw ingredients data from raw.ingredients -> staging.stg_ingredients
-- Goal: Create a unified ingredients view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_ingredients;

CREATE TABLE staging.stg_ingredients AS

SELECT
    id AS ingredient_id,
    name AS ingredient_name,
    priceInCents AS price_in_cents,
    isAvailableForPurchase AS is_available_for_purchase
FROM raw.ingredients;