-- ========================================================================
-- STAGING CUSTOMERS: Standardizes raw customer data from raw.customers -> staging.stg_customers
-- Goal: Create a unified customer view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_customers;

CREATE TABLE staging.stg_customers AS

SELECT
    id AS customer_id,
    firstName AS first_name,
    lastName AS last_name,
    createdAt AS created_at,
FROM raw.customers c
WHERE role = 'USER';
