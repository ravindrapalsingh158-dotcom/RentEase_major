import dotenv from 'dotenv'
import CONNECT_DB from './db/index.js';
import {app} from '../src/app.js';

dotenv.config()

// console.log(process.env);


CONNECT_DB()
.then(()=>{
    app.listen(process.env.PORT || 8000, ()=>{
        console.log(`SERVER IS RUNNING AT PORT: ${process.env.PORT}`);
    })
})
.catch((error)=>{
    console.log('MONGO DB CONNECTION FAILED!', error);
})

