const express = require('express')
const connectDB = require('./config/db')
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const cors = require('cors');

const app= express()

connectDB()

//Init Middleware
app.use(express.json({extended: false}))
app.use(cors());

//Define Routes

app.use('/api/user', require('./routes/userRoutes'))
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))
app.use('/api/admin', require('./routes/adminRoutes'))
app.use('/api/categories', require('./routes/categoryRoutes'))
app.use('/api/payment', require('./routes/paymentRoutes'))

//Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000

app.listen(PORT, console.log(`Server started on port ${PORT}`))