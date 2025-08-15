const axios = require('axios');
const Rate = require('../../database/models/rate.model');

const FOREX_APIS = [
  { 
    name: 'ExchangeRate-API',
    url: 'https://api.exchangerate-api.com/v4/latest/USD',
    transform: (data) => data.rates
  },
  { 
    name: 'Fixer.io',
    url: 'http://data.fixer.io/api/latest?access_key=free&base=USD',
    transform: (data) => data.rates
  },
  { 
    name: 'CurrencyAPI',
    url: 'https://api.currencyapi.com/v3/latest?apikey=free&base_currency=USD',
    transform: (data) => data.data
  }
];

const CURRENCY_PAIRS = ['USD-GBP', 'USD-ZAR', 'ZAR-GBP'];
const MARKUP = 0.10;

const fetchRatesFromApi = async (api) => {
  try {
    const response = await axios.get(api.url, {
      timeout: 10000 // 10 second timeout
    });
    
    if (response.status === 200 && response.data) {
      return api.transform(response.data);
    }
    return null;
  } catch (error) {
    console.error(`Error fetching rates from ${api.name}:`, error.message);
    return null;
  }
};

exports.aggregateAndStoreRates = async () => {
  console.log('Starting hourly rate aggregation...');
  const allRates = {};

  for (const api of FOREX_APIS) {
    const rates = await fetchRatesFromApi(api);
    if (rates) {
      console.log(`Successfully fetched rates from ${api.name}`);
      
      for (const pair of CURRENCY_PAIRS) {
        if (!allRates[pair]) {
          allRates[pair] = [];
        }
        
        const [base, quote] = pair.split('-');
        let rate = null;
        
        if (rates[quote]) {
          rate = rates[quote];
        } else if (rates[`${base}_${quote}`]) {
          rate = rates[`${base}_${quote}`];
        } else if (rates[`${base}${quote}`]) {
          rate = rates[`${base}${quote}`];
        }
        
        if (rate && typeof rate === 'number') {
          allRates[pair].push(rate);
        }
      }
    }
  }

  for (const pair of CURRENCY_PAIRS) {
    const ratesForPair = allRates[pair];
    if (ratesForPair && ratesForPair.length > 0) {
      const averageRate = ratesForPair.reduce((sum, rate) => sum + rate, 0) / ratesForPair.length;
      const markedUpRate = averageRate * (1 + MARKUP);

      const newRate = new Rate({
        currencyPair: pair,
        averageRate: parseFloat(averageRate.toFixed(6)),
        markedUpRate: parseFloat(markedUpRate.toFixed(6)),
      });

      await newRate.save();
      console.log(`Stored new rate for ${pair}: Average=${averageRate.toFixed(6)}, Marked Up=${markedUpRate.toFixed(6)}`);
    } else {
      console.log(`Could not get rates for ${pair} from any API.`);
    }
  }
  
  console.log('Rate aggregation completed.');
};