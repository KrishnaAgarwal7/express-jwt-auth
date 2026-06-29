const express = require('express');
const mongoose = require('mongoose');
const authRoute = require('./routes/authRoute');
const cookieParser = require('cookie-parser');
const {requireAuth, currentUser} = require('./middleware/authMiddleware')
require('dotenv').config();

const app = express();

app.use(cookieParser());
app.use(express.json());
// middleware
app.use(express.static('public'));

// view engine
app.set('view engine', 'ejs');

// database connection
mongoose.connect(process.env.MONGO_URI)
.then((result)=> app.listen(5000, console.log("Listening to port 5000")))
.catch((err)=>{
  console.log(err)
}) 

// routes
app.use(currentUser)
app.get('/', (req, res) => res.render('home'));
app.get('/smoothies', requireAuth, (req, res) => res.render('smoothies'));
// app.get('/set-cookies' , (req,res)=>{
//   res.cookie('newUser' , false , {httpOnly:true,secure:true})
//   res.send("Yummy!")
// })
// app.get('/read-cookies' , (req,res)=>{
//   const cookie = req.cookies;
//   res.json(cookie);
// })
app.use(authRoute);