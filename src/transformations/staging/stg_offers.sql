-- ========================================================================
-- STAGING OFFERS: Standardizes raw offers data from raw.offers -> staging.stg_offers
-- Goal: Create a unified offers view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_offers;

CREATE TABLE staging.stg_offers AS

SELECT
    id AS offer_id,
    name AS offer_name,
    description AS offer_description,
    isActive AS is_active,
    dessertId AS dessert_id,
    categoryId AS category_id,
    itemPriceInCents AS item_price_in_cents,
    discountAmount AS discount_amount,
    limit AS offer_limit
FROM raw.offers;