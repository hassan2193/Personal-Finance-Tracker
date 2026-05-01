const Budget = require("../models/Budget");

// SET BUDGET FOR MONTH
const setBudget = async (req, res) => {
  try {
    const { limit, month, year } = req.body;

    const budget = await Budget.create({
      user: req.user.id,
      limit,
      month,
      year,
    });

    res.json(budget);
  } catch (err) {
    res.status(500).json("Error setting budget");
  }
};

// GET BUDGETS FOR USER
const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user.id });
    res.json(budgets);
  } catch (err) {
    res.status(500).json("Error fetching budgets");
  }
};

module.exports = {
  setBudget,
  getBudgets,
};
