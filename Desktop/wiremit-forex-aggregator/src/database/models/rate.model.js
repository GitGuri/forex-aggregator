const mongoose = require('mongoose');

const rateSchema = new mongoose.Schema({
    currencyPair : {type: String, required: true},
    averageRate: {type:Number , required: true},
    markedUpRate: {type:Number ,  required: true},
    timestamp : {type: Date, default: Date.now}, 
});

module.exports = mongoose.model('Rate', rateSchema);

