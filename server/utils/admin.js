import { User } from "../models/auth.models.js"
import bcrypt from 'bcrypt'


export async function createAdmin(req,res){
    const admin = await User.findOne({where:{email:'admin@admin.com'}})

      if(!admin){
        const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASS,10)

        await User.create({
        name:'admin',
        email:'admin@admin.com',
        password:hashedPassword,
        isAdmin:true

      })

      }

      
     
}