import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';
import randomToken from 'random-token';
import { check, validationResult } from 'express-validator';
import nodemailer from 'nodemailer';

const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

router.post('/', [
  check('email').notEmpty().withMessage("Email is required"),
  check('patientID').notEmpty().withMessage("Patient ID is required"),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  const { email, patientID } = req.body;

  // Generate a token
  const token = randomToken(8);

  // Email content
  const output = `<p>Dear Secure Patient Open Access System User,</p>
        <p>Your authentication token for login is ${token}</p>
        <p><b>This email is automatically generated, please do not reply</b></p>
        `;

  // Configure the email transporter
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });

  const mailOptions = {
    from: "SePOAS",
    to: email,
    subject: 'SePOAS email login authentication',
    html: output
  };

  try {
    // Send Email
    transporter.sendMail(mailOptions, function (err, info) {
      if (err) {
        console.error('Mail send error:', err);
        return res.status(500).json('Error sending authentication email');
      }
      console.log('Mail sent:', info);

      // Save the token and email in the database after email is successfully sent
      db.savePatientEmailAccess(email, patientID, token, (err) => {
        if (err) {
          console.error('Error saving token to database:', err);
          return res.status(500).json('Error saving token');
        }

        res.status(200).json({ success: true, message: 'Token sent successfully and saved to database' });
      });
    });
  } catch (error) {
    console.error('Error sending Email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

export default router;
