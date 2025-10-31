import {User} from '../models/auth.models.js'

export async function authenticateAdmin(req,res,next){
    if(!req.user){
        res.status(401).json({message:'unauthorized'})
    }

    const user = await User.findByPk(req.user.id)

    if(!user.isAdmin){
        res.status(403).json({message :'Forbidden'})
    }

    next()
}