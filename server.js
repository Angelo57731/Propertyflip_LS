const express=require('express');
const app=express();
const cors=require('cors');
const mongoose=require('mongoose');
require('dotenv').config();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("Mongo connected"));

app.get('/',(req,res)=>res.send('Backend running'));

app.listen(4000,()=>console.log('Backend on 4000'));
