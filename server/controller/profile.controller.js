import { Profile } from "../models/profile.models.js"
import { Sequelize} from "sequelize"


export async function createDoctorProfile(req,res){
    const profile = await Profile.findOne({where:{name:req.body.name}})

    if(profile){
        res.status(400).json({message:'Profile already exists'})
    }

    const newProfile = await Profile.create({
        name: req.body.name,
        phone:req.body.phone,
        address:req.body.address,
        specialization:req.body.specialization,
        workingHours:req.body.workingHours

    })

    res.status(201).json({
        message:'creation new profile successed',
        profile:{
            name:newProfile.name,
            specialization: newProfile.specialization
        }
    })
}

export async function updateDoctorProfile(req,res){
    const profile = await Profile.findByPk(req.params.id)
    if(!profile){
        res.status(400).json({message:'profile not found'})
      }
      profile.name = req.body.name
      profile.phone = req.body.phone
      profile.address = req.body.address
      profile.specialization = req.body.specialization
      profile.workingHours = req.body.workingHours

      await profile.save()

      res.status(201).json({message:'profile updated'})
}

export async function deleteDoctorProfile(req,res){
   const profile =  await Profile.findByPk(req.params.id)

   await profile.destroy()

    res.status(200).json({message:'profile deleted'})
}

export async function getDoctorProfileById(req,res){
      const profile = await Profile.findByPk(req.params.id)
       
      if(!profile){
        res.status(400).json({message:'profile not found'})
      }
      
res.status(200).json({profile})
}

export async function getAllDoctors(req,res){

    const doctors = await Profile.findAll()

    res.status(200).json({doctors})
}

const Op = Sequelize.Op

export async function getDoctorByName(req,res){
    let {q} = req.query
    const searchQeury = q ? {name:{[Op.like]: `% ${q.replace(' ','')}%`}}:{}

    const doctor = await Profile.findOne(...searchQeury)

    res.status(200).json(doctor)
}
