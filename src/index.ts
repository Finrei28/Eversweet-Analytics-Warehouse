import { sync } from "./sync"
import { transform } from "./transform"

async function main() {
  console.log("🚀 Starting ETL pipeline")

  await sync()
  await transform()

  console.log("✅ ETL pipeline complete")
}

main().catch(console.error)
