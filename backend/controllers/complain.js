import mysql from 'mysql';
import express from 'express';
import cookie from 'cookie-parser';
import db from '../models/db_controller.js';

const router = express.Router();

router.get('*', function(req, res, next){
	if(req.cookies['username'] == null){
		res.redirect('/login');
	}else{
		next();
	}
});

router.get('/',function(req,res){
 
    res.render ('complain.ejs');
});

router.post('/',function(req,res){

    var message = req.body.message;
    var name = req.body.name;
    var email = req.body.email;
    var subject = req.body.subject;

    db.postcomplain(message,name,email,subject,function(err,result){
        res.redirect('back');
    });

});


export default router;