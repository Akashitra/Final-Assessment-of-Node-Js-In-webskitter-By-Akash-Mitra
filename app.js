const express = require("express");
const path = require("path");
const fs = require("fs")
/*Flash MEssage*/
const session = require('express-session');
const flash = require('connect-flash'); 
/*Flash MEssage*/ 
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.set("view engine","ejs")
app.set("views","views");




/*Database connection*/
 require("dotenv").config();
 const mongooseConnection =require("./App/Config/db");
 mongooseConnection();
/*Database connection*/ 


app.use(session({
  secret: 'your_secret_key', 
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 60000 } // 1 minute for example
}));

app.use(flash());

// Make flash messages accessible in EJS
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  next();
});

/*Admin Customer Routing*/
const AdminRouter = require("./App/Router/AdminRouter");
app.use('/admin',AdminRouter);

const CustomerRouter = require("./App/Router/CustomerRouter");
app.use('/customer',CustomerRouter);

/*Admin Customer Routing*/ 
const port = 4000;
app.listen(port,()=>{
    console.log(`Server is running at port ${port}`);
    
})