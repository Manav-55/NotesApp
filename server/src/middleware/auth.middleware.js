const jwt = require("jsonwebtoken");


async function authUser(req , res ,next){

    const token = req.cookies.token;
    

    try{

        const decoded = jwt.verify(token , process.env.JWT_SECRET);

        req.user = decoded;

        if(!decoded){
            return res.status(403).json({message:"You dont have access"})
        }
        next()
    }
    catch(err){
        console.log(err);
        return res.status(401).json({message:"Unauthorized"})
    }
}


module.exports = {authUser}