require ("dotenv").config();
const express = require ("express");
const app = express ();
app.use (express.json ());
const mongoose = require ("mongoose");
async function dbconection () {
    try {
        await mongoose.connect ("mongobd://127.0.0.1:27017");
        console.log ("connect");
    }catch (error) {
            console.log(error);
        
    }
}
const port = process.env.port || 5000;
app.listen (port, ()=> {
    console.log ("server running");
});