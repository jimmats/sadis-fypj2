import db from '../models/db_controller.js';
import bodyParser from 'body-parser';
import {check, validationResult} from 'express-validator';




var urlencodedParser = bodyParser.urlencoded({ extended: false });

export const validLeave = function(req){
    req.check('name' , 'Name is required').notEmpty();
}