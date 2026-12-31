import { useRef, useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { UserContext } from "../UserContext";
import pregnant from '../assets/images/pregnant.png';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [redirectUrl, setRedirectUrl] = useState(null);
    const { setUser } = useContext(UserContext);

    const emailField = useRef(null);
    const passwordField = useRef(null);
    <Toaster />;

    async function handleSubmit(ev) {
        ev.preventDefault();
        try {
            const { data: { username } } = await axios.post('/get-username', { email });
            const response = await axios.post('/login', { username, password });

            if (response.status === 200) {
                console.log('Login successful');
                console.log(`User logged in: ${username}`);
                toast.success("Login Successful");

                // Set user and session state
                setUser({ username });

                if (response.data.redirect) {
                    setRedirectUrl(response.data.redirect);
                } else {
                    setRedirectUrl('/dashboard');
                }
            } else {
                toast.error("Login failed, please try again!");
            }
        } catch (error) {
            if (error.response) {
                if (error.response.status === 401 && error.response.data.error === "Incorrect password") {
                    toast.error("Incorrect password, please try again!");
                } else if (error.response.status === 403 && error.response.data.error === "Your account has not been verified by an admin") {
                    toast.error("Your account has not been verified by an admin");
                } else {
                    console.error('Login failed:', error.response.data);
                    toast.error("Login failed, please try again!");
                }
            } else {
                console.error('Login failed:', error.message);
                toast.error("Login failed, please try again!");
            }
        }
    }

    if (redirectUrl) {
        return <Navigate to={redirectUrl} />;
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
                <h1 className="text-4xl text-center mb-4">Login</h1>
                <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        ref={emailField}
                        placeholder="your@email.com"
                        value={email}
                        onChange={ev => setEmail(ev.target.value)}
                    />
                    <input
                        type="password"
                        ref={passwordField}
                        placeholder="password"
                        value={password}
                        onChange={ev => setPassword(ev.target.value)}
                    />
                    <button className="primary mt-4">Login</button>
                    <div className="text-center py-2 mt-2 text-gray-500">
                        <Link to={'/resetpassword'} className="underline text-black">Forgot Password</Link>
                    </div>
                    <div className="text-center py-2 text-gray-500">
                        Don&apos;t have an account yet? <hr />
                        <Link to={'/register'} className="underline text-black">Register now</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;
