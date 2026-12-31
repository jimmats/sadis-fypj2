import { Link, Outlet } from "react-router-dom";
import pregnant from '../assets/images/pregnant.png';

function Layout() {
  return (
    <div className="py-4 px-8 flex flex-col min-h-screen">
      <div className="grow flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <span className="sidebar-brand-text flex items-center justify-center">
              <img className="h-30 w-20 mt-2" src={pregnant} alt="pregnant" />
            </span>
            <h4 className="text-4xl mb-4">Welcome Admin</h4>
            <h4>Secure Patient Open Access System</h4>
          </div>
          <h1 className="text-4xl mb-4">Login</h1>
          <div className="flex flex-col items-center space-y-4">
            <Link
              to="/login"
              className="inline-block px-6 py-3 text-white primarycol rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default Layout;
