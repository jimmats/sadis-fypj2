import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';


const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// router.get('/', function(req,res){

// })
router.post('/', function(req,res){
    var id = req.body.id;
    var token = req.body.token;
    db.matchtoken(id,token,function(err,result){
        console.log(result);
    if(result.length>0){
        var email = result[0].email;
        var email_status = "verified";
        db.updateverify(email, email_status, function(err, result){
            res.send("Email verified");
        })
    }else{
        res.send('Token did not match');
    }
    })
});

export default router;