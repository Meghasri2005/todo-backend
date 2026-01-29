const express=require("express");
const cors = require("cors"); 
const app=express();

//load config from env file
require("dotenv").config()
const PORT=process.env.PORT||4000;

//middleware to pass json request body
app.use(cors()); 
app.use(express.json());

//import routes for api

const todoRoutes=require("./routes/todos")

//Amount the todo ASPI routes
app.use("/api/v1",todoRoutes)

//start server

app.listen(PORT,()=>{
    console.log(`server started successfully at Port ${PORT}`)
})

//connecting the db

const dbConnect=require("./config/database");
dbConnect();

//default Route

app.get("/",(req,res)=>{
    res.send(`<h1>this is HomePage</h1>`);
})