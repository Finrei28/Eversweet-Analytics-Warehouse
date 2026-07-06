```
╔════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                          EVERSWEET ANALYTICS WAREHOUSE - STAR SCHEMA                                  ║
║                                         (analytics schema)                                             ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════╝

                                      ┌─────────────────────────────┐
                                      │      📊 FACT TABLE          │
                                      │     fact_sales              │
                                      ├─────────────────────────────┤
                                      │ sale_id (PK)            *1  │
                                      │ order_id            FK──┼──────┐
                                      │ customer_id         FK──┼──┐   │
                                      │ product_id          FK──┼─┼─┐ │
                                      │ promo_id            FK──┼─┼─┼─┼─┐
                                      │ date_key            FK──┼─┼─┼─┼─┼──┐
                                      │ offer_id                │ │ │ │ │  │
                                      │ platform                │ │ │ │ │  │
                                      │ ───────────────────────│ │ │ │ │  │
                                      │ quantity            *M  │ │ │ │ │  │
                                      │ unit_price              │ │ │ │ │  │
                                      │ gross_amount            │ │ │ │ │  │
                                      │ discounted_amount       │ │ │ │ │  │
                                      │ net_amount              │ │ │ │ │  │
                                      │ loyalty_points_used     │ │ │ │ │  │
                                      └─────────────────────────┘ │ │ │ │  │
                                        │ │ │ │ │  │
                    ┌───────────────────┘ │ │ │ │  │
                    │      ┌──────────────┘ │ │ │  │
                    │      │   ┌────────────┘ │ │  │
                    │      │   │  ┌───────────┘ │  │
                    │      │   │  │   ┌─────────┘  │
                    │      │   │  │   │   ┌────────┘
                    ▼      ▼   ▼  ▼   ▼   ▼
           ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
           │ DIMENSIONS   │  │ DIMENSIONS   │  │ DIMENSIONS   │
           │dim_customer  │  │dim_product   │  │dim_date      │
           ├──────────────┤  ├──────────────┤  ├──────────────┤
           │ customer_id  │  │ category_key │  │ date_key     │
           │ first_name   │  │ category_id  │  │ full_date    │
           │ last_name    │  │ category_name│  │ day          │
           │ created_at   │  │ promoId      │  │ month        │
           └──────────────┘  └──────────────┘  │ month_name   │
                                                │ quarter      │
                ┌──────────────┐                │ year         │
                │ DIMENSIONS   │                │ weekday_num  │
                │dim_promo     │                │ weekday_name │
                ├──────────────┤                │ is_weekend   │
                │ promo_key    │                │ is_month_end │
                │ promo_id     │                └──────────────┘
                │ promo_name   │
                │ promo_type   │
                │ discount_val │
                │ is_active    │
                │ starts_at    │
                │ ends_at      │
                └──────────────┘

         ┌──────────────┐              ┌──────────────┐
         │ DIMENSIONS   │              │ DIMENSIONS   │
         │dim_membership│              │dim_category  │
         ├──────────────┤              ├──────────────┤
         │ membership_id│              │ category_key │
         │ plan_id      │              │ category_id  │
         │ is_active    │              │ category_name│
         │ cancel       │              │ promoId      │
         │ customer_id  │              └──────────────┘
         │ start_date   │
         │ end_date     │
         │ created_at   │
         │ total_months │
         └──────────────┘


╔════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                    TABLE DEFINITIONS                                                  ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 📊 FACT_SALES - Core Sales Transaction Table                                       │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Column Name              │ Data Type  │ Description                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ sale_id                  │ INTEGER    │ Primary Key - Unique sale identifier        │
│ order_id                 │ INTEGER    │ Foreign Key → stg_orders                    │
│ customer_id              │ INTEGER    │ Foreign Key → dim_customer                  │
│ product_id               │ INTEGER    │ Foreign Key → dim_product                   │
│ promo_id                 │ INTEGER    │ Foreign Key → dim_promo                     │
│ date_key                 │ INTEGER    │ Foreign Key → dim_date (YYYYMMDD format)   │
│ offer_id                 │ INTEGER    │ Related offer (if applicable)               │
│ platform                 │ TEXT       │ Sales channel/platform                      │
│ quantity                 │ INTEGER    │ Number of units sold                        │
│ unit_price               │ INTEGER    │ Price per unit (in cents)                   │
│ gross_amount             │ DECIMAL    │ unit_price * quantity (before discount)     │
│ discounted_amount        │ INTEGER    │ Total discount applied (in cents)           │
│ net_amount               │ DECIMAL    │ Final sale amount (after discount)          │
│ loyalty_points_used      │ INTEGER    │ Loyalty points redeemed in this sale        │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 👥 DIM_CUSTOMER - Customer Dimension Table                                         │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Column Name              │ Data Type  │ Description                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ customer_id              │ INTEGER    │ Primary Key - Customer identifier           │
│ first_name               │ TEXT       │ Customer's first name                       │
│ last_name                │ TEXT       │ Customer's last name                        │
│ created_at               │ TIMESTAMP  │ Account creation timestamp                  │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 🍰 DIM_PRODUCT - Product/Dessert Dimension Table                                   │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Column Name              │ Data Type  │ Description                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ category_key             │ INTEGER    │ Primary Key - Surrogate key                 │
│ category_id              │ INTEGER    │ Product category identifier                 │
│ category_name            │ TEXT       │ Product category name (e.g., Cake, Cookie) │
│ promoId                  │ INTEGER    │ Associated promotion ID                     │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 📅 DIM_DATE - Time Dimension Table                                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Column Name              │ Data Type  │ Description                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ date_key                 │ INTEGER    │ Primary Key (YYYYMMDD format)               │
│ full_date                │ DATE       │ Actual date value                           │
│ day                      │ INTEGER    │ Day of month (1-31)                         │
│ month                    │ INTEGER    │ Month of year (1-12)                        │
│ month_name               │ TEXT       │ Month name (e.g., 'January')                │
│ quarter                  │ INTEGER    │ Quarter of year (1-4)                       │
│ year                     │ INTEGER    │ Year (e.g., 2024)                           │
│ weekday_number           │ INTEGER    │ Day of week (0-6, where 0=Sunday)           │
│ weekday_name             │ TEXT       │ Day name (e.g., 'Monday')                   │
│ is_weekend               │ BOOLEAN    │ TRUE if Saturday or Sunday                  │
│ is_month_end             │ BOOLEAN    │ TRUE if last day of month                   │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 🎁 DIM_PROMO - Promotion Dimension Table                                           │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Column Name              │ Data Type  │ Description                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ promo_key                │ INTEGER    │ Primary Key - Surrogate key                 │
│ promo_id                 │ INTEGER    │ Promotion identifier                        │
│ promo_name               │ TEXT       │ Promotion name/description                  │
│ promo_type               │ TEXT       │ Type of promotion (e.g., 'discount', etc)   │
│ promo_discount_value     │ DECIMAL    │ Discount amount or percentage               │
│ is_active                │ BOOLEAN    │ Whether promotion is currently active       │
│ starts_at                │ TIMESTAMP  │ Promotion start date/time                   │
│ ends_at                  │ TIMESTAMP  │ Promotion end date/time                     │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│ 🎫 DIM_MEMBERSHIP - Membership Dimension Table                                     │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ Column Name              │ Data Type  │ Description                                 │
├─────────────────────────────────────────────────────────────────────────────────────┤
│ membership_id            │ INTEGER    │ Primary Key - Membership identifier         │
│ plan_id                  │ INTEGER    │ Membership plan/tier identifier             │
│ is_active                │ BOOLEAN    │ Whether membership is currently active      │
│ cancel                   │ BOOLEAN    │ Whether membership was cancelled            │
│ customer_id              │ INTEGER    │ Associated customer ID                      │
│ start_date               │ DATE       │ Membership start date                       │
│ end_date                 │ DATE       │ Membership end date                         │
│ created_at               │ TIMESTAMP  │ Record creation timestamp                   │
│ total_months             │ INTEGER    │ Total months of membership                  │
└─────────────────────────────────────────────────────────────────────────────────────┘


╔════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                      KEY RELATIONSHIPS                                                ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════╝

FACT_SALES (Central Hub):
  ├─→ DIM_CUSTOMER     via customer_id       (Who made the purchase)
  ├─→ DIM_PRODUCT     via product_id        (What was purchased)
  ├─→ DIM_DATE        via date_key          (When was it purchased)
  ├─→ DIM_PROMO       via promo_id          (What promotion applied)
  └─→ Order/Platform via order_id, platform (Transaction details)

DIM_PRODUCT:
  └─→ DIM_PROMO via promoId (Related promotion by category)

DIM_MEMBERSHIP:
  └─→ DIM_CUSTOMER via customer_id (Membership belongs to customer)


╔════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                   COMMON ANALYTICS QUERIES                                          ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════╝

1️⃣  REVENUE BY PRODUCT CATEGORY:
    SELECT dp.category_name, SUM(fs.net_amount) AS total_revenue
    FROM fact_sales fs
    JOIN dim_product dp ON fs.product_id = dp.category_key
    GROUP BY dp.category_name
    ORDER BY total_revenue DESC;

2️⃣  SALES TRENDS BY MONTH:
    SELECT dd.month_name, dd.year, COUNT(*) AS sales_count, SUM(fs.net_amount) AS revenue
    FROM fact_sales fs
    JOIN dim_date dd ON fs.date_key = dd.date_key
    GROUP BY dd.year, dd.month
    ORDER BY dd.year, dd.month;

3️⃣  TOP CUSTOMERS BY SPENDING:
    SELECT dc.first_name, dc.last_name, COUNT(DISTINCT fs.order_id) AS order_count,
           SUM(fs.net_amount) AS total_spent
    FROM fact_sales fs
    JOIN dim_customer dc ON fs.customer_id = dc.customer_id
    GROUP BY fs.customer_id, dc.first_name, dc.last_name
    ORDER BY total_spent DESC
    LIMIT 10;

4️⃣  PROMOTION EFFECTIVENESS:
    SELECT dp.promo_name, dp.promo_discount_value,
           COUNT(*) AS times_used, SUM(fs.net_amount) AS revenue_generated
    FROM fact_sales fs
    JOIN dim_promo dp ON fs.promo_id = dp.promo_key
    WHERE fs.promo_id IS NOT NULL
    GROUP BY fs.promo_id, dp.promo_name, dp.promo_discount_value
    ORDER BY revenue_generated DESC;

5️⃣  WEEKEND VS WEEKDAY SALES:
    SELECT dd.is_weekend, SUM(fs.net_amount) AS total_revenue,
           COUNT(*) AS transaction_count
    FROM fact_sales fs
    JOIN dim_date dd ON fs.date_key = dd.date_key
    GROUP BY dd.is_weekend;

6️⃣  MEMBER VS NON-MEMBER REVENUE:
    SELECT CASE WHEN dm.membership_id IS NOT NULL THEN 'Member' ELSE 'Non-Member' END AS status,
           SUM(fs.net_amount) AS revenue
    FROM fact_sales fs
    LEFT JOIN dim_customer dc ON fs.customer_id = dc.customer_id
    LEFT JOIN dim_membership dm ON dc.customer_id = dm.customer_id AND dm.is_active = TRUE
    GROUP BY CASE WHEN dm.membership_id IS NOT NULL THEN 'Member' ELSE 'Non-Member' END;


╔════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                      DATA FLOW PIPELINE                                              ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════╝

PRODUCTION DATABASE  →  RAW LAYER  →  STAGING LAYER  →  ANALYTICS LAYER (STAR SCHEMA)
(Transactional)        (Snapshot)    (Cleaned)           (Optimized for Reporting)

Production Tables:          Raw Tables:              Staging Tables:         Analytics Tables:
├─ User                     ├─ customers              ├─ stg_customers         ├─ dim_customer
├─ Dessert                  ├─ products               ├─ stg_products          ├─ dim_product
├─ Order                    ├─ orders                 ├─ stg_orders            ├─ dim_date
├─ OrderDessert             ├─ order_desserts         ├─ stg_order_desserts    ├─ dim_promo
├─ Membership               ├─ memberships            ├─ stg_memberships       ├─ dim_membership
├─ Promo                    ├─ promos                 ├─ stg_promos            ├─ fact_sales
├─ Category                 ├─ categories             ├─ stg_categories        └─ (optimized)
└─ Ingredient               └─ ingredients            └─ stg_ingredients


═══════════════════════════════════════════════════════════════════════════════════════════════════════════
```

This schema enables efficient reporting and analytics queries while maintaining data integrity through
proper dimensional modeling with a single fact table (fact_sales) and multiple dimension tables.
═══════════════════════════════════════════════════════════════════════════════════════════════════════════
