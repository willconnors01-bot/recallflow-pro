const express = require("express");
const Flashcard = require("../models/Flashcard");
const ViewHistory = require("../models/ViewHistory");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  try {
    const cards = await Flashcard.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: "Failed to load flashcards" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { question, answer, deck, difficulty } = req.body;

    if (!question || !answer || !deck) {
      return res.status(400).json({ message: "Question, answer, and deck are required" });
    }

    const card = await Flashcard.create({
      user: req.user.id,
      question,
      answer,
      deck,
      difficulty,
    });

    res.status(201).json(card);
  } catch (error) {
    res.status(400).json({ message: "Failed to create flashcard" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updated = await Flashcard.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Flashcard not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update flashcard" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Flashcard.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Flashcard not found" });
    }

    await ViewHistory.deleteMany({ flashcard: req.params.id });

    res.json({ message: "Flashcard deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete flashcard" });
  }
});

router.post("/:id/study", async (req, res) => {
  try {
    const card = await Flashcard.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!card) {
      return res.status(404).json({ message: "Flashcard not found" });
    }

    const history = await ViewHistory.create({
      user: req.user.id,
      flashcard: card._id,
      result: "studied",
    });

    res.status(201).json(history);
  } catch (error) {
    res.status(500).json({ message: "Failed to save study history" });
  }
});

module.exports = router;