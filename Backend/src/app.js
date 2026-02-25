import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import path from 'path';

const app = express();

// app.use(cors({
//   origin: [
//     'https://rentease-alpha.vercel.app',
//     'http://localhost:5173',
//     'https://rentease-mf4g.onrender.com'
//   ],
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
//   credentials: true,
//   allowedHeaders: [
//     'Content-Type', 
//     'Authorization', 
//     'X-Requested-With', 
//     'Accept',
//     'Access-Control-Allow-Credentials',
//     'Access-Control-Allow-Headers',
//     'Access-Control-Allow-Methods',
//     'Access-Control-Allow-Origin'
//   ],
//   exposedHeaders: ['Access-Control-Allow-Credentials'],
//   preflightContinue: false,
//   optionsSuccessStatus: 204
// }));

const allowedOrigins = [
  'https://rentease-alpha.vercel.app',
  'https://www.easyrenting.tech',
  // 'http://localhost:5173',
  'http://localhost:8080',
  'http://localhost:3000',
  'https://rentease-mf4g.onrender.com'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept'
  ],
  exposedHeaders: [
    'Authorization', 
    'Set-Cookie',
    'Access-Control-Allow-Credentials'
  ],
  maxAge: 86400 // 24-hour preflight cache
}));

app.use(express.json({limit:'50mb'}));
app.use(express.urlencoded({extended:true, limit:'16mb'}));
app.use(express.static("public"));
app.use(cookieParser())



//routes import 
import userRouter from '../src/routes/user.routes.js'
import propertyRouter from '../src/routes/property.routes.js'
import roomRouter from '../src/routes/room.route.js'
import billRouter from '../src/routes/bill.routes.js'
import requestRoutes from './routes/request.routes.js';
import tenantRoutes from './routes/tenant.routes.js';

//routes declaration
app.use('/api/v1/users', userRouter)
app.use('/api/v1/properties', propertyRouter)
app.use('/api/v1/rooms', roomRouter)
app.use('/api/v1/bills', billRouter)
app.use('/api/v1/requests', requestRoutes);
app.use('/api/v1/tenant', tenantRoutes);



// app.use(express.static(path.join(__dirname, "/Frontend/dist")))
// app.get('*', (_, res)=>{
//     res.sendFile(path.resolve(__dirname, "Frontend", "dist", "index.html"))
// })

export {app}

