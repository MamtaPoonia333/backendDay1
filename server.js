const express = require("express");
const app = express();
app.use(express.json());
const  notes = [
    {
        "title" : " t1",
        "description" : "d1"
     },
     {
        "title" : " t2",
        "description" : "d2"
    }
]

app.post("/notes" , (req , res)=>{
    const { title, description } = req.body;
    notes.push({ title, description });
    res.send("note created successfully");
})

app.listen(3000 , ()=>{
    console.log("server is running on port 3000");
})