const express=require('express')
const router=express.Router();
router.get('/',(req,res)=>{
    course={
        name:"Html,css,js",
        title:"frontend"
        
  

    }
    res.json(course);
})
module.exports=router;