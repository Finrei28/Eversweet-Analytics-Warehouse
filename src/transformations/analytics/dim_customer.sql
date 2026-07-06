-- ========================================================================
-- DIMENSION CUSTOMER: Builds the customer lookup table (analytics.dim_customer)
-- Goal: Assign a surrogate key and track core attributes needed for reporting.
-- ========================================================================

DROP TABLE IF EXISTS analytics.dim_customer;

CREATE TABLE analytics.dim_customer AS

SELECT
    c.customer_id,
    c.first_name,
    c.last_name,
    c.created_at
FROM staging.stg_customers 