WITH monthly_revenue AS (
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

        SUM(f.net_amount) AS revenue

    FROM analytics.fact_sales f

    JOIN analytics.dim_date d
        ON f.date_key = d.date_key

    LEFT JOIN analytics.dim_customer c
        ON f.customer_id = c.customer_id

    LEFT JOIN analytics.dim_membership m
        ON c.customer_id = m.customer_id

    GROUP BY
        d.year,
        d.month,
        d.month_name,
        customer_type
)

SELECT
    year,
    month,
    month_name,

    SUM(CASE WHEN customer_type = 'active_member' THEN revenue ELSE 0 END) AS member_revenue,

    SUM(CASE WHEN customer_type = 'non_member' THEN revenue ELSE 0 END) AS non_member_revenue,

    SUM(CASE WHEN customer_type = 'active_member' THEN revenue ELSE 0 END)
    / NULLIF(SUM(CASE WHEN customer_type = 'non_member' THEN revenue ELSE 0 END), 0)
    AS membership_uplift_ratio

FROM monthly_revenue

GROUP BY
    year,
    month,
    month_name

ORDER BY
    year,
    month;