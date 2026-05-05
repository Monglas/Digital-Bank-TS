const User = require("../models/User");
const { verifyBVN, verifyNIN } = require("../services/verificationService");

// BVN verification
exports.verifyBVNController = async (req, res) => {
  const { userId, bvn } = req.body;

  try {
    const result = await verifyBVN(bvn);

    if (result) {
      await User.findByIdAndUpdate(userId, {
        bvn,
        isVerified: true
      });

      return res.json({
        message: "BVN verification successful",
        data: result
      });
    }

    res.status(400).json({ message: "BVN verification failed" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// NIN verification
exports.verifyNINController = async (req, res) => {
  const { userId, nin } = req.body;

  try {
    const result = await verifyNIN(nin);

    if (result) {
      await User.findByIdAndUpdate(userId, {
        nin,
        isVerified: true
      });

      return res.json({
        message: "NIN verification successful",
        data: result
      });
    }

    res.status(400).json({ message: "NIN verification failed" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};