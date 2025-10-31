import {body} from 'express-validator'


export function profileValidator(){
    return [
        body('name').notEmpty().withMessage('name is required'),
        body('phone').notEmpty().withMessage('phone is required'),
        body('address').notEmpty().withMessage('address is required'),
        body('specialization').notEmpty().withMessage('specialization is required'),
        body('workingHours').notEmpty().withMessage('workingHours is required')
    ]

    
}