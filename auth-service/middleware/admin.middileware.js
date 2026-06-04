const userrole =require("../repositories/users.repo")

function adminMidileware(req,res,next){
    if (!req.user){
        return res.status(401).json({message:"unauthorized acces"});

    }
    if(req.user.role !=="admin" ){
        return res.status(403).json({message:"admin access only"})
    }
    next();

    
}
module.exports = adminMidileware;


    

    


