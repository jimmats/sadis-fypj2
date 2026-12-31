import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import SendIcon from '@mui/icons-material/Send';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import axios from 'axios';
import toast, {Toaster} from "react-hot-toast";
import { Navigate } from 'react-router-dom';

export default function Verify() {

  const [id, setId] = React.useState('');
  const [token, setToken] = React.useState('');
  const [redirect, setRedirect] = React.useState(false);
  <Toaster />

 
  async function verifyUser(ev) {
    ev.preventDefault();
    try {
      const response = await axios.post('/verify', {
        id,
        token
      });
      if (response.data === "Email verified") {
        toast.success('Verification successful, now you can log in',{
          duration: 5000,
          position: "top-center",
         });
         setRedirect(true);
      } else {
        toast.error('Verification failed, please try again',{
          duration: 5000,
          position: "top-center",
        });
      }
    } catch (e) {
      toast.error('Verification failed, please try again');
    }
  }

  if(redirect) {
    return <Navigate to={'/logind'} />
}

  return (
    <div><h1 className="text-4xl text-center mb-4">Verify your email</h1>
    <div className='grow flex items-center justify-around'>

      <Box
        component="form"
        onSubmit={verifyUser}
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
        <div>
          <TextField
            id="token"
            label="Token"
            value={token}
            onChange={ev => setToken(ev.target.value)}
          />
        </div>
        <div className='mt-10'>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" endIcon={<SendIcon />} type='submit' className='primary'>
              Verify
            </Button>
          </Stack>
        </div>
      </Box>
    </div>
    </div>
  );
}
