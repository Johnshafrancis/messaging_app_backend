const express = require("express")

const router = express.Router()

const userRepository = require("../repositories/users.repo")

const authMiddleware =require("../middleware/auth.middleware")

const convrepo =require("../repositories/conversation.repo")

router.post("/conversations",authMiddleware,(req,res)=>{
    const sender = req.user.username;
    const{ targetUser} = req.body

    const users = userRepository.getAllUsers()

    const targetExist = users.find(user=> {user.username === targetUser
        return user.username === targetUser
    })

console.log("RAW req.body:", req.body);
console.log("targetUser value:", req.body.targetUser);
console.log("targetUser type:", typeof req.body.targetUser);


   

    console.log(
        users.map(u => `[${u.username}] vs [${targetUser}]`)
);


    if(!targetExist){
       return res.status(400).json({message:"target user doesnt exist"})
    }
    
   
    if(!targetUser){
       return res.status(400).json({
            message:"target user not found"
        })
    }
    if(typeof targetUser !== "string"){
         res.status(400).json({message:"targetuser must be a string"})

    };
    if(sender === targetUser){
        return res.status(400).json({message:"cannot send message to yourself"})
    }
     res.status(200).json({message:"conversation end point has reached"})
});

router.post("/chat",authMiddleware,(req,res)=>{
    const conversations = convrepo.getallConversations();

    const sender = req.user.username;

     const targetUsername  = req.body.targetUser

    const existingconvo = conversations.find(convo=>
        convo.participants.includes(sender)&&
        convo.participants.includes(targetUsername)
    );

    if (existingconvo){
        return res.status(200).json({
            conversationId: existingconvo.id,
            participants : existingconvo.participants,
            existing :true
        })
    }
    if(!existingconvo){
        const newconvo  ={
            id: "c"+Date.now(),
            participants: [sender,targetUsername],
            createdAt : new Date().toISOString()
        }
         conversations.push(newconvo);
         convrepo.saveAllConversations(conversations)
         return res.status(200).json({
            conversationId: newconvo.id,
            participants: newconvo.participants,
            existing:false
         })
    }
   
})



module.exports = router