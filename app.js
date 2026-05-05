const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express(); // ✅ THIS LINE FIXES YOUR ERROR

// Middleware
app.use(express.json());

// Routes
app.use("/api", require("./routes/onboardRoutes"));

app.use("/api/account", require("./routes/accountRoutes"));

// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});