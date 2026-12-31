import { useEffect, useRef, useState } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router-dom";
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { PropTypes } from 'prop-types';

const TriageTableAction = ({patientID, triageID, onTriageDeleted}) => {
  const [showDropdown, setShowDropdown] = useState(false);
 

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
      document.addEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function deleteTriage(){
    try {
      axios.post(`/triage/delete_triage/${triageID}`);
      toast.success('Triage Deleted Successfully');
      onTriageDeleted(patientID);
    } catch (error) {
      console.error('Error deleting triage:', error);
      toast.error('Failed to delete triage, please try again');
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
                <Link to={`/view_triage/${triageID}`} className="dropdown-menu-link">
                  View
                </Link>
              </li>
              <li className="dropdown-menu-item">
                <Link to={`/edit_triage/${triageID}`} state={patientID}  className="dropdown-menu-link">
                  Edit
                </Link>
              </li>
              <li className="dropdown-menu-item">
                <Link className="dropdown-menu-link" onClick={deleteTriage}>
                  Delete
                </Link>
              </li>
            </ul>
          </div>
        )}
      </button>
    </>
  );
};

TriageTableAction.propTypes = {
  triageID: PropTypes.string.isRequired,
  patientID: PropTypes.string.isRequired,
  onTriageDeleted: PropTypes.func.isRequired,
};

export default TriageTableAction;
