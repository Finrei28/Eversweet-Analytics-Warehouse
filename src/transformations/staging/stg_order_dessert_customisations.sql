-- ========================================================================
-- STAGING ORDER DESSERT CUSTOMISATIONS: Standardizes raw order_dessert_customisations data from raw.order_dessert_customisations -> staging.stg_order_dessert_customisations
-- Goal:  Create a unified order_dessert_customisations view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_order_dessert_customisations;

CREATE TABLE staging.stg_order_dessert_customisations AS

SELECT
    id AS order_dessert_customisation_id,
    orderDessertId AS order_dessert_id,
    customisationId AS customisation_id,
    discountedAmountInCents AS discounted_amount_in_cents,
    quantity
FROM raw.order_dessert_customisations;


