-- =======================================================================
-- QUERY: website vs app revenue by month
-- Goal: calculate the revenue for each month by website vs app.
-- ========================================================================

SELECT
    d.year,
    d.month,
    d.month_name,

    CASE 
        WHEN f.platform = 'WEBSITE' THEN 'website'
        WHEN f.platform = 'APP' THEN 'app'
        ELSE 'other'
    END AS platform,

    SUM(f.net_amount) AS total_revenue

FROM analytics.fact_sales f

JOIN analytics.dim_date d
    ON f.date_key = d.date_key

GROUP BY
    d.year,
    d.month,
    d.month_name,
    platform

ORDER BY
    d.year,
    d.month,
    platform;