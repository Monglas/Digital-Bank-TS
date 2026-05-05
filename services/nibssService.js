const axios = require("axios");

exports.verifyBVN = async (bvn) => {
  const res = await axios.post(
    process.env.NIBSS_BASE_URL + "/verify-bvn",
    { bvn },
    {
      headers: { Authorization: `Bearer ${process.env.NIBSS_API_KEY}` }
    }
  );
  return res.data;
};