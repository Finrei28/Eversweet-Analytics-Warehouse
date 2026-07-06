-- =======================================================================
-- QUERY: rank categories by their sales by month
-- Goal: calculate the quantity sales made per category per month.
-- ========================================================================

SELECT
    d.year,
    d.month,
    d.month_name,
    p.category_name,
    SUM(f.quantity) AS total_quantity_sold,
    SUM(f.net_amount) AS category_revenue
FROM analytics.fact_sales f
JOIN analytics.dim_date d
    ON f.date_key = d.date_key
JOIN analytics.dim_product p
    ON f.product_id = p.product_id

GROUP BY
    d.year,
    d.month,
    d.month_name,
    p.category_name

ORDER BY
    d.year,
    d.month,
    total_quantity_sold DESC;