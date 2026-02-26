import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("bmr_knowledge.db");

// Initialize mock BioMed knowledge base
db.exec(`
  CREATE TABLE IF NOT EXISTS knowledge (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    category TEXT
  );

  CREATE TABLE IF NOT EXISTS chat_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT,
    role TEXT,
    content TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed some data if empty
const count = db.prepare("SELECT COUNT(*) as count FROM knowledge").get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare("INSERT INTO knowledge (title, content, category) VALUES (?, ?, ?)");
  insert.run("CRISPR-Cas9 Protocol", "Standard operating procedure for gene editing in mammalian cells using CRISPR-Cas9...", "Genetics");
  insert.run("Clinical Trial Phase III Results", "Analysis of the latest oncology drug trial showing 15% improvement in survivability...", "Oncology");
  insert.run("Protein Folding Dynamics", "Recent breakthroughs in using AI to predict complex protein structures...", "Biochemistry");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.get("/api/knowledge", (req, res) => {
    const data = db.prepare("SELECT * FROM knowledge").all();
    res.json(data);
  });

  app.post("/api/chat", async (req, res) => {
    // This endpoint is deprecated in favor of frontend-direct Gemini calls
    // but kept for backward compatibility if needed, though now it just logs
    const { message, sessionId } = req.body;
    
    try {
      db.prepare("INSERT INTO chat_history (session_id, role, content) VALUES (?, ?, ?)").run(sessionId, 'user', message || "[Attachment]");
      res.json({ status: "logged" });
    } catch (dbError) {
      console.error("Database Error:", dbError);
      res.status(500).json({ error: "Database error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BMR Server running on http://localhost:${PORT}`);
  });
}

startServer();
