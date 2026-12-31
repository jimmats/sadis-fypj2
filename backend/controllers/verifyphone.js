import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';
import randomToken from 'random-token';
import { check, validationResult } from 'express-validator';
import africastalking from "africastalking";

const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

const credentials = {
    apiKey: '',       
    username: 'fypj',      
  };
  
  const AfricasTalking = africastalking(credentials);
  const sms = AfricasTalking.SMS;
  
  router.post('/', [
      check('phoneNumber').notEmpty().withMessage("Phone number is required"),
      check('patientID').notEmpty().withMessage("Patient ID is required"),
  ], async (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          return res.status(422).json({ errors: errors.array() });
      }
  
      const { phoneNumber, patientID } = req.body;
  
      // Generate a token
      const token = randomToken(8);
  
      // Ensure the phone number starts with +256
      let formattedPhoneNumber = phoneNumber.startsWith('0') ? '+256' + phoneNumber.slice(1) : phoneNumber;
  
      // Send the token via SMS
      const message = `FROM: Secure Patient Open Access  : - Dear patient, Your authentication token for login is ${token}.`;
      const options = {
          to: [formattedPhoneNumber],
          message: message
      };
  
      try {
          // Send SMS
          const response = await sms.send(options);
          console.log('SMS sent:', response);
  
          // Save the token and phone number in the database
          db.savePatientAccess(phoneNumber, patientID, token, (err) => {
              if (err) {
                  console.error('Error saving token to database:', err);
                  return res.status(500).json('Error saving token');
              }
  
              res.status(200).json({ success: true, message: 'Token sent successfully and saved to database' });
          });
      } catch (error) {
          console.error('Error sending SMS:', error);
          res.status(500).json({ success: false, message: 'Failed to send SMS' });
      }
  });
  

export default router;
