import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  cuisine: String,
  title: String,
  rating: {
    type: Number,
    default: null,
  },
  prep_time: {
    type: Number,
    default: null,
  },
  cook_time: {
    type: Number,
    default: null,
  },
  total_time: {
    type: Number,
    default: null,
  },
  description: String,
  nutrients: mongoose.Schema.Types.Mixed,
  serves: String,
});

export const Recipe = mongoose.model("Recipe", recipeSchema);