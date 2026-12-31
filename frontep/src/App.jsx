import './App.css';
import { Route, Routes } from "react-router-dom";
import axios from "axios";
import Register from './pages/RegisterPage';
import Verify from './pages/Verify';
import ResetPassword from './pages/ResetPassword';
import SetPassword from './pages/SetPassword';
import "./App.scss";
import { ThemeContext } from "./context/ThemeContext";
import { DARK_THEME, LIGHT_THEME } from "./constants/themeConstants";
import MoonIcon from "./assets/icons/moon.svg";
import SunIcon from "./assets/icons/sun.svg";
import BaseLayout from "./layout/BaseLayout";
import { Dashboard, PageNotFound } from "./screens";
import { useContext, useEffect } from 'react';
import Appointment from './pages/Appointment';
import AddAppointment from './pages/AddAppointmentForm';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import HealthTipsForm from './pages/HealthTips';
import FeedPlanner from './pages/FeedPlanner';
import Emergency from './pages/Emergency';
import UserContextProvider from './UserContext';
import Plogin from './pages/Plogin';
import VerifyPhone from './pages/Verifyphone';
import Planding from './pages/Planding';
import Elogin from './pages/Elogin';
import VerifyEmail from './pages/Verifyemail';
import PrivateRoute from './PrivateRoute'; // Import the PrivateRoute component
import PatientProfile from './pages/PatientProfile';
import Triages from './pages/Triages';
import ViewTriageWrapper from './pages/ViewTriageWrapper';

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
          <Route element={<BaseLayout />}>
            <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
            <Route path="/appointments" element={<PrivateRoute element={<Appointment />} />} />
            <Route path="/edit_appointment/:id" element={<PrivateRoute element={<AddAppointment />} />} />
            <Route path="/add_appointment" element={<PrivateRoute element={<AddAppointment />} />} />
            <Route path="/doctor" element={<PrivateRoute element={<Doctors />} />} />
            <Route path="/patient" element={<PrivateRoute element={<Patients />} />} />
            <Route path="/healthtips" element={<PrivateRoute element={<HealthTipsForm />} />} />
            <Route path="/feedplanner" element={<PrivateRoute element={<FeedPlanner />} />} />
            <Route path="/emergency" element={<PrivateRoute element={<Emergency />} />} />
            <Route path="/biodata" element={<PrivateRoute element={<PatientProfile />} />} />
            <Route path="/triages" element={<PrivateRoute element={<Triages />} />} />
            <Route path="/view_triage/:triageID" element={<PrivateRoute element={<ViewTriageWrapper />} />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
          
          <Route path="/" element={<Planding />} />
          <Route path="/loginphone" element={<Plogin />} />
          <Route path="/loginemail" element={<Elogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/verify_phone" element={<VerifyPhone />} />
          <Route path="/verify_email" element={<VerifyEmail />} />
          <Route path="/resetpassword" element={<ResetPassword />} />
          <Route path="/setpassword" element={<SetPassword />} />
          <Route path="/logout" element={<Planding />} />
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
