-- ========================================================================
-- DIMENSION PRODUCT: Builds the product lookup table (analytics.dim_product)
-- Goal: Assign a surrogate key and track core attributes needed for reporting.
-- ========================================================================

DROP TABLE IF EXISTS analytics.dim_product;

CREATE TABLE analytics.dim_product AS

SELECT
    ROW_NUMBER() OVER (ORDER BY c.category_id) AS category_key,

    c.category_id,
    c.category_name,
    c.promoId

FROM staging.stg_categories c

