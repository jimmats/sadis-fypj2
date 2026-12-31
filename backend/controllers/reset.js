import express from 'express';
import flash from 'flash';
import randomToken from 'random-token';
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';


const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// router.get('/', function(req,res){
//     res.render('resetpassword.ejs')
// })

router.post('/', function(req,res){
    var email = req.body.email;
    db.findOne(email,function(err,resultone){
    if(!resultone){
        console.log("Mail does not exist");
        res.send('Mail does not exist');
    }
    var id = resultone[0].id;
    var email = resultone[0].email;
    var token = randomToken(8);
    db.temp(id,email,token,function(err,resulttwo){
        var output = `<p> Dear user,</p>
        <p>You are receiving this email because you requested to reset your password</p>
        <ul>
        <li>User ID: `+id+`</li>
        <li>Token: `+token+`</li>
        </ul>
        <p><b>This email is automatically generated, please do not reply</b></p>
        `
        var transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD
            }
        });

        var mailOptions = {
            from: "BePOAS",
            to: email,
            subject: 'Password Reset',
            html: output
        };

        transporter.sendMail(mailOptions, function (err, info) {
            if (err) {
                console.error('Mail send error:', err);
                return res.status(500).json('Error sending verification email');
            }
            console.log('Mail sent:', info);
            res.send("A reset token has been sent to your email address");
        });
    });
    })
});

export default router;