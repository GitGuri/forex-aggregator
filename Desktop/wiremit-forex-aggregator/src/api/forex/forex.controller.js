const Rate = require('../../database/models/rate.model');

exports.getRates = async (req, res) => {
  try {
    const latestRates = await Rate.find().sort({ timestamp: -1 }).limit(3);
    res.json(latestRates);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve rates' });
  }
};

exports.getRatesByCurrency = async (req, res) => {
  try {
    const { currencyPair } = req.params;
    const latestRate = await Rate.findOne({ currencyPair: currencyPair.toUpperCase() }).sort({ timestamp: -1 });

    if (!latestRate) {
      return res.status(404).json({ error: 'Currency pair not found' });
    }
    res.json(latestRate);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve rate' });
  }
};

exports.getHistoricalRates = async (req, res) => {
  try {
    const { currencyPair } = req.query;
    let query = {};
    if (currencyPair) {
      query.currencyPair = currencyPair.toUpperCase();
    }
    const historicalRates = await Rate.find(query).sort({ timestamp: -1 });

    res.json(historicalRates);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve historical rates' });
  }
};