const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

exports.transfer = async (req, res) => {
  const { senderAcc, receiverAcc, amount } = req.body;

  const sender = await Account.findOne({ accountNumber: senderAcc });
  const receiver = await Account.findOne({ accountNumber: receiverAcc });

  if (!sender || !receiver) {
    return res.status(404).json({ message: "Account not found" });
  }

  if (sender.balance < amount) {
    return res.status(400).json({ message: "Insufficient funds" });
  }

  sender.balance -= amount;
  receiver.balance += amount;

  await sender.save();
  await receiver.save();

  await Transaction.create({
    sender: senderAcc,
    receiver: receiverAcc,
    amount
  });

  res.json({ message: "Transfer successful" });
};

exports.getTransactions = async (req, res) => {
  const { accountNumber } = req.params;

  const transactions = await Transaction.find({
    $or: [
      { sender: accountNumber },
      { receiver: accountNumber }
    ]
  });

  res.json(transactions);
};