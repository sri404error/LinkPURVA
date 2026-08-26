import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "LinkPurva backend is running!",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend connected successfully",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`LinkPurva backend running at http://localhost:${PORT}`);
});