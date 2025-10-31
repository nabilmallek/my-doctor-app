import { User } from "../models/auth.models.js";
import bcrypt from 'bcrypt'
import { generateToken } from "../utils/helpers.js";

export async function registerUser(req,res){
    const user = await User.findOne({where:{email:req.body.email}})

    if(user){
        res.status(400).json({message:' user already exists'})
        return
    }

    const hashedPassword = await bcrypt.hash(req.body.password,10)

    const newUser = await User.create({
        name : req.body.name,
        email:req.body.email,
        password:hashedPassword,
        
       
    })

    

   const token = generateToken(newUser.id)

    res.status(201).json({
      message:'register successed',
      token,
        newUser:{
            id:newUser.id,
            name:newUser.name
        }
    })
}

export async function loginUser(req,res){
    const user = await User.findOne({where:{email:req.body.email}})
    if(!user){
        res.status(400).json({message:'email or password not found'})
    }

   const isPasswordValid = await bcrypt.compare(req.body.password,user.password)

   if(!isPasswordValid){
       res.status(400).json({message:'email or password not found'})
   }

   const token = generateToken(user.id)

   res.status(200).json({
    message:'login successed',
    token
   })
}

export async function getCurrentUser(req,res){
    const user = await User.findByPk(req.user.id)
    if(!user){
        res.status(404).json({message:'user not found'})
    }

    res.status(200).json({
        id:user.id,
        name:user.name,
        email:user.email
    })
}