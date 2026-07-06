-- ========================================================================
-- STAGING OFFER REDPTIONS: Standardizes raw offer_redemptions data from raw.offer_redemptions -> staging.stg_offer_redemptions
-- Goal:  Create a unified offer_redemptions view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_offer_redemptions;

CREATE TABLE staging.stg_offer_redemptions AS

SELECT
    id AS offer_redemption_id,
    offerId AS offer_id,
    membershipId AS membership_id,
    unlockedAt AS unlocked_at,
    redeemedAt AS redeemed_at,
    renewsAt AS renews_at,
    status,
    used AS used_count
FROM raw.offer_redemptions;


