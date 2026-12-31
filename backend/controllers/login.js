import express from 'express';
import bodyParser from 'body-parser';
import db from '../models/db_controller.js';
import mysql from 'mysql';
import session from "express-session";
import { check, validationResult } from 'express-validator';

const router = express.Router();

const con = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3308),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

router.use(session({
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: true
}));

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

router.post('/', [
    check('username').notEmpty().withMessage("Username is required"),
    check('password').notEmpty().withMessage("Password is required")
], function (req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ error: errors.array()[0].msg });
    }

    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        con.query('SELECT * FROM users WHERE username = ?', [username], function (error, results, fields) {
            if (error) {
                console.error('Database error:', error);
                return res.status(500).json({ error: 'Database error' });
            }
            if (results.length > 0) {
                // Check if the password matches
                if (results[0].password === password) {
                    if (!results[0].admin_verified) {
                        return res.status(403).json({ error: "Your account has not been verified by an admin" });
                    }

                    req.session.loggedin = true;
                    req.session.username = username;
                    res.cookie('username', username);

                    const status = results[0].email_status;
                    if (status == "not_verified") {
                        return res.status(401).json({ error: "Please verify your email address" });
                    } else {
                        const userType = results[0].type;
                        if (userType === 'patient') {
                            return res.status(200).json({ message: "Login successful", redirect: "localhost:5000/dashboard" });
                        } else {
                            return res.status(200).json({ message: "Login successful" });
                        }
                    }
                } else {
                    return res.status(401).json({ error: "Incorrect password" });
                }
            } else {
                return res.status(401).json({ error: "User not found" });
            }
        });
    } else {
        return res.status(400).json({ error: "Username and password are required" });
    }
});

export default router;
