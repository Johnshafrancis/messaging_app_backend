const authservice = require("../handlers/auth.service");

const express = require("express")

const router = express.Router();

router.use(express.json())

const middleware = require("../middleware/auth.middleware");
const authMiddleware = require("../middleware/auth.middleware");

const adminMidileware =require("../middleware/admin.middileware")

router.post("/register",async(req ,res) =>{
    console.log("register end point hit")
    try{
        const result = await authservice.RegisterUser(req.body);
         console.log("Service succes")
        res.status(200).json(result);
    }catch(err){
         console.log("SERVICE ERROR",err.message)
        res.status(400).json({message:"internal server error"})
    }
    console.log("register end point hit")

})

router.post("/login", async(req,res)=>{
try{
    const result = await authservice.loginUser(req.body)
    res.status(200).json(result)
}catch(err){
    res.status(400).json({message:err.message})
}
console.log("login endpoint hit")
})

router.get("/getprofile",middleware,(req,res) =>{
    console.log("Auth header",req.header.authorization);
    res.json({
        message:"protected route accesed",
        user :req.user

    });
});



module.exports = router;