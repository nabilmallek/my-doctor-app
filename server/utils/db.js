import { Sequelize} from "sequelize";


const sequelize = new Sequelize(process.env.DB_FILE_NAME,process.env.DB_USERNAME,process.env.DB_PASSWORD, {
  host: 'localhost',
  dialect: 'postgres'
})





export async function initDB(){
   try {
      await sequelize.sync()
    console.log('database connected successfully')
   } catch (err) {
    
    console.log('database connected failed')
    }
}


export default sequelize