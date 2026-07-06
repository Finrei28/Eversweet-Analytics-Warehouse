-- ========================================================================
-- STAGING MEMBERSHIPS: Standardizes raw membership data from raw.memberships -> staging.stg_memberships
-- Goal: Create a unified membership view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_memberships;

CREATE TABLE staging.stg_memberships AS

SELECT
    id AS membership_id,
    userId AS customer_id,
    startDate AS start_date,
    endDate AS end_date,
    createdAt AS created_at,
    cancel,
    isActive AS is_active,
    totalMonths AS total_months,
    planId AS plan_id
FROM raw.memberships
