-- ========================================================================
-- FACT SALES: Builds the core transactional fact table (analytics.fact_sales)
-- Goal: Join orders and items to calculate measurable metrics (amount, quantity) where one row should represent a single sale (order item).
-- ========================================================================

DROP TABLE IF EXISTS analytics.fact_sales;

CREATE TABLE analytics.fact_sales AS

SELECT
    od.order_dessert_id AS sale_id,

    o.order_id,
    o.customer_id,

    od.dessert_id AS product_id,

    o.platform,

    TO_CHAR(o.created_at, 'YYYYMMDD')::INT AS date_key,

    od.promo_id,
    od.offer_id,

    od.quantity,

    od.price_in_cents AS unit_price,

    od.price_in_cents * od.quantity AS gross_amount,

    od.discounted_amount_in_cents AS discounted_amount,

    ((od.price_in_cents - od.discounted_amount_in_cents) * od.quantity)  AS net_amount,

    od.loyalty_points_used

FROM staging.stg_order_desserts od

JOIN staging.stg_orders o
    ON od.orderId = o.order_id

WHERE o.order_status = 'PICKED_UP';