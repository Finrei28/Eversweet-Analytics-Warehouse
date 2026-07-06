import fs from "fs/promises"
// Import path module to handle file paths correctly
import * as path from "path"
import { warehouseClient } from "../../lib/db"

/**
 * Reads and executes the SQL content of a given file path.
 * @param filePath The full path to the .sql file.
 */
async function executeFile(filePath: string) {
  console.log(`Executing SQL file: ${filePath}`)
  const sql = await fs.readFile(filePath, "utf8")
  await warehouseClient.query(sql)
}

/**
 * Recursively finds all .sql files in a directory and executes them.
 * @param dirPath The starting directory path (e.g., 'src/transformations/staging').
 */
async function executeDirectorySqlFiles(dirPath: string): Promise<void> {
  console.log(`\n--- Starting execution for directory: ${dirPath} ---`)

  const entries = await fs.readdir(dirPath, { withFileTypes: true })
  let filesExecutedCount = 0

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name)
    if (entry.isFile() && fullPath.endsWith(".sql")) {
      await executeFile(fullPath)
      filesExecutedCount++
    } else if (entry.isDirectory()) {
      // Optional: Handle subdirectories here if necessary
    }
  }

  console.log(
    `--- Finished execution for ${dirPath}. Executed ${filesExecutedCount} files. ---`,
  )
}

/**
 * Main function to execute all staging and analytics transformations, managing connections.
 */
export async function transform() {
  await warehouseClient.connect() // Connect before starting work

  try {
    const stagingDir = "src/transformations/staging"
    const analyticsDir = "src/transformations/analytics"

    // Execute all SQL files in the staging directory
    await executeDirectorySqlFiles(stagingDir)

    // Execute all SQL files in the analytics directory
    await executeDirectorySqlFiles(analyticsDir)
  } catch (error) {
    console.error("\n🛑 FATAL ERROR during transformation phase:", error)
    throw new Error("Transformation process failed.") // Re-throw to be caught by src/index.ts global handler
  } finally {
    // This block always runs, regardless of success or failure
    await warehouseClient.end()
    console.log("🔌 Database connection closed after transformation.")
  }
}
