const express = require("express");
const app = express();

require("dotenv").config();

// DB connect
const connectDB = require("./config/db");
connectDB();

// middleware(for reading json formatted data)
app.use(express.json());

// routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

app.use("/api/transactions", require("./routes/transactionRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/budgets", require("./routes/budgetRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("Working authentication system with JWT");
});

// server start (PORT from .env)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
