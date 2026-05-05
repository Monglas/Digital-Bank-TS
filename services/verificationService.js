const axios = require("axios");

const BASE_URL = process.env.BASE_URL;
const API_KEY = process.env.API_KEY;

exports.verifyBVN = async (bvn) => {
  const response = await axios.post(
    `${BASE_URL}/api/v1/bvn/verify`,
    { bvn },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    }
  );

  return response.data;
};

exports.verifyNIN = async (nin) => {
  const response = await axios.post(
    `${BASE_URL}/api/v1/nin/verify`,
    { nin },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`
      }
    }
  );

  return response.data;
};