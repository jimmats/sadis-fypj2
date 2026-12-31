import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';
import randomToken from 'random-token';
import nodemailer from 'nodemailer';
import { check, validationResult } from 'express-validator';

const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

router.post('/', [
    check('username').notEmpty().withMessage("Username is required"),
    check('type').notEmpty().withMessage("Usertype is required"),
    check('password').notEmpty().withMessage("Password is required"),
    check('email').notEmpty().withMessage("Email is required")
], function (req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(442).json({ errors: errors.array() });
    }
    
    var email_status = "not_verified";
    var email = req.body.email;
    var username = req.body.username;
    var type = req.body.type;
    var password = req.body.password; // Assuming password is sent in the request body

    // Use db.signup to insert user into database
    db.signup(username, email,type, password, email_status, (err, result) => {
        if (err) {
            console.error('Signup error:', err);
            return res.status(500).json('Signup failed');
        }

        var token = randomToken(8);
        db.verify(username, email, token); // Verify user with token
        db.getUserId(email, function (err, result) {
            if (err) {
                console.error('GetUserId error:', err);
                return res.status(500).json('Error getting UserID');
            }

            var id = result[0].id;
            var output = `<p>Dear ${username},</p>
            <p>Thanks for signing up. Your verification id and token are given below:</p>
            <ul>
            <li>User ID: ${id}</li>
            <li>Token: ${token}</li>
            </ul>
            <p>Verification link: <a href="http://localhost:3000/verify">Verify</a></p>
            <p><b>This email is automatically generated, please do not reply</b></p>
            `;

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
                subject: 'Email verification',
                html: output
            };

            transporter.sendMail(mailOptions, function (err, info) {
                if (err) {
                    console.error('Mail send error:', err);
                    return res.status(500).json('Error sending verification email');
                }
                console.log('Mail sent:', info);
                res.send("Check your email for verification token");
            });
        });
    });
});

export default router;
