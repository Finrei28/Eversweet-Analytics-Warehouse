-- ========================================================================
-- STAGING PROMOS: Standardizes raw promos data from raw.promos -> staging.stg_promos
-- Goal:  Create a unified promos view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_promos;

CREATE TABLE staging.stg_promos AS

SELECT
    id AS promo_id,
    name AS promo_name,
    type AS promo_type,
    value as promo_discount_value,
    isActive as is_active,
    startsAt AS starts_at,
    endsAt AS ends_at
FROM raw.promos;