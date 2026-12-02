const jwt=require('jsonwebtoken')

const adminMiddleware=(req,res,next)=>{
    console.log("Inside adminMiddleware");
    const token=req.headers['authorization'].split(" ")[1]
    if(token){
        try{
            const jwtResponse=jwt.verify(token,process.env.SECRET_KEY)
            if(jwtResponse.role=="admin"){
                req.payload=jwtResponse.userMail
                req.role=jwtResponse.role      
                next()
            }else{
                res.status(404).json("Authorization Invalid Permission Denied")
            }
        }catch(err){
            console.log(err);
            res.status(401).json("User Authorization Failed...Invalid Token")
        }
    }else{
        res.status(404).json("Authorization Failed ,Token not Found ")
    }
}

module.exports=adminMiddleware