const userRepo = require("../repositories/users.repo")
const hashpass = require("../utils/password.utile")

const jwt = require("../utils/jwt.util")

async function RegisterUser(data){
    console.log("SERVICE DATA",data);
  
   const {username ,password,phone,email,role} = data;
     console.log("USERNAME:",username);
    
        if(!username|| !email ||!password ||!phone||!role){
          throw new Error({message:"all fields are required"});
        }
        if(password.length < 6){
           throw new Error({message:"password should be atleast 6 char"});
        }
        const existinguser = userRepo.findUserByUsername(username);
    
        if(existinguser){
           throw new Error({message:"username taken"})
        }

        const hashedPassword = await hashpass.hashedPassword(password)

        const newUser ={
            username,
            hashedPassword,
            phone,
            email,
            role,
            createdAT : new Date().toISOString()
        };

        const users =userRepo.getAllUsers();
        users.push(newUser);
        userRepo.saveAllUsers(users);

        return{message: "registration succesfull"};

}

async function loginUser(data) {
    const{username,password} =data;

    if(!username||!password){
        throw new Error("all fields required");
    }
    
    const user =userRepo.findUserByUsername(username);

    console.log("LOGIN USER FOUND",user);

    if(!user){
        throw new Error("invalid credentials")
    }

    const passwordcompare = await hashpass.comparePassword(password,user.hashedPassword)
    console.log("LOGIN PASSWORD:",password)
    console.log("STORED HASH",user.hashedPassword)
    console.log("PASSWORD MATCH",passwordcompare);
    if(!passwordcompare){
       throw new Error("invalid credentials")
       
    }
    console.log("REACHED TOKEN GENERATION");


     const token =jwt.generateToken({
            username: user.username,
            role: user.role
        
        });
        console.log("STEP 5: token generated",token);
        console.log("JWT UTIL VALUE:", jwt);


        return{
            message:"login succefull",
            token
        };
    
}
module.exports = {
    RegisterUser,
    loginUser
};