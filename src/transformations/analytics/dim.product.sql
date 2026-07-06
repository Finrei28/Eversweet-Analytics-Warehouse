-- ========================================================================
-- DIMENSION PRODUCT: Builds the product lookup table (analytics.dim_product)
-- Goal: Assign a surrogate key and track core attributes needed for reporting.
-- ========================================================================

DROP TABLE IF EXISTS analytics.dim_product;

CREATE TABLE analytics.dim_product AS

SELECT
    ROW_NUMBER() OVER (ORDER BY p.dessert_id) AS product_key,

    p.dessert_id AS product_id,

    p.dessert_name AS product_name,
    p.dessert_chinese_name AS product_chinese_name,

    c.category_key,
    p.category_id,
    c.category_name,

    p.promo_id,
    pr.promo_name,
    pr.promo_type,

    p.price_in_cents,
    p.price_in_loyalty_points,

    p.is_available_for_purchase,

    p.created_at

FROM staging.stg_desserts p

LEFT JOIN analytics.dim_category c
    ON p.category_id = c.category_id

LEFT JOIN analytics.dim_promo pr
    ON p.promo_id = pr.promo_id;
