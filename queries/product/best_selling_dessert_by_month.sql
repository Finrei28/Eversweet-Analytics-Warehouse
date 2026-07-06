-- =======================================================================
-- QUERY: best selling dessert by month
-- Goal: Calculate the best selling dessert by month returning the top dessert for each month.
-- ========================================================================

WITH monthly_sales AS (
    SELECT
        d.year,
        d.month,
        d.month_name,
        p.product_name,
        SUM(f.quantity) AS total_quantity_sold

    FROM analytics.fact_sales f

    JOIN analytics.dim_product p
        ON f.product_id = p.product_id

    JOIN analytics.dim_date d
        ON f.date_key = d.date_key

    GROUP BY
        d.year,
        d.month,
        d.month_name,
        p.product_name
)

SELECT *
FROM (
    SELECT *,
           ROW_NUMBER() OVER (
               PARTITION BY year, month
               ORDER BY total_quantity_sold DESC
           ) AS r
    FROM monthly_sales
) ranked

WHERE r = 1

ORDER BY year, month;