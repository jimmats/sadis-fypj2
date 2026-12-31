import express from "express";
import session from "express-session";
import cookie from "cookie-parser";
import path from "path";
import multer from "multer";
import async from "async";
import nodemailer from "nodemailer";
import crypto from "crypto";
import expressValidator, { check } from "express-validator";
import bodyParser from "body-parser";
import http from "http";
import cors from "cors";
import dbController from "./models/db_controller.js";
import signupRouter from './controllers/signup.js';
import loginRouter from './controllers/login.js';
import loginadminRouter from './controllers/loginadmin.js';
import verifyRouter from './controllers/verify.js'
import resetRouter from './controllers/reset.js'
import docRouter from './controllers/doctors.js'
import empRouter from './controllers/employee.js'
import apptRouter from './controllers/appointment.js'
import setRouter from './controllers/set.js'
import logoutRouter from './controllers/logout.js'
import storeRouter from './controllers/store.js'
import complainRouter from './controllers/complain.js'
import inboxRouter from './controllers/inbox.js'
import receiptRouter from './controllers/receipt.js'
import patientRouter from './controllers/patient.js'
import triageRouter from './controllers/triage.js'
import verifyPhoneRouter from './controllers/verifyphone.js'
import verifyEmailRouter from './controllers/verifyemail.js'
import patientAccessRouter from './controllers/patientaccess.js'
import patientEmailAccessRouter from './controllers/patientemailaccess.js'
import axios  from 'axios';
import moment from 'moment';
import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";
import africastalking from "africastalking";


const app = express();
const server = http.createServer(app);

app.use(express.static('./public'));
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5000', 'http://localhost:3001'],
  credentials: true
}));
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use(cookie());

// const con = dbController;
const { signup, verify, getUserId, con } = dbController(); 

// app.post('/login',(req,res)=>{
//     const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
//     const values = [
//         req.body.email,
//         req.body.password
//     ]
//     con.query(sql, [values], (err,data)=>{
//         if(err) return res.json('Login Failed');
//         return res.json(data);
//     })
// })

app.post('/get-username', (req, res) => {
  const email = req.body.email;

  if (!email) {
      return res.status(400).json('Email is required');
  }

  const sql = "SELECT username FROM users WHERE email = ?";
  const values = [email];

  con.query(sql, values, (err, data) => {
      if (err) {
          return res.status(500).json('Database error');
      }
      if (data.length > 0) {
          return res.json({ username: data[0].username });
      } else {
          return res.status(404).json('Email not found');
      }
  });
});

// app.post('/signup', (req, res) => {  
//      console.log("request received");
// });


app.use('/signup',signupRouter);
app.use('/login',loginRouter);
app.use('/loginadmin',loginadminRouter);
app.use('/verify',verifyRouter);
app.use('/reset',resetRouter);
app.use('/setpassword',setRouter);
app.use('/doctor',docRouter);
app.use('/employee',empRouter);
app.use('/appointment',apptRouter);
app.use ('/logout',logoutRouter);
app.use ('/store',storeRouter);
app.use ('/complain',complainRouter);
app.use ('/inbox',inboxRouter);
app.use('/receipt',receiptRouter);
app.use('/patient',patientRouter);
app.use('/patients',patientRouter);
app.use('/triage',triageRouter);
app.use('/verifyphone',verifyPhoneRouter);
app.use('/verifyemail',verifyEmailRouter);
app.use('/patientaccess',patientAccessRouter);
app.use('/patientemailaccess',patientEmailAccessRouter);

const PORT = 4000

app.listen(PORT,(req,res)=>{
    console.log(`Server is running on port ${PORT}`);
});





// app.post('/getSessionByLoginId', async (req, res) => {
//     const sign = require('jwt-encode');
//     const email = req.body.loginId; //The unique id of a user in your database, usually email or phone
//     if (!email) {
//         return res.status(400).json({ error: 'Email parameter is required' });
//       }
    
//       // Execute SQL query to retrieve user by email
//       const query = `SELECT * FROM users WHERE email = ?`;
//       connection.query(query, [email], (err, results) => {
//         if (err) {
//           console.error('Error retrieving user:', err);
//           return res.status(500).json({ error: 'Database error' });
//         }
    
//         if (results.length === 0) {
//           return res.status(404).json({ error: 'User not found' });
//         }
    
//         const user = results[0];
    
//         // Generate JWT token
//         const secretKey = process.env.SESSION_SECRET; // Replace with your secret key
//         const token = jwt.sign({ email: user.email }, secretKey);
    
