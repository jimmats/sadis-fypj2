import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';
import multer from 'multer';
import fs from 'fs';
import path from 'path';


const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

var storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, "public/assets/images/upload_images");
    },
    filename: function(req,file,cb){
        console.log(file);
        cb(null, file.originalname);
    }
});


var upload = multer({storage:storage});

router.get('/add_patient', function(req, res){
    // Render a form to add a new patient (if needed)
    res.render('add_patient');
});

router.post('/add_patient', function(req, res){
    // Example: Using db.add_patient to add a new patient
    db.add_patient(
        req.body.firstName,
        req.body.lastName,
        req.body.dob,
        req.body.address,
        req.body.phoneNumber,
        req.body.email,
        req.body.maritalStatus,
        req.body.nextOfKin,
        req.body.nextOfKinRelationship,
        req.body.nextOfKinContact,
        function(err, result){
            if(err) {
                console.error('Error adding patient:', err);
                res.status(500).send('Error adding patient');
            } else {
                console.log('Patient added successfully');
                // res.redirect('/patients'); // Redirect to patient list or confirmation page
            }
        }
    );
});


router.get('/edit_patient/:id', function(req, res){
    var id = req.params.id;
    // Example: Fetch patient details by id and render edit form
    db.getPatientById(id, function(err, result){
        if(err) {
            console.error('Error fetching patient:', err);
            res.status(500).send('Error fetching patient');
        } else {
            res.render('edit_patient', { patient: result });
        }
    });
});

router.post('/edit_patient/:id', function(req, res){
    var id = req.params.id;
    // Example: Update patient details based on form submission
    db.editPatient(
        id,
        req.body.firstName,
        req.body.lastName,
        req.body.dob,
        req.body.address,
        req.body.phoneNumber,
        req.body.email,
        req.body.maritalStatus,
        req.body.nextOfKin,
        req.body.nextOfKinRelationship,
        req.body.nextOfKinContact,
        function(err, result){
            if(err) {
                console.error('Error editing patient:', err);
                res.status(500).send('Error editing patient');
            } else {
                console.log('Patient updated successfully');
                res.redirect('/patients'); // Redirect to patient list or confirmation page
            }
        }
    );
});


router.get('/delete_patient/:id', function(req, res){
    var id = req.params.id;
    // Example: Fetch patient details by id and render delete confirmation page
    db.getPatientById(id, function(err, result){
        if(err) {
            console.error('Error fetching patient:', err);
            res.status(500).send('Error fetching patient');
        } else {
            res.render('delete_patient', { patient: result });
        }
    });
});

router.post('/delete_patient/:id', function(req, res){
    var id = req.params.id;
    // Example: Delete patient based on confirmation
    db.deletePatient(id, function(err, result){
        if (err) {
            console.error('Error deleting patient:', err);
            res.status(500).send('Error deleting patient');
        } else {
            console.log('Patient deleted successfully');
            res.redirect('/patient'); // Redirect to patient list or confirmation page
        }
    });
});

router.get('/', function(req, res){
    // Example: Fetch all patients
    db.getAllPatients(function(err, result){
        if(err) {
            res.status(500).send(err);
        } else {
            res.json(result);
            // res.render('patients_list', { patients: patients });
        }
    });
});

router.post('/search_patient', function(req, res){
    var key = req.body.search;
    // Example: Search patients based on key
    db.searchPatients(key, function(err, result){
        if(err) {
            console.error('Error searching patients:', err);
            res.status(500).send('Error searching patients');
        } else {
            res.render('patients_list', { patients: result });
        }
    });
});

router.get('/count', function(req, res) {
    db.countPatients(function(err, count) {
      if (err) {
        console.error('Error counting patients:', err);
        res.status(500).json({ error: 'Failed to count patients' });
      } else {
        res.json({ count }); // Send back the count as JSON response
      }
    });
  });

  router.get('/view_patient/:id', function(req, res){
    var id = req.params.id;
    // Example: Fetch patient details by id
    db.getPatientById(id, function(err, result){
        if(err) {
            console.error('Error fetching patient:', err);
            res.status(500).json({ error: 'Error fetching patient' });
        } else {
            res.json(result);
        }
    });
});

router.get('/get-patient/:id', function(req, res) {
    var id = req.params.id;

    db.getPatientById(id, function(err, result) {
        if (err) {
            console.error('Error fetching patient:', err);
            res.status(500).json({ error: 'Error fetching patient' });
        } else {
            res.json(result);
        }
    });
});

router.post('/check_existing', function(req, res) {
    const { firstName, lastName, dob } = req.body;

    db.checkExistingPatient(firstName, lastName, dob, function(err, results) {
        if (err) {
            console.error('Error checking existing patient:', err);
            res.status(500).send('Error checking existing patient');
        } else {
            res.json({ exists: results.length > 0 });
        }
    });
});

router.post('/check_unique', function(req, res) {
    const { phoneNumber, email } = req.body;
    
    db.checkUnique(phoneNumber, email, function(err, results) {
        if (err) {
            console.error('Error checking uniqueness:', err);
            res.status(500).send('Error checking uniqueness');
        } else {
            const phoneExists = results.some(row => row.phoneNumber === phoneNumber);
            const emailExists = results.some(row => row.email === email);
            res.json({
                isUnique: !phoneExists && !emailExists,
                existsPhoneNumber: phoneExists,
                existsEmail: emailExists
            });
        }
    });
});

export default router;

