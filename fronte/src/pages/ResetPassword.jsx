import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import toast, {Toaster} from "react-hot-toast";
import { Navigate } from 'react-router-dom';
import pregnant from '../assets/images/pregnant.png';

export default function ResetPassword() {

  const [email, setEmail] = React.useState('');
  const [redirect, setRedirect] = React.useState(false);
  <Toaster />

 
  async function resetPass(ev) {
    ev.preventDefault();
    try {
      const response = await axios.post('/reset', {
        email,
      });
      if (response.data === "A reset token has been sent to your email address") {
        toast.success('Check your email for reset token',{
          duration: 5000,
          position: "top-center",
         });
         setRedirect(true);
      } else {
        toast.error('Please enter correct email',{
          duration: 5000,
          position: "top-center",
        });
      }
    } catch (e) {
      toast.error('Reset failed, please try again');
    }
  }

  if(redirect) {
    return <Navigate to={'/setpassword'} />
}

  return (
    <div className='mt-4 grow flex items-center justify-around'>
     
      <Box
        component="form"
        onSubmit={resetPass}
        sx={{
          '& .MuiTextField-root': { m: 1, width: '25ch' },
        }}
        noValidate
        autoComplete="off"
      >
      <div className="text-center py-2 text-black-700">
      <div className="mb-4 text-center">
            <span className="sidebar-brand-text flex items-center justify-center">
              <img className="h-30 w-20 mt-2" src={pregnant} alt="pregnant" />
            </span>
            <h4>Secure Patient Open Access System</h4>
          </div>
      <h1 className="text-4xl  mb-4">Reset Password</h1>
        Enter your registered email <hr /> 
        </div>
        <div className='mb-5'>
          <TextField
            id="email"
            label="User Email"
            value={email}
            onChange={ev => setEmail(ev.target.value)}
          />
        </div>
    
        <div className='mt-5s'>
        <Button variant="contained" type='submit' className='primary'>Reset</Button>
        </div>
      </Box>
    </div>
  );
}
