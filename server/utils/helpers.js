import jwt from 'jsonwebtoken'

export function generateToken(id){
   return jwt.sign({id},process.env.SECRET_KEY)

}

export function syncHandeler(fn){
   return (req,res,next)=>{
      return Promise.resolve(fn(req,res,next)).catch(next)
   }
}