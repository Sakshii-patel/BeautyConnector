const mongoose  = require('mongoose');

const mongoURL = 'mongodb://localhost:27017/BeautyConnector';


mongoose.connect(mongoURL,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
   
})

// use db variable to handle all collections

const db = mongoose.connection;

// event listeners

db.on('connected', () => {
   console.log('Mongoose connection open to ' + mongoURL);
});
  
db.on('error', (err) => {
    console.error('Mongoose connection error: ' + err);
});
  
db.on('disconnected', () => {
    console.log('Mongoose connection disconnected');
});

// export the db object

module.exports = db;