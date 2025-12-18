require('dotenv').config()
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const {AuthRouter} = require('./routes/AuthRouter')
const cp = require('cookie-parser')
const cors = require("cors")

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}))




app.use(cp())
app.use(express.json())
app.use('/api',AuthRouter)




mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Database connected successfully!')
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running at port ${process.env.PORT}`)
    })
})
.catch(()=>{
    console.log('Database connection failed!')
})

