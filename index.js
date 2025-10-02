import express from "express";
import cors from "cors";
import tracklists from "1001-tracklists-api";

const app = express();
app.use(cors());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "1001 API is running!" });
});

// Get charts
app.get("/charts", async (req, res) => {
  try {
    const data = await tracklists.getCharts();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search tracklists
app.get("/tracklists", async (req, res) => {
  try {
    const { q } = req.query; // e.g. ?q=avicii
    const data = await tracklists.getTracklists({ search: q });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Listening on port ${port}`));
