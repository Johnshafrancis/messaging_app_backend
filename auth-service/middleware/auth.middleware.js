const jwtUtile = require("../utils/jwt.util")


function authMiddleware(req ,res ,next){
    const authheader = req.headers.authorization;

    if(!authheader){
        return res.status(400).json({
            message:"token required"
        })
    }

    const token =authheader.split(" ")[1];

    if(!token){
        return res.status(400).json({message:"invalid token format"});
    }

    try{
        const decoded =jwtUtile.verifyToken(token)
        req.user =decoded;
        next();
    }catch(err){
        return res.status(400).json({message:"invalid token"})
    }
}

module.exports = authMiddleware;
