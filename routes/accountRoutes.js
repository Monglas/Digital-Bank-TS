const router = require("express").Router();
const { createAccount } = require("../controllers/accountController");

router.post("/create-account", createAccount);

module.exports = router;