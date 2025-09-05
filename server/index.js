const express = require('express');
const session = require('express-session')
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require('dotenv')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express()



app.use(
    session({
        secret :"secret",
        resave: false,
        saveUninitialized: false,
        cookie:{
            sameSite: 'lax',
            secure:false,
            maxAge: 24 * 60 * 1000
        }
    })
)

const corsOptions = {
  
  origin: "http://localhost:5173",
 
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  allowedHeaders: "Content-Type,Authorization",
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
  .then(()=>console.log('MongoDB Connected'))//if the connection is successful
  .catch(err => console.log(err)); //  if conn fails


const Users = require('./models/User') 
const authRoutes = require("./routes/Auth")
const Upload = require("./routes/Upload")

app.use("/api/auth", authRoutes);
app.use("/api/Upload", Upload)


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
