-- ========================================================================
-- STAGING LOYALTY RECORDS: Standardizes raw loyalty_records data from raw.loyalty_records -> staging.stg_loyalty_records
-- Goal: Create a unified loyalty_records view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_loyalty_records;

CREATE TABLE staging.stg_loyalty_records AS

SELECT
    id AS loyalty_record_id,
    change AS change_in_points,
    reason AS reason_for_change,
    createdAt AS created_at,
    loyaltyId AS loyalty_id
FROM raw.loyalty_records;

