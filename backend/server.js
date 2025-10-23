const express = require('express')
const mongoose = require('mongoose');
const helmet = require('helmet')
const morgan = require('morgan')
const cors = require('cors')
const bodyParser = require('body-parser')
require('dotenv').config();



const app = express();

//helmet is a security middleware for expresss
app.use(helmet());

//morgan is a HTTP request middleware
app.use(morgan('dev'));
app.use(cors({
    origin: (process.env.ALLOEED_ORIGINS || '').split(',').map(s=>s.trim()).filter(Boolean) || '*',
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));


app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', time: new Date().toISOString() });
});


const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));



