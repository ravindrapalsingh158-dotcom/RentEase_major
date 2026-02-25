import mongoose from 'mongoose'
import {DB_NAME} from '../constants.js'

const CONNECT_DB = async () => {
    try{
        const connectionInstance = await mongoose.connect(`mongodb+srv://ravindrapalsingh158_db_user:diJf1ShOeFhYqBFw@cluster0.ucegefn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/${DB_NAME}`);
        console.log(`\nMONGO DB CONNECTED!! HOST: ${connectionInstance.connection.host}`)
    } catch(error){
        console.log(`MONGODB CONNECTION ERROR`, error);
        process.exit(1);
    }
}

export default CONNECT_DB;