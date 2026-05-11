const express = require("express");
const User = require("../models/User");
const Flashcard = require("../models/Flashcard");
const ViewHistory = require("../models/ViewHistory");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

router.use(authMiddleware);
router.use(adminMiddleware);

router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to load users" });
  }
});

router.get("/history", async (req, res) => {
  try {
    const history = await ViewHistory.find()
      .populate("user", "name email role")
      .populate("flashcard", "question deck difficulty")
      .sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: "Failed to load learning history" });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const [users, cards, history] = await Promise.all([
      User.countDocuments(),
      Flashcard.countDocuments(),
      ViewHistory.countDocuments(),
    ]);

    res.json({ users, cards, history });
  } catch (error) {
    res.status(500).json({ message: "Failed to load admin stats" });
  }
});

module.exports = router;