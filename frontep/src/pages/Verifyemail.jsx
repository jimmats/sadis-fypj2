import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from "react-hot-toast";
import { useLocation, Navigate } from 'react-router-dom';
import TokenModal from './TokenModal'; // Import the TokenModal component
import pregnant from "../assets/images/pregnant.png";

export default function VerifyEmail() {
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const [redirect, setRedirect] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { email: emailFromLocation, patientID } = location.state || {};

  useEffect(() => {
    if (emailFromLocation) {
      // Display the phone number with only the last two digits visible
      const lastElevenCharacters = emailFromLocation.slice(-11);
      const firstCharacter = emailFromLocation.charAt(0);
      setEmail(`${firstCharacter}**********${lastElevenCharacters}`);
    }
  }, [emailFromLocation]);

  const verifyEmail = async (ev) => {
    ev.preventDefault();

    // Check if the entire phone number matches
    if (inputEmail === emailFromLocation) {
      try {
        const response = await axios.post('/verifyemail', { email: inputEmail, patientID });
        if (response.status === 200) {
          toast.success('Check your email for the token');
          setShowModal(true); // Show the token modal
        } else {
          toast.error('Failed to send token, please try again');
        }
      } catch (error) {
        toast.error('Failed to send token, please try again');
      }
    } else {
      toast.error('Email does not match, enter the correct email');
    }
  };

  const handleTokenValidation = async (token) => {
    try {
      const response = await axios.post('/patientemailaccess', { token, patientID, email: inputEmail });
      if (response.status === 200) {
        toast.success('Token validated successfully');
        toast.success('Login Successful', {
          duration: 5000,
        });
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
        <h1 className="text-4xl text-center mb-4">Verify Your Email</h1>
        <h4 className="text-center mb-4">To continue please enter your email address registered in the system</h4>
        <form className="max-w-md mx-auto" onSubmit={verifyEmail}>
          <div className="mb-5">
            <input
              type="text"
              placeholder="********@mail.com"
              value={email}
              disabled
              className="input-field"
            />
          </div>
          <div className="mb-5">
            <input
              type="email"
              placeholder="Enter email"
              value={inputEmail}
              onChange={ev => setInputEmail(ev.target.value)}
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
