import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from "react-hot-toast";
import { useLocation, Navigate } from 'react-router-dom';
import TokenModal from './TokenModal'; // Import the TokenModal component
import pregnant from "../assets/images/pregnant.png";

export default function VerifyPhone() {
  const location = useLocation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [inputPhoneNumber, setInputPhoneNumber] = useState('');
  const [redirect, setRedirect] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { phoneNumber: phoneNumberFromLocation, patientID } = location.state || {};

  useEffect(() => {
    if (phoneNumberFromLocation) {
      // Display the phone number with only the last two digits visible
      const lastTwoDigits = phoneNumberFromLocation.slice(-2);
      setPhoneNumber(`********${lastTwoDigits}`);
    }
  }, [phoneNumberFromLocation]);

  const verifyPhoneNumber = async (ev) => {
    ev.preventDefault();

    // Check if the entire phone number matches
    if (inputPhoneNumber === phoneNumberFromLocation) {
      try {
        const response = await axios.post('/verifyphone', { phoneNumber: inputPhoneNumber, patientID });
        if (response.status === 200) {
          toast.success('Check your phone for the token');
          setShowModal(true); // Show the token modal
        } else {
          toast.error('Failed to send token, please try again');
        }
      } catch (error) {
        toast.error('Failed to send token, please try again');
      }
    } else {
      toast.error('Phone number number does not match, enter the correct phone number');
    }
  };

  const handleTokenValidation = async (token) => {
    try {
      const response = await axios.post('/patientaccess', { token, patientID, phoneNumber: inputPhoneNumber });
      if (response.status === 200) {
        toast.success('Token validated successfully');
        setRedirect(true);
      } else {
        toast.error('Invalid token, please try again');
      }
    } catch (error) {
      toast.error('Failed to validate token, please try again');
    }
  };

  if (redirect) {
    return <Navigate to='/dashboard' state={{patientID }}/>;
  }

  return (
    <div className="mt-4 grow flex items-center justify-around">
      <div className="mb-64">
      <div className="mb-8">
            <span className="sidebar-brand-text flex items-center justify-center">
                <img className="h-30 w-20 mt-10" src={ pregnant } alt="pregnant"/>
            </span>
            </div>
        <h1 className="text-4xl text-center mb-4">Verify Your Phone Number</h1>
        <h4 className="text-center mb-4">To continue please enter your phone number registered in the system</h4>
        <form className="max-w-md mx-auto" onSubmit={verifyPhoneNumber}>
          <div className="mb-5">
            <input
              type="text"
              placeholder="********75"
              value={phoneNumber}
              disabled
              className="input-field"
            />
          </div>
          <div className="mb-5">
            <input
              type="text"
              placeholder="Enter phone number"
              value={inputPhoneNumber}
              onChange={ev => setInputPhoneNumber(ev.target.value)}
              className="input-field"
            />
          </div>
          <div className="mt-10">
            <button
              type="submit"
              className="primary mt-4"
            >
              Receive Token
            </button>
          </div>
        </form>
        {showModal && (
          <TokenModal
            onClose={() => setShowModal(false)}
            onSubmit={handleTokenValidation}
          />
        )}
      </div>
    </div>
  );
}
