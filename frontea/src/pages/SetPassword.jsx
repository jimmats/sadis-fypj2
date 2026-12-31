import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import SendIcon from '@mui/icons-material/Send';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import axios from 'axios';
import toast, {Toaster} from "react-hot-toast";
import { Navigate } from 'react-router-dom';

export default function SetPassword() {

  const [id, setId] = React.useState('');
  const [token, setToken] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [redirect, setRedirect] = React.useState(false);
  <Toaster />

 
  async function setPass(ev) {
    ev.preventDefault();
    try {
      const response = await axios.post('/setpassword', {
        id,
        token,
        password
      });
      if (response.data === "Password has been changed") {
        toast.success('Password reset successful, now you can log in',{
          duration: 5000,
          position: "top-center",
         });
         setRedirect(true);
      } else {
        toast.error('User ID or Token does not match',{
          duration: 5000,
          position: "top-center",
        });
      }
    } catch (e) {
      toast.error('Password reset failed, please try again');
    }
  }

  if(redirect) {
    return <Navigate to={'/login'} />
}

  return (
    <div className='grow flex items-center justify-around'>
      <Box
        component="form"
        onSubmit={setPass}
        sx={{
          '& .MuiTextField-root': { m: 1, width: '25ch' },
        }}
        noValidate
        autoComplete="off"
      >
        <div className='mb-5'>
          <TextField
            id="id"
            label="User ID"
            value={id}
            onChange={ev => setId(ev.target.value)}
          />
        </div>
        <div className='mb-5'>
          <TextField
            id="token"
            label="Token"
            value={token}
            onChange={ev => setToken(ev.target.value)}
          />
        </div>
        <div className='mb-5'>
          <TextField
            id="password"
            label="New Password"
            value={password}
            onChange={ev => setPassword(ev.target.value)}
          />
        </div>
        <div className='mt-10'>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" endIcon={<SendIcon />} type='submit' className='primary'>
              Reset
            </Button>
          </Stack>
        </div>
      </Box>
    </div>
  );
}
