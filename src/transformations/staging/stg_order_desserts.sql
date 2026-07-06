-- ========================================================================
-- STAGING ORDER DESSERTS: Standardizes raw order_desserts data from raw.order_desserts -> staging.stg_order_desserts
-- Goal:  Create a unified order_desserts view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_order_desserts;

CREATE TABLE staging.stg_order_desserts AS

SELECT
    id AS order_dessert_id,
    orderId AS order_id,
    dessertId AS dessert_id,
    offerId AS offer_id,
    quantity,
    priceInCents AS price_in_cents,
    loyaltyPointsUsed AS loyalty_points_used,
    discountedAmountInCents AS discounted_amount_in_cents,
    promoId AS promo_id
FROM raw.order_desserts;

