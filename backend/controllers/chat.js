import express from 'express';
import cookie from 'cookie-parser';
import db from '../models/db_controller.js';
import mysql  from 'mysql';
import io from 'socket.io';

const router = express.Router();


router.get('/',function(req,res){
    res.render('chat.ejs');
});


export default router;