//         // Send token in response
//         res.json({ token: token });
//       });
// });
app.get('/users', async (req, res) => {
  try {
    const sql = 'SELECT * FROM users';
    con.query(sql, (err, result) => {
      if (err) {
        console.error('Error fetching users:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      res.json(result);
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/hworker_count', (req, res) => {
  const query = `SELECT COUNT(*) AS counthw FROM users WHERE type='healthworker'`;
  con.query(query, (err, result) => {
      if (err) {
          console.error('Error fetching health worker count:', err);
          return res.status(500).json({ error: 'Internal Server Error' });
      }
      console.log('Health worker count result:', result);
      res.json({ counthw: result[0].counthw });
  });
});

app.get('/view_users/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const sql = `SELECT * FROM users WHERE id = ?`;
    con.query(sql,[id], (err, result) => {
      if (err) {
        console.error('Error fetching users:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      res.json(result);
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/update_user/:id', async (req, res) => {
  const id = req.params.id;
  const details = req.body;

  // Logging details to debug
  console.log('Received id:', id);
  console.log('Received details:', details);

  if (!id || Object.keys(details).length === 0) {
    return res.status(400).json({ error: 'Invalid request data' });
  }

  const sql = `UPDATE users SET ? WHERE id = ?`;

  try {
    con.query(sql, [details, id], (err, result) => {
      if (err) {
        console.error('Error updating user details:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      res.json({ message: 'User details updated successfully' });
    });
  } catch (error) {
    console.error('Error updating user details:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/query', async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    // Add your actual email if needed
  };

  const app_id = process.env.NUTRITION_APP_ID; // Replace with your APP_ID
  const app_key = process.env.NUTRITION_APP_KEY; // Replace with your APP_KEY

  const url = `https://api.edamam.com/api/assistant/v1/query?app_id=${app_id}&app_key=${app_key}`;

  try {
    const response = await axios.post(
      url,
      {
        options: {
          calls: [
            "calculate_meal_plan"
          ]
        },
        exchange: [
          {
            query: query
          }
        ],
      },
      { headers: headers }
    );
    res.json(response.data); // Send the response data to the client
  } catch (error) {
    console.error('Error making the request:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'An error occurred' }); // Send an error response to the client
  }
});

app.post('/generate-text', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  const { input } = req.body; // Assuming input is sent in JSON format

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain",
  };

  try {
    const chatSession = model.startChat({
      generationConfig,
      history: [],
    });

    const result = await chatSession.sendMessage(input);
    let generatedText = result.response.text;

    // Handle if generatedText is a function instead of a string
    if (typeof generatedText === 'function') {
      generatedText = generatedText();
    }

    // Ensure generatedText is a string
    if (typeof generatedText !== 'string') {
      generatedText = String(generatedText);
    }

    res.send(generatedText); // Send the generated text as the response
  } catch (error) {
    console.error("Error while sending message:", error);
    res.status(500).send("Error generating text");
  }
});

// Endpoint to fetch UserID by Username
app.post('/get-userid-by-username', (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  const sql = "SELECT id FROM users WHERE username = ?";
  con.query(sql, [username], (err, data) => {
    if (err) {
      console.error('Error fetching UserID:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (data.length > 0) {
      return res.json({ userID: data[0].id });
    } else {
      return res.status(404).json({ error: 'User not found' });
    }
  });
});

// Route to submit a complaint
app.post('/complaint', async (req, res) => {
  const { name, email, phone, subject, message, username } = req.body;
  const lodgeDateTime = moment().format('YYYY-MM-DD HH:mm:ss'); // Current date and time

  try {
    // Fetch UserID based on Username
    const { userID } = await fetchUserIDByUsername(username);

    // Insert complaint into database
    const sql = `INSERT INTO complaints (userID, name, email, phone, subject, message, lodgeDateTime)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    con.query(sql, [userID, name, email, phone, subject, message, lodgeDateTime], (err, result) => {
      if (err) {
        console.error('Error submitting complaint:', err);
        return res.status(500).json({ error: 'Failed to submit complaint' });
      }
      console.log('Complaint submitted successfully:', result);
      res.status(201).json({ message: 'Complaint submitted successfully!' });
    });
  } catch (error) {
    console.error('Error fetching UserID:', error);
    res.status(500).json({ error: 'Failed to fetch UserID' });
  }
});

function fetchUserIDByUsername(username) {
  return new Promise((resolve, reject) => {
    const sql = "SELECT id FROM users WHERE username = ?";
    con.query(sql, [username], (err, data) => {
      if (err) {
        reject(err);
      } else if (data.length > 0) {
        resolve({ userID: data[0].id });
      } else {
        reject(new Error('User not found'));
      }
    });
  });
}

app.get('/initialStartDate/:username', async (req, res) => {
  const { username } = req.params;

  try {
    // Fetch UserID based on Username
    const { userID } = await fetchUserIDByUsername(username);

    // Fetch initialStartDate from patient table based on userID
    const sql = `SELECT initialStartDate FROM patient WHERE userID = ?`;
    con.query(sql, [userID], (err, data) => {
      if (err) {
        console.error('Error fetching initialStartDate:', err);
        return res.status(500).json({ error: 'Failed to fetch initialStartDate' });
      }

      if (data.length > 0) {
        const initialStartDate = data[0].initialStartDate;
        console.log({initialStartDate});
        res.json({ initialStartDate });
      } else {
        res.status(404).json({ error: 'Initial start date not found for the user' });
      }
    });
  } catch (error) {
    console.error('Error fetching UserID:', error);
    res.status(500).json({ error: 'Failed to fetch UserID' });
  }
});

app.get('/getallcomplaints', (req, res) => {
  const sql = "SELECT * FROM complaints";
  con.query(sql, (err, data) => {
    if (err) {
      console.error('Error fetching complaints:', err);
      return res.status(500).json({ error: 'Failed to fetch complaints' });
    }
    res.json(data); // Send all complaints as JSON response
  });
});

app.get('/user-patients', async (req, res) => {
  try {
    const sql = 'SELECT * FROM users WHERE type = ?';
    con.query(sql, ['patient'], (err, result) => {
      if (err) {
        console.error('Error fetching patients:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      res.json(result);
    });
  } catch (error) {
    console.error('Error fetching patients:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// app.post('/add-patient', (req, res) => {
//   const { userID, initialStartDate } = req.body;
  
//   // Ensure initialStartDate is parsed correctly as a Date object
//   const formattedStartDate = new Date(initialStartDate);

//   // Format date to MySQL date string 'YYYY-MM-DD'
//   const mysqlFormattedDate = formattedStartDate.toISOString().split('T')[0];

//   const sql = 'INSERT INTO patient (userID, initialStartDate) VALUES (?, ?)';
//   con.query(sql, [userID, mysqlFormattedDate], (err, result) => {
//       if (err) {
//           console.error('Error adding patient:', err);
//           return res.status(500).json({ error: 'Internal Server Error' });
//       }
//       console.log('Patient added successfully');
//       res.json({ success: true });
//   });
// });

const credentials = {
  apiKey: '',       
  username: 'fypj',      
};

const AfricasTalking = africastalking(credentials);

const sms = AfricasTalking.SMS

// const options = {
//   to: ['+256779420614'],
//   message: "test sms for beopas project"
// }

// sms.send(options)
//     .then( response => {
//         console.log(response);
//     })
//     .catch( error => {
//         console.log(error);
//     });

app.post('/send-notification', async (req, res) => {
  let { phoneNumber, patientName, returnDate } = req.body;

  // Ensure the phone number starts with +256
  if (phoneNumber.startsWith('0')) {
    phoneNumber = '+256' + phoneNumber.slice(1);
  }

  const message = `Dear ${patientName}, new health information has been added to your profile. Your next visit date is ${returnDate}.`;

  const options = {
    to: [phoneNumber],
    message: message
  };

  try {
    const response = await sms.send(options);
    console.log(response);
    res.status(200).json({ success: true, message: 'Notification sent successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to send notification' });
  }
});

var transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
  }
});

app.post('/send-email', (req, res) => {
  const { email, message } = req.body;
  var mailOptions = {
    from: "SePOAS",
    to: email,
    subject: 'Antenatal Visit Reminder',
    html: message
};

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).send('Error sending email');
    }
    res.status(200).send('Email sent successfully');
  });
});

app.post('/send-sms', (req, res) => {
  let { phone, message } = req.body;

  // Ensure the phone number starts with +256
  if (phone.startsWith('0')) {
    phone = '+256' + phone.slice(1);
  }

  // Send SMS
  sms.send({
    to: [phone],
    message: message
  })
  .then(response => {
    console.log(response); // Optional: Log the response for debugging
    res.status(200).json({ success: true, message: 'SMS sent successfully' });
  })
  .catch(error => {
    console.error(error); // Log the error for debugging
    res.status(500).json({ success: false, message: 'Error sending SMS' });
  });
});


app.get('/users/search', async (req, res) => {
  try {
    const searchTerm = req.query.query;
    const sql = `
      SELECT * FROM users
      WHERE username LIKE ? OR email LIKE ? OR firstName LIKE ? OR lastName LIKE ?
    `;
    const searchPattern = `%${searchTerm}%`;

    con.query(sql, [searchPattern, searchPattern, searchPattern, searchPattern], (err, result) => {
      if (err) {
        console.error('Error searching users:', err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
      res.json(result);
    });
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


