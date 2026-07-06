-- ========================================================================
-- DIMENSION PROMO: Builds the promo lookup table (analytics.dim_promo)
-- Goal: Assign a surrogate key and track core attributes needed for reporting.
-- ========================================================================

DROP TABLE IF EXISTS analytics.dim_promo;

CREATE TABLE analytics.dim_promo AS

SELECT
    ROW_NUMBER() OVER (ORDER BY p.promo_id) AS promo_key,

    p.promo_id,
    p.promo_name,
    p.promo_type,
    p.promo_discount_value,
    p.is_active,
    p.starts_at,
    p.ends_at
FROM staging.stg_promos
