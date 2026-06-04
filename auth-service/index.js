const fs = require("fs");

const bcrypt =require("bcrypt");

const express = require("express");

const app = express();

app.use(express.json());

const userrepo = require("./repositories/users.repo");

const passwordutile = require("./utils/password.utile");

const authroutes = require("../auth-service/routes/auth.routes");

const adminroutes =require("./routes/admin.routes")

const conversationroutes = require("./routes/conversation.routes")

const messagesroutes = require("../auth-service/routes/messages.routes")

app.use("/auth",conversationroutes);

app.use("/auth",authroutes);
app.use("/auth",adminroutes);
app.use("/auth",messagesroutes);

app.listen(500, () =>{
    console.log("Auth service running on port http://localhost:500")
});