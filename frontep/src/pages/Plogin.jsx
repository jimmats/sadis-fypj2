import { useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import pregnant from "../assets/images/pregnant.png";

function Plogin() {
    const [patientID, setPatientID] = useState('');
    const [redirect, setRedirect] = useState(null);
    const [phoneNumber, setPhoneNumber] = useState('');

    <Toaster />;

    async function handleSubmit(ev) {
        ev.preventDefault();
        try {
            const response = await axios.get(`/patient/get-patient/${patientID}`);
            
            if (response.data && Object.keys(response.data).length > 0) {
                console.log('Request successful');
                setPhoneNumber(response.data.phoneNumber); // Extract phone number from response
                setPatientID(response.data.patientID); 
                toast.success("Success, now authenticate ");
                setRedirect(true);
            } else {
                toast.error("Patient ID doesn't exist");
            }
        } catch (error) {
            console.error(error);
    
            if (error.response && error.response.status === 500) {
                toast.error("Failed to login, please try again!");
            } else {
                toast.error("An unexpected error occurred, please try again!");
            }
        }
    }

    if (redirect) {
        return <Navigate to='/verify_phone' state={{ phoneNumber, patientID }} />;
    }

    return (
        <div className="mt-4 grow flex items-center justify-around">
            <div className="mb-64">
            <div className="mb-8">
            <span className="sidebar-brand-text flex items-center justify-center">
                <img className="h-30 w-20 mt-10" src={ pregnant } alt="pregnant"/>
            </span>
            </div>
                <h1 className="text-4xl text-center mb-4">Login</h1>
                <h4 className="text-center mb-4">To continue, please enter your patient ID</h4>
                <form className="max-w-md mx-auto" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="your patient ID"
                        value={patientID}
                        onChange={ev => setPatientID(ev.target.value)}
                    />
                    <button className="primary mt-4">Continue</button>
                </form>
            </div>
        </div>
    );
}

export default Plogin;
