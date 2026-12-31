import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';


const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// router.get('/', function(req,res){

// })
router.post('/', function (req, res) {
    const { patientID, token, phoneNumber } = req.body;

    // Call the function to match the token
    db.matchPatientToken(patientID,phoneNumber, token, function (err, result) {
        if (err) {
            console.error(err);
            return res.status(500).send('Server error');
        }

        if (result.length > 0) {
            // Token matched, handle success
            res.send('Token validated successfully');
        } else {
            // Token did not match
            res.status(400).send('Token did not match');
        }
    });
});

export default router;