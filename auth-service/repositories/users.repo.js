const fs = require("fs");
const path =require("path");
const usersfilepath = path.join(__dirname,"..","users.json");

function getAllUsers(){
    const data = fs.readFileSync(usersfilepath, "utf-8");
    return JSON.parse(data);
}

function saveAllUsers(users){
    fs.writeFileSync(
        usersfilepath,
        JSON.stringify(users,null,2)
    );
}

function findUserByUsername(username){
    const users =getAllUsers();
    return users.find(u => u.username === username);
}

module.exports ={
    getAllUsers,
    saveAllUsers,
    findUserByUsername
};