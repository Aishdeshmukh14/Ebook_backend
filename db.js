const mongoose=require("mongoose")
const mongoURI="mongodb://localhost:27017/ebook"
const connectToMongo=async()=>{
    try{
        mongoose.set("strictQuery",false)
        mongoose.connect(mongoURI)
        console.log("connected to mongo succesful");
    }
    catch(err){
        console.log(err);
  process.exit()      
    }
}
module.exports=connectToMongo