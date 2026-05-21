const express = require('express')
const cors = require('cors');
require('dotenv').config();

const produtosRoutes = require('./routes/produtos.routes');

const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/produtos', produtosRoutes);

app.use(errorMiddleware);

module.exports = app;

