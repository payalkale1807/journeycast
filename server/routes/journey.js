import express from "express";
import { calculateRoute } from "../services/routes.js";

const router = express.Router();

router.post("/calculate", async (req, res) => {
  try {
    const { origin, destination } = req.body;

    if (!origin?.latitude || !origin?.longitude) {
      return res.status(400).json({
        success: false,
        message: "Origin coordinates are required",
      });
    }

    if (!destination?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Destination is required",
      });
    }

    const route = await calculateRoute({
      origin,
      destination: destination.trim(),
    });

    res.json({
      success: true,
      route,
    });
  } catch (error) {
    console.error("Journey calculation failed:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to calculate journey",
    });
  }
});

export default router;