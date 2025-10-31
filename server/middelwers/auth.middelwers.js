
import jwt from 'jsonwebtoken'

export function authenticateUser(req,res,next){
    const token = req.headers.authorization

     if(!token){
        res.status(401).json({message:'unauthorized'})
     }
   
     jwt.verify(token,process.env.SECRET_KEY,(err,user)=>{
        if(err){
            res.status(403).json({message:'Forbidden'})
        }

        req.user = user

        next()
     })
}