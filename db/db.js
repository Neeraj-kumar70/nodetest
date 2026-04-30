const mongoose = require('mongoose');

async function connectdb(){
    try{
        await mongoose.connect('mongodb://localhost:27017');
        console.log('db connected');
    } catch (err){
        console.log(err);
    }
}


module.exports = connectdb;