const Category = require("../models/Category");

// CREATE CATEGORY
exports.createCategory = async (req, res) => {
  try {
    const { name, type } = req.body;

    const category = await Category.create({ name, type });

    res.json(category);
  } catch (err) {
    res.status(500).json("Error creating category");
  }
};

// GET ALL
exports.getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};
