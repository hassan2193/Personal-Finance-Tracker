const Transaction = require("../models/Transaction");

exports.getSummary = async (req, res) => {
  const tx = await Transaction.find({ user: req.user.id });

  let income = 0;
  let expense = 0;

  tx.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  res.json({
    income,
    expense,
    balance: income - expense,
  });
};
