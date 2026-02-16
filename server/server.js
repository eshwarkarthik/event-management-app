// server.js
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config() // for environment variables

const app = express()

// Middleware
app.use(cors())
app.use(express.json()) // parse JSON bodies

// Import Routes
const eventRoutes = require('./routes/eventRoutes')

// Use Routes
app.use('/api/events', eventRoutes)

// Connect to MongoDB
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/eventdb'

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ MongoDB connected')
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err)
  })

// Default route
app.get('/', (req, res) => {
  res.send('Event Management API is running...')
})