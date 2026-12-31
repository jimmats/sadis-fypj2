import { useContext, useEffect, useRef, useCallback } from "react";
// import { ThemeContext } from "../../context/ThemeContext";
// import { LIGHT_THEME } from "../../constants/themeConstants";
// import LogoBlue from "../../assets/images/logo_blue.svg";
// import LogoWhite from "../../assets/images/logo_white.svg";
import doctor from "../../assets/images/doctor.jpeg";
import {
  MdOutlineAccessAlarm,
  MdOutlineClose,
  MdOutlineGridView,
  MdOutlineGroupAdd,
  MdOutlineLogout
  
} from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.scss";
import { SidebarContext } from "../../context/SidebarContext";
// import { FaUserDoctor } from "react-icons/fa6";
import { UserContext } from "../../UserContext";

const Sidebar = () => {
  // const { theme } = useContext(ThemeContext);
  const { isSidebarOpen, closeSidebar } = useContext(SidebarContext);
  const navbarRef = useRef(null);
  const location = useLocation();
  const { user } = useContext(UserContext);

  // console.log("SidebarContext values:", { isSidebarOpen, closeSidebar });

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

  return (
    <nav
      className={`sidebar ${isSidebarOpen ? "sidebar-show" : ""}`}
      ref={navbarRef}
    >
      <div className="sidebar-top">
        <div className="sidebar-brand">
          {/* <img src={theme === LIGHT_THEME ? LogoBlue : LogoWhite} alt="" /> */}
          {/* <span className="sidebar-brand-text">BEPOAS ADMIN</span> */}
          {/* fronte/src/assets/images/doctor.jpeg */}
          <span className="sidebar-brand-text">
          <img className="h-20 w-20 relative" src={ doctor } alt="doct"/>
          {user && <h3>{user.username}</h3>}
          </span>
        </div>
        <button className="sidebar-close-btn" onClick={closeSidebar}>
          <MdOutlineClose size={24} />
        </button>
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
              <Link to="/patient" className={getLinkClass("/patient")}>
                <span className="menu-link-icon">
                  <MdOutlineGroupAdd size={20} />
                </span>
                <span className="menu-link-text">Patients</span>
              </Link>
            </li>
            <li className="menu-item">
              <Link to="/reminders" className={getLinkClass("/reminders")}>
                <span className="menu-link-icon">
                  <MdOutlineAccessAlarm size={20} />
                </span>
                <span className="menu-link-text">Reminders</span>
              </Link>
            </li>
            {/* <li className="menu-item">
              <Link to="/doctor" className={getLinkClass("/doctor")}>
                <span className="menu-link-icon">
                  <FaUserDoctor size={20} />
                </span>
                <span className="menu-link-text">Doctors</span>
              </Link>
            </li> */}
            {/* <li className="menu-item">
              <Link to="/emergency" className={getLinkClass("/messages")}>
                <span className="menu-link-icon">
                  <MdOutlineMessage size={18} />
                </span>
                <span className="menu-link-text">Emergency</span>
              </Link>
            </li> */}
            {/* <li className="menu-item">
              <Link to="/statistics" className={getLinkClass("/statistics")}>
                <span className="menu-link-icon">
                  <MdOutlineBarChart size={20} />
                </span>
                <span className="menu-link-text">Statistics</span>
              </Link>
            </li> */}
            {/* <li className="menu-item">
              <Link to="/payment" className={getLinkClass("/payment")}>
                <span className="menu-link-icon">
                  <MdOutlineAttachMoney size={20} />
                </span>
                <span className="menu-link-text">Payment</span>
              </Link>
            </li> */}
            {/* <li className="menu-item">
              <Link to="/transactions" className={getLinkClass("/transactions")}>
                <span className="menu-link-icon">
                  <MdOutlineCurrencyExchange size={18} />
                </span>
                <span className="menu-link-text">Transactions</span>
              </Link>
            </li> */}
          </ul>
        </div>

        <div className="sidebar-menu sidebar-menu2">
          <ul className="menu-list">
            {/* <li className="menu-item">
              <Link to="/settings" className={getLinkClass("/settings")}>
                <span className="menu-link-icon">
                  <MdOutlineSettings size={20} />
                </span>
                <span className="menu-link-text">Settings</span>
              </Link>
            </li> */}
            <li className="menu-item">
              <Link to="/logout" className={getLinkClass("/logout")}>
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
