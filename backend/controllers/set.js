import express from 'express';
import bodyParser from 'body-parser';
import dbController from '../models/db_controller.js';

const router = express.Router();
const db = dbController(); // Initialize dbController to access its methods

router.use(bodyParser.urlencoded({ extended: true }));
router.use(bodyParser.json());

// router.get('/', function(req, res) {
//     res.render('setpassword.ejs');
// });

router.post('/', function(req, res) {
    const token = req.body.token;
    db.checkToken(token, function(err, result) {
        if (result.length > 0) {
            const password = req.body.password;
            const id = result[0].id;
            db.setpassword(id, password, function(err, result1) {
                if (err) {
                    res.send('Token did not match');
                } else {
                    res.send('Password has been changed');
                }
            });
        } else {
            res.send('Token did not match!!!');
        }
    });
});

export default router;
