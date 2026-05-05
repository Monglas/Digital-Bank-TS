const router = require("express").Router();
const { onboardUser } = require("../controllers/onboardController");

router.post("/onboard", onboardUser);

module.exports = router;