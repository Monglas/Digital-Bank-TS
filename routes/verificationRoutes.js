const express = require("express");
const router = express.Router();

const {
  verifyBVNController,
  verifyNINController
} = require("../controllers/verificationController");

router.post("/bvn", verifyBVNController);
router.post("/nin", verifyNINController);

module.exports = router;