-- ========================================================================
-- DIMENSION MEMBERSHIP: Builds the membership lookup table (analytics.dim_membership)
-- Goal: Assign a surrogate key and track core attributes needed for reporting.
-- ========================================================================

DROP TABLE IF EXISTS analytics.dim_membership;

CREATE TABLE analytics.dim_membership AS

SELECT
    m.membership_id,
    m.plan_id,
    m.is_active,
    m.cancel,
    m.customer_id,
    m.startDate AS start_date,
    m.endDate AS end_date,
    m.created_at,
    m.total_months
FROM staging.stg_memberships m