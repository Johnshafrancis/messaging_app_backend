const express = require("express")

const router = express.Router()

const messageRepo = require("../repositories/messages.repo")

const convoRepo = require("../repositories/conversation.repo")

const authMiddleware = require("../middleware/auth.middleware")

router.post("/messages",authMiddleware,(req,res)=>{

    const sender = req.user.username;
    const {conversationId,text} =req.body;

    if(!conversationId){
        return res.json({message:"conversation id required"});
    }
    if(!text){
        return res.json({message:"text required"});
    }
    if(typeof text !== "string"){
        return res.json({message:"please type a message"})
    }

    const conversations = convoRepo.getallConversations()

    const convo = conversations.find(c=> c.id ==conversationId)

    if(!convo){
        return res.json({message:"conversation not found"})
    }

    if (!convo.participants.includes(sender)) {
         error("you are not part of this conversation")
}

const newMessage ={
    id: "m"+ Date.now(),
    conversationId,
    sender,
    text,
    createdAT :new Date().toISOString()

}

const messages = messageRepo.getallMessages();
messages.push(newMessage)
messageRepo.saveAllMessages(messages)
return res.status(200).json({
    message:"message sent",
    data :newMessage
})
    
})
router.post("/dierctmessage",authMiddleware,(req,res)=>{
    const sender =req.user.username;
    const target = req.body.targetUser;
    const text =req.body.text;

    if(!target){
        return res.status(400).json({message:"target user is missing"})
    }

    if(!text){
        return res.status(400).json({message:"text is missing"})
    }

    //if(typeof target,text !== "string"){
       // return res.status(400).json({message:"string values needed"})
    //}

    const conversations = convoRepo.getallConversations()

    const convo = conversations.find(c=>
        c.participants.includes(sender)&&
        c.participants.includes(target)
    )

    let conversationId;

    if(convo){
        conversationId =convo.id;
    }else{

        const newConvo ={
            id:"c"+Date.now(),
            participants:[sender,target],
            createdAT: new Date().toISOString()
        }
    
        conversations.push(newConvo)
        convoRepo.saveAllConversations(conversations)
        conversationId= newConvo.id
    }
    const newMessage={
        id: "m"+Date.now(),
        sender,
        text,
        createdAT: new Date().toISOString()

    }

        const message = messageRepo.getallMessages();
        message.push(newMessage);
        messageRepo.saveAllMessages(message)
        return res.status(200).json({message:"message sent",
            data:text
    })
    

})
module.exports = router
