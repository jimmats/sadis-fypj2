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

// router.get('*',function(res,req,next){
//     if(req.cookies['username']==null){
//         res.redirect('/login');
//     }else{
//         next();
//     }
// });

var storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, "public/assets/images/upload_images");
    },
    filename: function(req,file,cb){
        console.log(file);
        cb(null, file.originalname)
    }
});

var upload = multer({storage:storage});

// router.get('/', function(req, res){
//     if(err)
//     throw err;
// res.render('doctors.ejs',{list:result});
// });

 
router.get('/add_doctor', function(req, res){
    db.add_doctor(
        req.body.first_name, 
        req.body.last_name,
        req.body.last_email,
        req.body.dob,
        req.body.gender,
        req.body.address,
        req.body.phone_number,
        req.file.filename,
        req.body.department,
        req.body.biography
    )
    if(db.add_doctor){
        console.log('1 doctor is added');
    }
    res.render('add_doctor');
});

router.get('/edit_doctor:id',function(req,res){
    var id = req.params.id;
    db.getDocbyId(id, function(err, result){
        res.render('edit_doctor.ejs',{list:result})
    })
});

router.post('/edit_doctor/:id',function(req,res){
    var id = req.params.id;
    db.editDoc(
        req.body.first_name, 
        req.body.last_name,
        req.body.last_email,
        req.body.dob,
        req.body.gender,
        req.body.address,
        req.body.phone_number,
        req.file.filename,
        req.body.department,
        req.body.biography,
        function(err, result){
            if(err) throw err;
            res.redirect('back');
        }
    )
});

router.get('/delete_doctor/:id', function(req,res){
    var id = req.params.id;
    db.getDocbyId(id, function(err, result){
        res.render('delete_doctor.ejs',{list:result});
    })
});

router.post('/delete_doctor/:id', function(req,res){
    var id = req.params.id;
    db.getDocbyId(id, function(err, result){
        res.redirect('doctor');
    })
});

router.get('/', function(req,res){
    db.getAllDoc(function(err, result){
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result);
        }
        // res.render('doctor.ejs',{list:result});
    })
});

router.post('/search_doc', function(req, res){
    const key = req.body.search;

    db.searchDoc(key, function(err, result){
        if (err) {
            console.error('Error searching doctors:', err);
            res.status(500).json({ error: 'Error searching doctors' });
        } else {
            res.status(200).json({ doctors: result }); // Assuming result is an array of doctors
        }
    });
});

router.get('/count', function(req, res) {
    db.countDoctors(function(err, count) {
      if (err) {
        console.error('Error counting doctors:', err);
        res.status(500).json({ error: 'Failed to count doctors' });
      } else {
        res.json({ count }); // Send back the count as JSON response
      }
    });
  });

  
  

export default router;