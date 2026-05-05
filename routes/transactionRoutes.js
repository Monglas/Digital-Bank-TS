const express = require("express");
const router = express.Router();

const {
  transfer,
  getTransactions
} = require("../controllers/transactionController");

router.post("/transfer", transfer);
router.get("/:accountNumber", getTransactions);

module.exports = router;