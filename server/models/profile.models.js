import sequelize from "../utils/db.js";
import { DataTypes } from "sequelize";

const Profile = sequelize.define('Profiles',{
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    
    phone:{
        type:DataTypes.STRING,
        allowNull:false
    },
    address:{
        type:DataTypes.STRING,
        allowNull:false
    },
    specialization:{
        type:DataTypes.STRING,
        allowNull:false
    },
    workingHours:{
        type:DataTypes.STRING,
        allowNull:false
    },
   
})







export {Profile}