const express = require("express")
const bodyParser=require("body-parser")
const dataBase=require("./db/db.js")

const app=express()
dataBase();
app.use(bodyParser.json())


const userRoutes=require("./routes/userRoutes.js")
app.use("/api",userRoutes)

const port=8081


// app.get("/hai",(req,res)=>{
//     res.send("Hello World")
// })

app.post("/login",(req,res)=>{
    let name=req.body.username
    let password=req.body.userpassword

    res.send(`Username is ${name} and Password is ${password}`)
})


app.listen(port,function(){
    console.log(`Port Working Successfully at ${port}`);
    
})
