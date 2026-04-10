const mongoose = require('mongoose');
const dns = require('dns');
const { MONGODB_URI } = require('./utils/config');

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

mongoose
    .connect(MONGODB_URI)
    .then(() =>{
        console.log('Connected to MongoDB database...');
    })
    .catch((error) => {
        console.log('Error connecting to MongoDB database...',error.message);
    })