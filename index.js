const express = require ('express');

const db = require('./config/db')

const cors = require('cors')

const router = require('./router/route')

const todoServer =express();

todoServer.use(cors());

todoServer.use(express.json())

todoServer.use(router)

const PORT = 3000;

todoServer.listen(PORT,()=>{
    console.log(`Todo Server Started on port ${PORT}`);  
});