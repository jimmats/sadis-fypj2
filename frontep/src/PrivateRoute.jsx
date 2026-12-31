// PrivateRoute.jsx
import PropTypes from 'prop-types';
// import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from './UserContext';

const PrivateRoute = ({ element }) => {
  const { user } = useContext(UserContext);
  

  // If user is not logged in, redirect to login page
  if (!user) {
    // return <Navigate to="/" />;
    window.location.href = '/';
  }

  // If user is logged in, render the component
  return element;
};

PrivateRoute.propTypes = {
  element: PropTypes.element.isRequired,
};

export default PrivateRoute;
