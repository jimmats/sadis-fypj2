import React,{useContext, useRef, useState} from "react";
import { Link, Navigate } from "react-router-dom";
import axios from "axios";
import '@passageidentity/passage-auth'
import toast, {Toaster} from "react-hot-toast";
import { UserContext } from "../UserContext.jsx";



function BioAuth(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [redirect, setRedirect] = useState(false);

    const {setUser} = useContext(UserContext);
   
    const emailField = useRef(null);
    const passwordField = useRef(null);
    <Toaster />

     
    
   
    async function handleSubmit(ev) {
        ev.preventDefault();
        
            // const { data: { username } } = await axios.post('/get-username', { email });
            const response = await axios.post('/getOwnIDDataByLoginId', { email});
    
       
    }

function handleLogin(data) {
    window.location.href = '/';
}

return (
    <div className="mt-4 grow flex items-center justify-around">
    <div className="mb-64">
    
    <h1 className="text-4xl text-center mb-4">Authenticate</h1>
    <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
    <h1 className="text-sm  mb-4">Enter your email again</h1>
    <input type="email" ref={emailField} placeholder="your@email.com"
            value={email} onChange={ev => setEmail(ev.target.value)}
        />
        <div>
        {/* <OwnID type={WidgetType.Login}
                loginIdField={emailField}
                // passwordField={passwordField}
                // passwordFieldBinding={false}
                onError={(error) => console.error(error)}
                onLogin={handleSubmit} 
                className="ownwidget"   
                /> */}
        </div>

        <div className="text-center py-2 text-gray-500">
        If you are seeing a QR code, scan it using your phone <hr /> 
        </div>
    </form>
    
    </div>
    </div>
);
}

export default BioAuth;