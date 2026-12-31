import { useEffect, useRef, useState } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router-dom";
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { PropTypes } from 'prop-types';
import EditBioData from '../EditBioData'; // Import the EditBioData component

const AppTableAction = ({ patientID, onPatientDeleted }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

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
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function deletePatient() {
    try {
      axios.post(`/patient/delete_patient/${patientID}`);
      toast.success('Patient Deleted Successfully');
      onPatientDeleted();
    } catch (error) {
      console.error('Error deleting patient:', error);
      toast.error('Failed to delete patient, please try again');
    }
  }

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
              <li className="dropdown-menu-item">
                <Link to={`/view_patient/${patientID}`} className="dropdown-menu-link">
                  View
                </Link>
              </li>
              <li className="dropdown-menu-item">
                <button onClick={openModal} className="dropdown-menu-link">
                  Edit
                </button>
              </li>
              <li className="dropdown-menu-item">
                <Link className="dropdown-menu-link" onClick={deletePatient}>
                  Delete
                </Link>
              </li>
            </ul>
          </div>
        )}
      </button>

      {isModalOpen && (
        <EditBioData
          closeModal={closeModal}
          patientID={patientID}
          refreshPatientData={() => {} /* Add a function to refresh patient data */}
        />
      )}
    </>
  );
};

AppTableAction.propTypes = {
  patientID: PropTypes.string.isRequired,
  onPatientDeleted: PropTypes.func.isRequired,
};

export default AppTableAction;
