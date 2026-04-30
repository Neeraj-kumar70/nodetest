const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    rollNumber: String,
    branch: String,
    marks: Number,
    createdAt: Date
})


const student = mongoose.model('Student', studentSchema); 

module.exports = student;