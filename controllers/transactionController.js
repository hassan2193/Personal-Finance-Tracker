const Transaction = require("../models/Transaction");

exports.addTransaction = async (req, res) => {
  const { amount, type, category } = req.body;

  const tx = await Transaction.create({
    user: req.user.id,
    amount,
    type,
    category,
  });

  res.json(tx);
};

exports.getTransactions = async (req, res) => {
  const tx = await Transaction.find({ user: req.user.id }).populate(
    "category",
    "name",
  );

  res.json(tx);
};
