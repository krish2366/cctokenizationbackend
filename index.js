import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import config from './config/config.js';


import connectDB from './config/db.js';


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


connectDB();
const port = config.port || 5000;

app.listen(port, () =>{
   console.log(`Server running on port ${port}`);
});
