-- =======================================================================
-- QUERY: Revenue by Month
-- Goal: how much revenue did customers who have an active membership generate vs customers that do not have an active membership.
-- ========================================================================

SELECT
    d.year,
    d.month,
    d.month_name,

    CASE
        WHEN f.customer_id IS NULL THEN 'non_member'
        WHEN m.membership_id IS NOT NULL
             AND m.start_date <= d.full_date
             AND (m.end_date IS NULL OR m.end_date >= d.full_date)
        THEN 'active_member'
        ELSE 'non_member'
    END AS customer_type,

    SUM(f.net_amount) AS total_revenue

FROM analytics.fact_sales f

JOIN analytics.dim_customer c
    ON f.customer_id = c.customer_id

LEFT JOIN analytics.dim_membership m
    ON c.membership_id = m.membership_id

JOIN analytics.dim_date d
    ON f.date_key = d.date_key

GROUP BY
    d.year,
    d.month,
    d.month_name,
    customer_type

ORDER BY
    d.year,
    d.month,
    customer_type;


