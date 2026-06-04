const express = require("express")
const router = express.Router()

const authMiddleware =require("../middleware/auth.middleware")

const adminMidileware =require("../middleware/admin.middileware")

const userRepository = require("../repositories/users.repo")

router.get("/admin/health",authMiddleware,adminMidileware,(req,res)=>{
    console.log("admin end point hit")
    res.json({
        message:"admin route reached",
        admin :req.res.username
    })
    
})
router.get("/admin/user/count",authMiddleware,adminMidileware,(req,res)=>{
    const usercount = userRepository.getAllUsers();
    res.status(200).json({
        totalusers: usercount.length
    })
    console.log("usercount end point hit")
});
router.get("/admin/users/recent",authMiddleware,adminMidileware,(req,res)=>{
const days = parseInt(req.query.days)||7;

const users = userRepository.getAllUsers();

const cutofdate = new Date();
cutofdate.setDate(cutofdate.getDate()- days);

const recentusers = users.filter( users=>{
    return new Date(users.createdAT) >= cutofdate;
    
})
res.status(200).json({
    days,
    count :recentusers.length
});
});
router.get("/admin/allusers",authMiddleware,adminMidileware,(req,res)=>{
     const users = userRepository.getAllUsers();

     const safeuser = users.map(u=>({
        username: u.username,
        email : u.email,
        role: u.role,
        cretatedAt : u.createdAT
     }))

     res.status(200).json({
        safeuser
     })
})
module.exports = router;