const fs = require("fs");

const path = require("path");
const { json } = require("stream/consumers");

const messagesFilePath = path.join(__dirname,"..","data","messages.json");

function getallMessages(){
    const filedata = fs.readFileSync(messagesFilePath,"utf-8");
    return JSON.parse(filedata);
}

function saveAllMessages(messages){
    fs.writeFileSync(messagesFilePath,JSON.stringify(messages,null,2))

}

module.exports ={
    getallMessages,
    saveAllMessages
}
