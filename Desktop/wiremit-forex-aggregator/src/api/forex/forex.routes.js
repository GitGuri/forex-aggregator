const express = require('express');
const { getRates, getRatesByCurrency, getHistoricalRates } = require('./forex.controller');
const { protect } = require('../auth/auth.middleware');

const router = express.Router();

router.get('/rates', protect, getRates);
router.get('/rates/:currencyPair', protect, getRatesByCurrency);
router.get('/historical/rates', protect, getHistoricalRates);

module.exports = router; 



