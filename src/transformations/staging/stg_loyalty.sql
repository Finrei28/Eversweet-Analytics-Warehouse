-- ========================================================================
-- STAGING LOYALTIES: Standardizes raw loyalties data from raw.loyalties -> staging.stg_loyalties
-- Goal: Create a unified loyalties view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_loyalties;

CREATE TABLE staging.stg_loyalties AS

SELECT
    id AS loyalty_id,
    userId AS customer_id,
    points
FROM raw.loyalties;