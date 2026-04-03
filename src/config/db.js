import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();


const sequelize = new Sequelize(
    
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
{
 host:process.env.DB_HOST,
 dialect:"mysql"
}


)

export const connectToDatabase = async()=>{
    try{  
        await sequelize.authenticate();
        console.log("database connected")
        return {success:true,message:"connected"}

    }
    catch(error){
        console.error('Unable to connect to DB',error)
        return{success:false,message:"failed to connecte"}
    }

}
export default sequelize
