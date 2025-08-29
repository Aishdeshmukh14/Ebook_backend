const connectToMongo=require("./db")
const express=require("express")

connectToMongo()
const app=express()
const port=3000
// app.get("/",(req,res)=>{
//     res.send("hello world")
// })

app.use(express.json())
app.use("/api/auth",require("./routes/auth"))
app.use("/api/Notes",require("./routes/Notes"))

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
    
})