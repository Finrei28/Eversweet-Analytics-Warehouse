# Dessert Analytics Warehouse Architecture

## 🎯 Project Goal
This warehouse aims to take transactional data from the live **Dessert Ordering App (Project #1)** and process it through a structured ETL pipeline into an optimized analytical data mart (**Dessert Warehouse / Project #2**). This separation ensures that complex reporting queries do not slow down the mission-critical production system.

## 🗺️ Architecture Overview
The flow follows best practices: **Raw $\to$ Staging $\to$ Analytics**.

1.  **Production (Project #1):** The live operational database containing all transactional tables (`public.*`).
2.  **Warehouse (Project #2):** Your new analytical Supabase project, which houses the data lifecycle:
    *   `raw`: Direct mirror of production schema (non-destructive snapshot).
    *   `staging`: Cleaned and validated data from `raw`.
    *   `analytics`: The final star schema source of truth for reporting.

## ⚙️ Execution Workflow (The ETL Pipeline)
This pipeline must be run in strict order:

1.  **[Database] Schema Initialization:** Run the master migration SQL to create all required schemas and tables (`raw`, `staging`, `analytics`).
2.  **[Node.js Script] Sync (Stage 1):** Extract *all* data from Production Project #1 and load it into the corresponding `raw` tables in the Warehouse. **(Source $\to$ Raw)**
3.  **[Node.js Script] Stage (Stage 2):** Run cleansing logic to transform messy `raw` records into standardized, high-quality `staging` records. **(Raw $\to$ Staging)**
4.  **[Node.js Script] Analyze (Stage 3):** Build the final star schema by joining and aggregating data from the clean `staging` tables into Dimensions (`dim_*`) and Facts (`fact_*`). **(Staging $\to$ Analytics)**
5.  **[SQL Query] Reporting:** Run your reports only against the stable, optimized `analytics` schema.

## 🛠️ Setup Instructions

1.  **Prerequisites**: Node.js, PostgreSQL/Supabase CLI access.
2.  **Environment Variables**: Create a `.env` file and populate it with credentials for both projects:
    ```bash
    # .env file
    DATABASE_URL=postgres://user:pass@localhost:5432/dessert-warehouse # For running local scripts
    PRODUCTION_URL=[...Production Connection String...]
    PRODUCTION_KEY=[...Production Anon Key...]
    WAREHOUSE_URL=[...Warehouse Connection String...]
    WAREHOUSE_KEY=[...Warehouse Anon Key...]
    ```
3.  **Install Dependencies**: `npm install` (Requires `pg`, `dotenv`, and Supabase clients).
4.  **Run the Pipeline:** `npm run full-run`

## 🚀 Commands
*   `npm run init:schema`: Creates the empty schema structure in Project #2.
*   `npm run sync`: Executes Stage 1 (Populates `raw` tables).
*   `npm run stage`: Executes Stage 2 (Cleans data into `staging`).
*   `npm run analyze`: Executes Stage 3 (Builds star schema facts/dimensions).
*   **`npm run full-run`**: Runs the entire pipeline in sequence.