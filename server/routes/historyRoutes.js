const express = require("express");
const ViewHistory = require("../models/ViewHistory");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/me", async (req, res) => {
  try {
    const history = await ViewHistory.find({ user: req.user.id })
      .populate("flashcard", "question deck difficulty")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Failed to load history" });
  }
});

module.exports = router;