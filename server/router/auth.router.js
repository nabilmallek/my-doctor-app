import express from 'express'
import * as authContrller from '../controller/auth.controller.js'
import { validatorRequist } from '../middelwers/validator.middelwers.js'
import { registerValidator,loginValidator } from '../validator/auth.validator.js'
import { syncHandeler } from '../utils/helpers.js'
import { authenticateUser } from '../middelwers/auth.middelwers.js'

const router = express.Router()



router.post('/register',registerValidator(),validatorRequist,syncHandeler(authContrller.registerUser))

router.post('/login',loginValidator(),validatorRequist,syncHandeler(authContrller.loginUser))

router.get('/me',authenticateUser,syncHandeler(authContrller.getCurrentUser))









export default router