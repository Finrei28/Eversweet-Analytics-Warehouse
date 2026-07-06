import { sync } from "./sync"
import { transform } from "./transformations" // Import the exported function

async function main() {
  console.log("🚀 Starting ELT pipeline")

  await sync()
  await transform() // Now calls the function in src/transformations/index.ts
  console.log("✅ ELT pipeline complete")
}

main().catch(console.error)
