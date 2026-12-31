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

// Route to add a new triage
router.post('/add_triage/:patientID', function(req, res){
    const patientID = req.params.patientID;
    const triageDetails = req.body;

    db.addTriage(
        patientID,
        triageDetails.userID,
        triageDetails.doctorName, // Assuming doctorName is provided
        triageDetails.lmp,
        triageDetails.bp,
        triageDetails.bmi,
        triageDetails.muac,
        triageDetails.para,
        triageDetails.abortions,
        triageDetails.temperature,
        triageDetails.height,
        triageDetails.weight,
        triageDetails.gravida,
        triageDetails.edd,
        triageDetails.triageDate,
        triageDetails.hivStatus,
        triageDetails.fundalHeight,
        triageDetails.weeksOfAmenorrhea,
        triageDetails.presentation,
        triageDetails.lie,
        triageDetails.position,
        triageDetails.returnDate,
        triageDetails.fetalHeart,
        triageDetails.relationToBrim,
        function(err, result){
            if(err) {
                console.error('Error adding triage:', err);
                res.status(500).send('Error adding triage');
            } else {
                console.log('Triage added successfully');
                res.status(200).send('Triage added successfully');
            }
        }
    );
});

// Route to get a triage by ID
router.get('/get_triage/:id', function(req, res){
    const id = req.params.id;

    db.getTriageById(id, function(err, result){
        if(err) {
            console.error('Error fetching triage:', err);
            res.status(500).send('Error fetching triage');
        } else {
            res.json(result);
        }
    });
});

// Route to edit a triage
router.post('/edit_triage/:id', function(req, res){
    const triageID = req.params.id; // Retrieve the triageID from the URL parameters
    const triageDetails = req.body;

    db.editTriage(
        triageID,
        triageDetails.patientID,
        triageDetails.userID,
        triageDetails.doctorName,
        triageDetails.lmp,
        triageDetails.bp,
        triageDetails.bmi,
        triageDetails.muac,
        triageDetails.para,
        triageDetails.abortions,
        triageDetails.temperature,
        triageDetails.height,
        triageDetails.weight,
        triageDetails.gravida,
        triageDetails.edd,
        triageDetails.triageDate,
        triageDetails.hivStatus,
        triageDetails.fundalHeight,
        triageDetails.weeksOfAmenorrhea,
        triageDetails.presentation,
        triageDetails.lie,
        triageDetails.position,
        triageDetails.returnDate,
        triageDetails.fetalHeart,
        triageDetails.relationToBrim,
        function(err, result) {
            if(err) {
                console.error('Error editing triage:', err);
                res.status(500).send('Error editing triage');
            } else {
                console.log('Triage updated successfully');
                res.status(200).send('Triage updated successfully');
            }
        }
    );
});


// Route to delete a triage
router.post('/delete_triage/:id', function(req, res){
    const id = req.params.id;

    db.deleteTriage(id, function(err, result){
        if(err) {
            console.error('Error deleting triage:', err);
            res.status(500).send('Error deleting triage');
        } else {
            console.log('Triage deleted successfully');
            res.status(200).send('Triage deleted successfully');
        }
    });
});

// Route to get all triages
router.get('/get_all_triages', function(req, res){
    db.getAllTriages(function(err, result){
        if(err) {
            console.error('Error fetching triages:', err);
            res.status(500).send('Error fetching triages');
        } else {
            res.json(result);
        }
    });
});

// Route to search triages
router.post('/search_triages', function(req, res){
    const key = req.body.search;

    db.searchTriages(key, function(err, result){
        if(err) {
            console.error('Error searching triages:', err);
            res.status(500).send('Error searching triages');
        } else {
            res.json(result);
        }
    });
});

// Route to count triages
router.get('/count_triages', function(req, res) {
    db.countTriages(function(err, count) {
        if (err) {
            console.error('Error counting triages:', err);
            res.status(500).json({ error: 'Failed to count triages' });
        } else {
            res.json({ count });
        }
    });
});

router.get('/count_triages/:id', function(req, res) {
    const id = req.params.id;
    db.countPatientTriages(id, function(err, countpt) {
        if (err) {
            console.error('Error counting patient triages:', err);
            res.status(500).json({ error: 'Failed to count patient triages' });
        } else {
            res.json({ countpt });
        }
    });
});

router.get('/get_triages/:id', function(req, res) {
    const id = req.params.id;

    db.getTriagesByPatientID(id, function(err, result) {
        if (err) {
            console.error('Error fetching triages:', err);
            res.status(500).send('Error fetching triages');
        } else {
            res.json(result);
        }
    });
});

router.get('/visualise_triages/:id', function(req, res) {
    const id = req.params.id;

    db.getAllTriagesByPatientID(id, function(err, result) {
        if (err) {
            console.error('Error fetching triages:', err);
            res.status(500).send('Error fetching triages');
        } else {
            res.json(result);
        }
    });
});

router.get('/view_triage/:id', function(req, res){
    var id = req.params.id;
    // Example: Fetch patient details by id
    db.getTriageById(id, function(err, result){
        if(err) {
            console.error('Error fetching patient:', err);
            res.status(500).json({ error: 'Error fetching patient' });
        } else {
            res.json(result);
        }
    });
});

router.get('/latestTriage/:patientID', function(req, res) {
    const patientID = req.params.patientID;

    db.getLatestTriageByPatientID(patientID, function(err, result) {
        if (err) {
            console.error('Error fetching latest triage:', err);
            res.status(500).send('Error fetching latest triage');
        } else {
            res.json(result);
        }
    });
});

router.get('/upcoming_visits/', function(req, res) {

    db.getUpcomingVisits( function(err, result) {
        if (err) {
            console.error('Error fetching upcoming visits', err);
            res.status(500).send('Error fetching upcoming visits');
        } else {
            res.json(result);
        }
    });
});



export default router;
