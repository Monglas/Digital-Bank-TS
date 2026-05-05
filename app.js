const express = require("express");
require("dotenv").config();

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const verificationRoutes = require("./routes/verificationRoutes");
const accountRoutes = require("./routes/accountRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();

app.use(express.json());

connectDB();

app.use("/user", userRoutes);
app.use("/verify", verificationRoutes);
app.use("/account", accountRoutes);
app.use("/transaction", transactionRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});