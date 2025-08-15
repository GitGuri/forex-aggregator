const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { aggregateAndStoreRates } = require('../api/forex/forex.service');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB for rate fetching job');
    
    aggregateAndStoreRates()
      .then(() => {
        console.log('Initial rate aggregation completed');
        mongoose.disconnect();
        console.log('Job finished. Disconnected from MongoDB.');
        process.exit(0);
      })
      .catch(err => {
        console.error('Error during rate aggregation:', err);
        mongoose.disconnect();
        process.exit(1);
      });
  })
  .catch(err => {
    console.error('Could not connect to MongoDB for job:', err);
    process.exit(1);
  });