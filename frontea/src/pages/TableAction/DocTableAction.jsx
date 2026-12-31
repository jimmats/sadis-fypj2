import { useEffect, useRef, useState } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router-dom";
import UserDetailsModal from "../UserDetailsModal"; // Import the new modal component
import { PropTypes } from 'prop-types';
import axios  from 'axios';

const DocTableAction = ({ userId }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const dropdownRef = useRef(null);

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  const fetchUserDetails = async () => {
    try {
      const response = await axios.get(`/view_users/${userId}`);
      const data = response.data;
      setUserDetails(data);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
                <button
                  type="button"
                  className="dropdown-menu-link"
                  onClick={fetchUserDetails}
                >
                  View
                </button>
              </li>
              {/* <li className="dropdown-menu-item">
                <Link to={`/edit_user/${userId}`} className="dropdown-menu-link">
                  Edit
                </Link>
              </li> */}
              <li className="dropdown-menu-item">
                <Link to={`/delete_user/${userId}`} className="dropdown-menu-link">
                  Delete
                </Link>
              </li>
            </ul>
          </div>
        )}
      </button>
      {showModal && userDetails && (
        <UserDetailsModal
          userDetails={userDetails}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

DocTableAction.propTypes = {
  userId: PropTypes.string.isRequired,
  // closeModal: PropTypes.func.isRequired,
  // refreshTriages: PropTypes.func.isRequired,
};
export default DocTableAction;
