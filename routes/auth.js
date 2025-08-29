const express = require("express");
const User = require("../modules/User");
const { body, validationResult } = require("express-validator");
const router = express.Router();
const bcrypt=require("bcryptjs");
const jwt=require ("jsonwebtoken");
const jwt_keys="aish@11"



// router.get("/",(req,res)=>{
//    obj={
//     name:"aish",
//     age:19
//    }
//    res.json(obj)
// });



router.post("/createUser", [
   body("name", "enter name").isLength({ min: 3 }),
   body("email", "enter email").isEmail(),
   body("password", "enter password").isLength({ min: 7 })

], async(req, res) => {
   const error=validationResult(req);
   if(!error.isEmpty()){
      return res.status(400).json({errors:error.array()})
   }

   let user=await User.findOne({email:req.body.email})

   if(user){
      return res.status(400).json({error:"error"})
   }
const salt=await bcrypt.genSalt(10);
const secpass=await bcrypt.hash(req.body.password,salt)
   User=User.create({
      name:req.body.name,
      email:req.body.email,
      password:secpass

   })

const data={
   user:{
      userid:user.id
   }
}
   const authtoken=just.sign(data,jwt_keys)
   res.json({user})
  

});


//

router.post("/login", [
   body("email", "enter email").isEmail(),
   body("password", "enter password").isLength({ min: 7 })

], async(req, res) => {
   const error=validationResult(req);
   if(!error.isEmpty()){
      return res.status(400).json({errors:error.array()})
   }
// 
const {email,password}=req.body;
try{
   let user=await User.findOne({email:req.body.email})

   if(!user){
      return res.status(400).json({error:"error"})
   }
const pass = await bcrypt.compare(password, user.password);
   if(!pass)
   {
      return res.status(404).json({error:'sorry user does not exist'})
   }
}

catch(err)
{
   console.log(err.message);
   res.status
   
}
const data={
   user:{
      id:User.id
   }
}

   const authtoken=jwt.sign(data,jwt_keys)
   res.json({authtoken})
  

});


module.exports = router;
