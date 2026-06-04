const fs = require("fs");
const path = require("path");

conversationsFilePath=path.join(__dirname,"..","data","conversations.json")
console.log("USING FILE:", conversationsFilePath);


function getallConversations(){
    const filedata = fs.readFileSync(conversationsFilePath,"utf-8");
    return JSON.parse(filedata)
}

function saveAllConversations(conversations){
    fs.writeFileSync(
        conversationsFilePath,
        JSON.stringify(conversations,null ,2)
    )
}

module.exports ={
    getallConversations,
    saveAllConversations
}