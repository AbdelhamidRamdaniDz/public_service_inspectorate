const { db } = require("../lib/database")

async function initializeDatabase() {
  try {
    console.log("Initializing database...")
    await db.initialize()
    console.log("Database initialized successfully!")
  } catch (error) {
    console.error("Database initialization failed:", error)
    process.exit(1)
  }
}

initializeDatabase()
