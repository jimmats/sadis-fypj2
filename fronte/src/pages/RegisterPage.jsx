import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios';
import toast, { Toaster } from "react-hot-toast";
import { Navigate } from 'react-router-dom';
import pregnant from '../assets/images/pregnant.png';

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');  // New state variable
    const [type, setType] = useState('');
    const [redirect, setRedirect] = useState(false);
    const emailField = useRef(null);
    const passwordField = useRef(null);
    <Toaster />

    async function registerUser(ev) {
        ev.preventDefault();
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }
        try {
            await axios.post('/signup', {
                username,
                type,
                email,
                password,
            });
            toast.success("Registration successful, please verify your email");
            setRedirect(true);
        } catch (e) {
            toast.error('Registration failed, please try again');
        }
    }

    if (redirect) {
        return <Navigate to={'/verify'} />
    }


    return (
        <div className="mt-4 grow flex items-center justify-around">
            <div className="mb-64">
            <div className="mb-4 text-center">
            <span className="sidebar-brand-text flex items-center justify-center">
              <img className="h-30 w-20 mt-2" src={pregnant} alt="pregnant" />
            </span>
            <h4 className="text-4xl mb-4">Welcome</h4>
            <h4>Secure Patient Open Access System</h4>
          </div>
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
                        <option value="healthworker">Health worker</option>
                    </select>
                    <input type="email" ref={emailField} placeholder="your@email.com"
                        value={email} onChange={ev => setEmail(ev.target.value)}
                    />
                    <input type="password" ref={passwordField} placeholder="password"
                        value={password} onChange={ev => setPassword(ev.target.value)}
                    />
                    <input type="password" placeholder="confirm password"  // New input field
                        value={confirmPassword} onChange={ev => setConfirmPassword(ev.target.value)}
                    />
                    <button className="primary">Register</button>
                    <div className="text-center py-2 text-gray-500">
                        Already have an account?
                        <Link to={'/logind'} className="underline text-black">Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register;
