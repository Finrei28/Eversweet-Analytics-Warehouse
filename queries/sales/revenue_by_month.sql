-- =======================================================================
-- QUERY: Revenue by Month
-- Goal: Calculate total revenue for each month.
-- ========================================================================


SELECT
    d.month_name,
    SUM(f.net_amount) AS revenue
FROM analytics.fact_sales f
JOIN analytics.dim_date d
    ON f.date_key = d.date_key
GROUP BY d.year, d.month_name
ORDER BY MIN(d.full_date);