-- ========================================================================
-- STAGING MEMBERSHIP PLANS: Standardizes raw membership_plans data from raw.membership_plans -> staging.stg_membership_plans
-- Goal: Create a unified membership_plans view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_membership_plans;

CREATE TABLE staging.stg_membership_plans AS

SELECT
    id AS membership_plan_id,
    name AS membership_plan_name,
    stripePriceId AS stripe_price_id,
    membershipDiscount AS membership_discount,
    maxDiscount AS max_discount

FROM raw.membership_plans;