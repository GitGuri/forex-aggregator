const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { aggregateAndStoreRates } = require('../api/forex/forex.service');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB for scheduler');
    
    console.log('Running initial rate aggregation...');
    aggregateAndStoreRates()
      .then(() => {
        console.log('Initial rate aggregation completed');
      })
      .catch(err => {
        console.error('Error during initial rate aggregation:', err);
      });
    
    const HOUR_IN_MS = 60 * 60 * 1000;
    
    setInterval(async () => {
      console.log('Running scheduled rate aggregation...');
      try {
        await aggregateAndStoreRates();
        console.log('Scheduled rate aggregation completed');
      } catch (err) {
        console.error('Error during scheduled rate aggregation:', err);
      }
    }, HOUR_IN_MS);
    
    console.log(`Rate aggregation scheduled to run every ${HOUR_IN_MS / 1000 / 60} minutes`);
    
  })
  .catch(err => {
    console.error('Could not connect to MongoDB for scheduler:', err);
    process.exit(1);
  });

process.on('SIGINT', () => {
  console.log('Shutting down scheduler...');
  mongoose.disconnect()
    .then(() => {
      console.log('Scheduler disconnected from MongoDB');
      process.exit(0);
    })
    .catch(err => {
      console.error('Error during shutdown:', err);
      process.exit(1);
    });
}); 