import express from 'express'
import * as profileController from '../controller/profile.controller.js'
import { profileValidator } from '../validator/profile.validator.js'
import { validatorRequist } from '../middelwers/validator.middelwers.js'
import { authenticateUser} from '../middelwers/auth.middelwers.js'
import { authenticateAdmin } from '../middelwers/admin.middelwers.js'
import { syncHandeler } from '../utils/helpers.js'

const router = express.Router()



router.post('/',profileValidator(),validatorRequist,authenticateUser,
authenticateAdmin,syncHandeler(profileController.createDoctorProfile))

router.put('/:id',authenticateUser,authenticateAdmin,syncHandeler(profileController.updateDoctorProfile))

router.delete('/:id',authenticateUser,authenticateAdmin,syncHandeler(profileController.deleteDoctorProfile))

router.get('/:id',authenticateUser,syncHandeler(profileController.getDoctorProfileById))

router.get('/',authenticateUser,syncHandeler(profileController.getAllDoctors))

router.get('/doctor',authenticateUser,syncHandeler(profileController.getDoctorByName))





export default router