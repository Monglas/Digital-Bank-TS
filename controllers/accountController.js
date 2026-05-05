const Account = require("../models/Account");
const User = require("../models/User");

exports.createAccount = async (req, res) => {
  try {
    const { userId } = req.body;

    // Check if user exists
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Check if verified
    if (!user.verified) {
      return res.status(400).json({ msg: "User not verified" });
    }

    // Ensure only one account
    const existingAccount = await Account.findOne({ userId });

    if (existingAccount) {
      return res.json(existingAccount);
    }

    // Generate account number
    const accountNumber = Math.floor(1000000000 + Math.random() * 9000000000).toString();

    // Create account
    const account = await Account.create({
      userId,
      accountNumber
    });

    res.json({
      msg: "Account created successfully",
      account
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

if (!user.isVerified) {
  return res.status(400).json({
    message: "User must be verified before creating account"
  });
}