import {body} from 'express-validator'

export function registerValidator(){
    return [
        body('name').notEmpty().withMessage('mame is required'),
        body('email').notEmpty().withMessage('email is required'),
        body('email').isEmail().withMessage('invalid email'),
        body('password').notEmpty().withMessage('password required'),
        body('password').isLength({min:5}).withMessage('invalid password')
    ]
}

export function loginValidator(){
    return [
        body('email').notEmpty().withMessage('email is required'),
        body('email').isEmail().withMessage('invalid email'),
        body('password').notEmpty().withMessage('password required'),
        body('password').isLength({min:5}).withMessage('invalid password')
    ]
}