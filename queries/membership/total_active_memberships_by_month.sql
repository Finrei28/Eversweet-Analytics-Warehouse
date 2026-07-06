SELECT
    d.year,
    d.month,
    d.month_name,
    COUNT(DISTINCT m.membership_id) AS total__active_memberships
FROM analytics.dim_date d

JOIN analytics.dim_membership m
    ON d.full_date >= m.start_date AND (m.end_date IS NULL OR m.end_date >= d.full_date)

WHERE d.is_month_end

GROUP BY 
    d.year,
    d.month,
    d.month_name

ORDER BY
    d.year,
    d.month;