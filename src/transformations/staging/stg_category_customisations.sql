-- ========================================================================
-- STAGING CATEGORY CUSTOMISATIONS: Standardizes raw category_customisations data from raw.category_customisations -> staging.stg_category_customisations
-- Goal: Create a unified category_customisations view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_category_customisations;

CREATE TABLE staging.stg_category_customisations AS

SELECT
    id AS category_customisation_id,
    categoryId AS category_id,
    customisationId AS customisation_id
FROM raw.category_customisations;