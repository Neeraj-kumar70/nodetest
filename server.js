// Lec-24
const express = require('express');
const path = require('path');
const app = express();
const connectdb = require('./db/db');
const bookroutes = require('./routes/students');

connectdb();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));


app.use('/api/students', bookroutes);


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000,()=>{
    console.log('server is running at http://localhost:3000');
})