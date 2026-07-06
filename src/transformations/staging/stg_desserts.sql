-- ========================================================================
-- STAGING DESSERTS: Standardizes raw desserts data from raw.desserts -> staging.stg_desserts
-- Goal: Create a unified desserts view for downstream analytics.
-- ========================================================================
DROP TABLE IF EXISTS staging.stg_desserts;

CREATE TABLE staging.stg_desserts AS

SELECT
    id AS dessert_id,
    name AS dessert_name,
    chineseName AS dessert_chinese_name,
    categoryId AS category_id,
    promoId AS promo_id,
    priceInCents AS price_in_cents,
    priceInLoyaltyPoints AS price_in_loyalty_points,
    isAvailableForPurchase AS is_available_for_purchase,
    createdAt AS created_at
FROM raw.desserts;