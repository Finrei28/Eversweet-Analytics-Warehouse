DROP TABLE IF EXISTS analytics.dim_date;

CREATE TABLE analytics.dim_date AS

SELECT
    TO_CHAR(d, 'YYYYMMDD')::INT AS date_key,
    d AS full_date,

    EXTRACT(DAY FROM d) AS day,
    EXTRACT(MONTH FROM d) AS month,
    TO_CHAR(d, 'Month') AS month_name,

    EXTRACT(QUARTER FROM d) AS quarter,
    EXTRACT(YEAR FROM d) AS year,

    EXTRACT(DOW FROM d) AS weekday_number,
    TO_CHAR(d, 'Day') AS weekday_name,

    CASE
        WHEN EXTRACT(DOW FROM d) IN (0, 6) THEN TRUE
        ELSE FALSE
    END AS is_weekend

    CASE
        WHEN d = (
            DATE_TRUNC('month', d)
            + INTERVAL '1 month'
            - INTERVAL '1 day'
        )::date
        THEN TRUE
        ELSE FALSE
    END AS is_month_end

FROM generate_series(
    CURRENT_DATE - INTERVAL '5 years',
    CURRENT_DATE + INTERVAL '5 years',
    INTERVAL '1 day'
) AS d;