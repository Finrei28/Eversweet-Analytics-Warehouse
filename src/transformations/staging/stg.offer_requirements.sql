-- ========================================================================
-- STAGING OFFER REQUIREMENTS: Standardizes raw offer_requirements data from raw.offer_requirements -> staging.stg_offer_requirements
-- Goal:  Create a unified offer_requirements view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_offer_requirements;

CREATE TABLE staging.stg_offer_requirements AS

SELECT
    id AS offer_requirement_id,
    offerId AS offer_id,
    dessertId AS dessert_id,
    categoryId AS category_id,
    quantity AS quantity
FROM raw.offer_requirements;

