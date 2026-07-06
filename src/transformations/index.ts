import fs from "fs/promises"
import { warehouseClient } from "../../lib/db"

async function executeFile(filePath: string) {
  const sql = await fs.readFile(filePath, "utf8")
  await warehouseClient.query(sql)
}

async function main() {
  await warehouseClient.connect()

  await executeFile("src/transformations/staging/stg_customers.sql")
  await executeFile("src/transformations/staging/stg_orders.sql")

  await executeFile("src/transformations/analytics/dim_customer.sql")
  await executeFile("src/transformations/analytics/fact_sales.sql")

  await warehouseClient.end()
}

main()
