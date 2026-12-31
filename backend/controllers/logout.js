import express from 'express';


const router = express.Router();

router.get('/', function(req, res){

	//req.session.username = null;
	res.clearCookie('username');
	res.redirect('/login');
});

export default router;