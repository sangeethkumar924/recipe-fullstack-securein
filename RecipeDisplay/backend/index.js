import express from "express";
import mongoose from "mongoose";
import fs from "fs";
import { Recipe } from "./models/Recipe.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors())

mongoose.connect("mongodb+srv://sangikumar60_db_user:sangeeth@cluster0.36feopk.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));



const cleanNumber = (value) => {
  if (value === "NaN" || value === null || value === undefined) {
    return null;
  }
  if (isNaN(value)) {
    return null;
  }
  return Number(value);
};

//parse-json

const seedData = async () => {
  try {
    const count = await Recipe.countDocuments();
    if (count > 0) {
      console.log("Data already exists ");
      return;
    }

    const rawData = fs.readFileSync("./data/US_recipes_null.json", "utf-8");
    const data = JSON.parse(rawData);

    const formattedData = Object.values(data).map(recipe => ({
      cuisine: recipe.cuisine || null,
      title: recipe.title || null,
      rating: cleanNumber(recipe.rating),
      prep_time: cleanNumber(recipe.prep_time),
      cook_time: cleanNumber(recipe.cook_time),
      total_time: cleanNumber(recipe.total_time),
      description: recipe.description || null,
      nutrients: recipe.nutrients || null,
      serves: recipe.serves || null,
    }));

    await Recipe.insertMany(formattedData);

    console.log("Data Inserted Successfully");
  } catch (error) {
    console.log(error);
  }
};


mongoose.connection.once("open", () => {
  seedData();
});



app.get("/api/recipes", async (req, res) => {
  try {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;

    const sk = (page - 1) * limit;

    const total = await Recipe.countDocuments();

    const recipes = await Recipe.find()
      .sort({ rating: -1 }) // descending
      .skip(sk)
      .limit(limit);

    res.json({
      page,
      limit,
      total,
      data: recipes
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get("/api/recipes/search", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const { title, cuisine, minRating } = req.query;

    const skip = (page - 1) * limit;

    let query = {};

    if (title) {
      query.title = { $regex: title, $options: "i" };
    }

    if (cuisine) {
      query.cuisine = { $regex: cuisine, $options: "i" };
    }

    if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    const total = await Recipe.countDocuments(query);

    const recipes = await Recipe.find(query)
      .sort({ rating: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      page,
      limit,
      total,
      data: recipes
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} `);
});