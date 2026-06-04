const jwt = require("jsonwebtoken");

const JWT_SECRET = "supersecretkey";
const JWT_EXPIRY ="1h"

function generateToken(payload){
    console.log("JWT SIGN CALLED WITH PAYLOAD:", payload);

    return jwt.sign(payload,JWT_SECRET,{expiresIn: JWT_EXPIRY})
}

function verifyToken(token){
    return jwt.verify(token,JWT_SECRET);
}

module.exports ={
    generateToken,
    verifyToken
};