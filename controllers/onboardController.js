const User = require("../models/User");
const { verifyBVN } = require("../services/nibssService");

exports.onboardUser = async (req, res) => {
  try {
    const { name, email, password, bvn } = req.body;

    // Token from Swagger (you will paste it manually for now)
    const token = process.env.NIBSS_TOKEN;

    // Call NIBSS API
    const verification = await verifyBVN(bvn, token);

    if (!verification.success) {
      return res.status(400).json({ msg: "BVN verification failed" });
    }

    // Save user
    const user = await User.create({
      name,
      email,
      password,
      bvn,
      verified: true
    });

    res.json({
      msg: "User onboarded successfully",
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};