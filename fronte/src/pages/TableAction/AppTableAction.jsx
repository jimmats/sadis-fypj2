import { useEffect, useRef, useState } from 'react';
import { HiDotsHorizontal } from 'react-icons/hi';
import { SendByEmailModal, SendByPhoneModal } from '../ReminderModals';
import axios from 'axios';
// import { toast } from 'react-toastify';
import PropTypes from 'prop-types';


const AppTableAction = ({ email, phoneNumber, firstName, lastName, returnDate, daysRemaining }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside); // Fixed to remove listener
    };
  }, []);

  const handleSendEmail = (email, message) => {
    return axios.post('/send-email', { email, message });
  };

  const handleSendPhone = (phone, message) => {
    return axios.post('/send-sms', { phone, message });
  };

  return (
    <>
      <button
        type="button"
        className="action-dropdown-btn"
        onClick={handleDropdown}
      >
        <HiDotsHorizontal size={18} />
        {showDropdown && (
          <div className="action-dropdown-menu" ref={dropdownRef}>
            <ul className="dropdown-menu-list">
              <li className="dropdown-menu-item" onClick={() => setShowPhoneModal(true)}>
                <span className="dropdown-menu-link">Send by phone</span>
              </li>
              <li className="dropdown-menu-item" onClick={() => setShowEmailModal(true)}>
                <span className="dropdown-menu-link">Send by email</span>
              </li>
            </ul>
          </div>
        )}
      </button>

      <SendByEmailModal
        show={showEmailModal}
        email={email}
        returnDate={returnDate}
        daysRemaining={daysRemaining}
        firstName={firstName}
        lastName={lastName}
        handleClose={() => setShowEmailModal(false)}
        handleSendEmail={handleSendEmail}
      />
      <SendByPhoneModal
        phoneNumber={phoneNumber}
        returnDate={returnDate}
        daysRemaining={daysRemaining}
        firstName={firstName}
        lastName={lastName}
        show={showPhoneModal}
        handleClose={() => setShowPhoneModal(false)}
        handleSendPhone={handleSendPhone}
      />
    </>
  );
};

AppTableAction.propTypes = {
  email: PropTypes.string.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  returnDate: PropTypes.string.isRequired,
  daysRemaining: PropTypes.number.isRequired,
  firstName: PropTypes.string.isRequired,
  lastName: PropTypes.string.isRequired,
};

export default AppTableAction;
