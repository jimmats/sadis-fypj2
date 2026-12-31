import { useContext, useEffect, useRef, useCallback} from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { LIGHT_THEME } from "../../constants/themeConstants";
// import LogoBlue from "../../assets/images/logo_blue.svg";
// import LogoWhite from "../../assets/images/logo_white.svg";
import { FaFileWaveform } from "react-icons/fa6";
import {
  MdOutlineClose,
  MdOutlineFilePresent,
  MdOutlineGridView,
  MdOutlineLogout,
} from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.scss";
import { SidebarContext } from "../../context/SidebarContext";
import { UserContext } from "../../UserContext";
import { toast } from 'react-hot-toast';
import pregnant from "../../assets/images/pregnant.png";



const Sidebar = () => {
  const { theme } = useContext(ThemeContext);
  const { isSidebarOpen, closeSidebar } = useContext(SidebarContext);
  const navbarRef = useRef(null);
  const location = useLocation();
  const { user, logout } = useContext(UserContext);
  

  const handleClickOutside = useCallback(
    (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target) &&
        event.target.className !== "sidebar-open-btn"
      ) {
        closeSidebar();
      }
    },
    [closeSidebar]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  const getLinkClass = (path) => {
    return location.pathname === path ? "menu-link active" : "menu-link";
  };

  
  const handleLogout = () => {
    logout(); // Call the logout function from context
    toast.success('You have been logged out Successfully',{
      duration: 6000
    });
    window.location.href = '/';
  };



  return (
    <nav
      className={`sidebar ${isSidebarOpen ? "sidebar-show" : ""}`}
      ref={navbarRef}
    >
      <div className="sidebar-top">
        <div className="sidebar-brand">
        <div className="mb-8">
      <span className="sidebar-brand-text flex items-center justify-center">
        <img 
          className={`h-30 w-20 mt-10 ${theme === LIGHT_THEME ? 'class-for-light-theme' : 'class-for-dark-theme'}`} 
          src={pregnant} 
          alt="pregnant"
        />
      </span>
    </div>
          <span className="sidebar-brand-text">SEPOAS PATIENT</span>
        </div>
        
        <button className="sidebar-close-btn" onClick={closeSidebar}>
          <MdOutlineClose size={24} />
        </button>
      </div>
      <div className="mx-2 mb-4">
        <h4 className="text-sm info-text mx-4">{user.firstName} : {user.patientID}</h4>
      </div>
      <div className="sidebar-body">
        <div className="sidebar-menu">
          <ul className="menu-list">
            <li className="menu-item">
              <Link to="/dashboard" className={getLinkClass("/dashboard")}>
                <span className="menu-link-icon">
                  <MdOutlineGridView size={18} />
                </span>
                <span className="menu-link-text">Dashboard</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link to="/biodata" className={getLinkClass("/biodata")}>
                <span className="menu-link-icon">
                  <MdOutlineFilePresent size={20} />
                </span>
                <span className="menu-link-text">Bio Data</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link to="/triages" className={getLinkClass("/triages")}>
                <span className="menu-link-icon">
                  <FaFileWaveform size={20} />
                </span>
                <span className="menu-link-text">Triage</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-menu sidebar-menu2">
          <ul className="menu-list">
            <li className="menu-item">
              <Link
                to="/logout"
                className={getLinkClass("/logout")}
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
              >
                <span className="menu-link-icon">
                  <MdOutlineLogout size={20} />
                </span>
                <span className="menu-link-text">Logout</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
