import express from "express";
import  sequelize  from "./src/config/db.js";
import "dotenv/config";


const app = express();
const PORT = process.env.PORT ||5000;


sequelize.authenticate()
.then(() => sequelize.sync())
.then(
    () => {
        app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
       console.log('Database connected successfuly'); 
    });

    })
    .catch(
        (err) => {
            console.error("unable to connect to the database:", err);
            process.exit(1)
        },
        
    )


    
