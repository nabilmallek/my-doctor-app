import express from 'express'
import 'dotenv/config'
import morgan from 'morgan'
import cors from 'cors'
import bodyParser from 'body-parser'
import { initDB } from './utils/db.js'
import authRouter from './router/auth.router.js'
import profileRouter from './router/profile.router.js'
import { createAdmin } from './utils/admin.js'

initDB().then(()=>{
    createAdmin()
})

const app = express()

app.use(morgan('dev'))
app.use(cors())
app.use(bodyParser.urlencoded({extended : false}))
app.use(bodyParser.json())


app.use('/api/auth',authRouter)
app.use('/api/profile',profileRouter)


app.get('/',(req,res)=>{
 
    res.json({message:'Hello my doctor app'})
})

app.use((req,res)=>{
res.status(404).json({message:'not Found'})
})

app.use((err,req,res,next)=>{
    
    res.status( err.status || 500 ).json({message:'some thing went wrong',error:err.message})
})


const port = process.env.PORT || 4000

app.listen(port,()=>{
    console.log(`server is runnig on port ${port}`)
})