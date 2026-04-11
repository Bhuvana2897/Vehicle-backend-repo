
require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');
const { MONGODB_URI, PORT } = require('./utils/config');
const app = require('./app');

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

mongoose
    .connect(MONGODB_URI)
    .then(() =>{
        console.log('Connected to MongoDB database...');
        
       
        app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);
})
    })
    .catch((error) => {
        console.log('Error connecting to MongoDB database...',error.message)
    })

   