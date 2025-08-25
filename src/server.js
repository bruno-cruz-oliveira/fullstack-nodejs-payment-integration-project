require('dotenv').config();
const express = require('express');
const cors = require('cors');
const expressLayouts = require('express-ejs-layouts');
const { productRouter } = require('./routes/productRoutes');
const connectDB = require('./config/db');
const { paymentRouter } = require('./routes/paymentRoutes');
const path = require('path');

const app = express();

//Connect to database
connectDB();

//View engine setup
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/main');

//Enable cors
app.use(cors());

//Body parser
app.use(express.urlencoded({ extended: true }));

//Routes
app.use('/products', productRouter);
app.use('/', paymentRouter);

//Home route
app.get('/', (req, res) => {
  res.render('index.ejs');
});

//Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, console.log(`Server is running on port ${PORT}`));
