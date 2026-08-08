import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import journeyRoutes from "./routes/journey.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/journey", journeyRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "JourneyCast backend is running 🚀",
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`JourneyCast API running on http://localhost:${PORT}`);
});