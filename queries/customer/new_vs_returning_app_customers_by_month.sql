WITH first_purchase AS (
    SELECT
        f.customer_id,
        MIN(d.full_date) AS first_purchase_date
    FROM analytics.fact_sales f

    JOIN analytics.dim_dates d
        ON f.date_key = d.date_key

    WHERE f.customer_id IS NOT NULL AND f.platform = 'APP'

    GROUP BY
        f.customer_id

)

SELECT 
    d.year,
    d.month,
    d.month_name,
    CASE 
        WHEN d.full_date = fp.first_purchase_date THEN 'new_customer'
        ELSE 'returning_customer'
    END AS customer_type,
    COUNT(f.customer_id) AS total_customers

    
FROM analytics.fact_sales f

JOIN first_purchase fp
    ON f.customer_id = fp.customer_id

JOIN analytics.dim_date d
    ON f.date_key = d.date_key

WHERE f.customer_id IS NOT NULL and f.platform = 'APP'

GROUP BY
    d.year,
    d.month,
    d.month_name,
    customer_type
ORDER BY d.year, d.month, customer_type;