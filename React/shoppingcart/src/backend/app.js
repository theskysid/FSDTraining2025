const express = require('express');
const cors=require('cors');
const fs = require('fs');
const PORT = 3000;

const app = express(); //create the http server

app.get("/", (req, res) => {
    res.send("<h2>Welcome to the Express Server</h2>");
});

app.get("/msg", () => {
    res.json({msg: "Hi inside the /msg endpoint"});
})

app.post("/register", ()=>{
    res.json({msg: "Hi inside the /register endpoint"});
})

app.post("/login", ()=>{
    res.json({msg: "Hi inside the /login endpoint"});
})


app.listen(PORT, () => {
console.log("Server is running on port"+ PORT);
})