-- ========================================================================
-- STAGING CATEGORIES: Standardizes raw categories data from raw.categories -> staging.stg_categories
-- Goal: Create a unified categories view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_categories;

CREATE TABLE staging.stg_categories AS

SELECT
    id AS category_id,
    name AS category_name,
    promoId As promo_id
FROM raw.categories;