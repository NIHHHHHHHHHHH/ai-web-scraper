import "dotenv/config";
import express from "express";
import cors from "cors";
import { scrape } from "./scrape.js";
import { summarize } from "./summarize.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.post("/api/summarize", async (req, res) => {
  const { url } = req.body;
  const page = await scrape(url);
  const summary = await summarize(page.text);
  res.json({url, title: page.title, summary});
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));