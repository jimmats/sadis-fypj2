import './App.css';
import { Route, Routes } from "react-router-dom";
import axios from "axios";
import Login from './pages/Login';
import Layout from './components/Layout';
// import IndexPage from './pages/IndexPage';
import Register from './pages/RegisterPage';
import Verify from './pages/Verify';
import ResetPassword from './pages/ResetPassword';
import SetPassword from './pages/SetPassword';
// import BioAuth from './pages/BioAuth';
import "./App.scss";
import { ThemeContext} from "./context/ThemeContext";
import { DARK_THEME, LIGHT_THEME } from "./constants/themeConstants";
import MoonIcon from "./assets/icons/moon.svg";
import SunIcon from "./assets/icons/sun.svg";
import BaseLayout from "./layout/BaseLayout";
import { Dashboard, PageNotFound } from "./screens";
import { useContext, useEffect } from 'react';
// import EditAppointments from './pages/EditAppointment';
// import AddAppointment from './pages/AddAppointmentForm';

import Patients from './pages/Patients';
// import AddPatient from './pages/AddPatientForm';
import UserContextProvider from './UserContext';
import Emergency from './pages/Emergency';
import DeleteApp from './pages/DeleteApp';
import AddPatient from './pages/AddPatient';
import PatientProfile from './pages/PatientProfile';
import Users from './pages/Users';
import Reminders from './pages/Reminders';
import AddReminder from './pages/AddReminderForm';



axios.defaults.baseURL = 'http://localhost:4000';
axios.defaults.withCredentials = true;

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    if (theme === DARK_THEME) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [theme]);

  return (
    <>
    <UserContextProvider>
      <Routes>
        <Route>
          <Route element={<BaseLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reminders" element={<Reminders />} />
            {/* <Route path="/edit_appointment/:id" element={<AddAppointment />} /> */}
            <Route path="/add_reminder" element={<AddReminder />} />
            <Route path="/users" element={<Users/>} />
            <Route path="/patient" element={<Patients />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/add_patients" element={<AddPatient />} />
            <Route path="/delete_appointment" element={<DeleteApp />} />
            <Route path="/view_patient/:patientID" element={<PatientProfile />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
            <Route path="/" element={<Layout />} />
            {/* <Route index element={<IndexPage />} /> */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/resetpassword" element={<ResetPassword />} />
            <Route path="/setpassword" element={<SetPassword />} />
            <Route path="/logout" element={<Login />} />
            {/* <Route path="/bioauth" element={<BioAuth />} /> */}
        </Route>
      </Routes>
      </UserContextProvider>
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={toggleTheme}
      >
        <img
          className="theme-icon"
          src={theme === LIGHT_THEME ? SunIcon : MoonIcon}
        />
      </button>
      
    </>
  );
}

export default App;
