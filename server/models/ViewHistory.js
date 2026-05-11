const mongoose = require("mongoose");

const viewHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    flashcard: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Flashcard",
      required: true,
    },
    result: {
      type: String,
      enum: ["viewed", "studied"],
      default: "viewed",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ViewHistory", viewHistorySchema);