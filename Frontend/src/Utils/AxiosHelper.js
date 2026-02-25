// import axios from 'axios'

// export const api = axios.create({
//     // baseURL: "https://rentease-mf4g.onrender.com/api/v1",
//     baseURL: "http://localhost:3000/api/v1",
//     headers: {
//         "Content-Type": "application/json",
//     },
//     withCredentials: true
// });

import axios from 'axios';

// 1. Conditionally set baseURL based on environment
const baseURL = "http://localhost:8000/api/v1";

// process.env.NODE_ENV === 'production'
//   ? 'https://rentease-mf4g.onrender.com/api/v1' // Replace with your Render/Vercel URL
//   : 'http://localhost:8080/api/v1';

// 2. Configure axios instance
export const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Essential for cookies
  timeout: 10000, // 10-second timeout
});