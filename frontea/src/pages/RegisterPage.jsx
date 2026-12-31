import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';
import { OwnID, WidgetType } from "@ownid/react";
import toast, {Toaster} from "react-hot-toast";
import { Navigate } from 'react-router-dom';
// import User from "../../../api/models/User";


function Register(){

    const [username,setUsername] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [type,setType] = useState('');
    const [redirect, setRedirect] = useState(false);
    const emailField = useRef(null);
    const passwordField = useRef(null);
    <Toaster />

   async function registerUser(ev){
        ev.preventDefault();
        try{
     await  axios.post('/signup',{
            username,
            type,
            email,
            password,
        });
        toast.success("Registration successful, please verify your email");
        setRedirect(true);
    } catch(e){
        toast.error('Registration failed, please try again');
    }
}

if(redirect) {
    return <Navigate to={'/verify'} />
}

async function registerOwnUser(ev){
    ev.preventDefault();
//     try{
//         if (window.ownIdDataObject) {
//             ev.ownIdData = window.ownIdDataObject;
//         }
//  await  axios.post('/setOwnIDDataByLoginId',{
//         email,
//         ownIdData,
//     });
//     toast.success("Registration successful, please verify your email");
//     setRedirect(true);
// } catch(e){
//     toast.error('Registration failed, please try again');
// }
}

return (
    <div className="mt-4 grow flex items-center justify-around">
    <div className="mb-64">
    <h1 className="text-4xl text-center mb-4">Register</h1>
    <form className="max-w-md mx-auto" onSubmit={registerUser}>
        <input type="text" placeholder="Your name" 
        value={username} onChange={ev => setUsername(ev.target.value)}
        />
         <select
    value={type}
    onChange={(ev) => setType(ev.target.value)}
  className="my-4 border border-black rounded-4xl">
    <option value="">--User Type--</option>
    <option value="admin">Administrator</option>
    <option value="admin">Health worker</option>
  </select>
        <input type="email" ref={emailField} placeholder="your@email.com"
        value={email} onChange={ev => setEmail(ev.target.value)}
        />
        <input type="password"  ref={passwordField} placeholder="password"
        value={password} onChange={ev => setPassword(ev.target.value)}
        />
        <button className="primary">Register</button>
        <OwnID type={WidgetType.Register}
                loginIdField={emailField}
                passwordField={passwordField}
                passwordFieldBinding={false}
                onError={(error) => console.error(error)}
                onRegister={registerOwnUser} />
        <div className="text-center py-2 text-gray-500">
        Already have an account?
         <Link to={'/login'} className="underline text-black">Login</Link>
        </div>
    </form>
    </div>
    </div>
);
}

export default Register;