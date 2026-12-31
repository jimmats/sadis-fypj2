import { createContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { useLocation } from 'react-router-dom';

export const UserContext = createContext({});

function UserContextProvider({ children }) {
    const location = useLocation();
    const [user, setUser] = useState(() => {
        // Retrieve user data from localStorage if available
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });
    const [ready, setReady] = useState(false);

    const { patientID } = location.state || {};

    useEffect(() => {
        if (patientID && !user) {
            axios.get(`/patient/get-patient/${patientID}`).then(({ data }) => {
                setUser(data);
                localStorage.setItem('user', JSON.stringify(data)); // Save user data to localStorage
                setReady(true);
            }).catch(() => {
                setReady(true); // Set ready to true even if the request fails
            });
        }
    }, [patientID, user]);

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user'); // Remove user data from localStorage
    };

    return (
        <UserContext.Provider value={{ user, setUser, ready, logout }}>
            {children}
        </UserContext.Provider>
    );
}

UserContextProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export default UserContextProvider;
