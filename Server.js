const express = require("express");
const dotenv = require("dotenv");
const { default: Connection } = require("./Config/DB");

dotenv.config();
const app = express ();
const port = process.env.PORT || 5000;
app.use (express.json());

Connection();

// start server
app.listen(port, ()=>{
    console.log(`Server is running on PORT ${port}`);
    
})