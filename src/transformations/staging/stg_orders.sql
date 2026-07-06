-- ========================================================================
-- STAGING ORDERS: Standardizes raw order data from raw.orders -> staging.stg_orders
-- Goal:  Create a unified order view for downstream analytics.
-- ========================================================================

DROP TABLE IF EXISTS staging.stg_orders;

CREATE TABLE staging.stg_orders AS

SELECT
    id AS order_id,
    source AS platform,
    priceInCents AS price_in_cents,
    discountedAmountInCents AS discounted_amount_in_cents,
    customerFirstName AS customer_first_name,
    customerLastName AS customer_last_name,
    customerEmail AS customer_email,
    customerPhoneNumber AS customer_phone_number,
    completedAt AS completed_at,
    pickedUpAt AS picked_up_at,
    status AS order_status,
    dineIn AS is_dine_in,
    pickUpTime AS pick_up_time,
    createdAt AS created_at,
    appUserId AS customer_id
FROM raw.orders;