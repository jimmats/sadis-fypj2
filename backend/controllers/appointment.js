import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';

const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// router.get('*', function(res,req,next){
//     if(req.cookies['username']==null){
//         res.redirect('/login');
//     }else{
//         next();
//     }
// });

router.get('/', function(req,res){
    db.getAllappointment(function(err,result){
        console.log(result);
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result);
        }
        // res.render('appointment.ejs',{list: result});
    })
});




router.get('/add_appointment', function(req,res){
    res.render('add_appointment.ejs',{list: result});
    db.add_appointment(function(err,result){
        console.log(result);
    })
});

router.get('/edit_appointment/:id',function(req,res){
    var id = req.params.id;
    db.getappointmentbyid(id,function(err,result){
        console.log(result);
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result);
        }
        // res.render('edit_appointment.ejs',{list : result});
    });

});

router.post('/edit_appointment/:id',function(req,res){
    var id = req.params.id;
    db.editappointment(id,req.body.p_name,req.body.department,req.body.d_name,req.body.date,req.body.time,req.body.email,req.body.phone,function(err,result){
        res.redirect('/appointment');
    });
});


router.get('/delete_appointment/:id',function(req,res){
    var id = req.params.id;
    db.getappointmentbyid(id,function(err,result){
        console.log(result);
        res.render('delete_appointment.ejs',{list:result});
    })
    
});

router.post('/delete_appointment/:id', function(req, res) {
    const id = req.params.id;
    db.deleteappointment(id, function(err, result) {
        if (err) {
            return res.status(500).json({ success: false, message: 'Error deleting appointment' });
        }
        res.json({ success: true, message: 'Appointment deleted successfully' });
    });
});

router.get('/count', function(req, res) {
    db.countAppointments(function(err, count) {
      if (err) {
        console.error('Error counting appointments:', err);
        res.status(500).json({ error: 'Failed to count appointments' });
      } else {
        res.json({ count }); // Send back the count as JSON response
      }
    });
  });

export default router;