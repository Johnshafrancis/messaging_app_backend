const bcrypt =require("bcrypt")

async function hashedPassword(password) {
    const saltRounds =10 ;
    return await bcrypt.hash(password,saltRounds);
    
}

async function comparePassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword,hashedPassword);
}
module.exports ={
    hashedPassword,
    comparePassword
};