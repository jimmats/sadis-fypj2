import { Link } from "react-router-dom";
import pregnant from "../assets/images/pregnant.png";

function Planding() {
    return (
        <div className="mt-30 grow flex items-center justify-center">
        
            <div className=" text-center">
            <div className="mb-8">
            <span className="sidebar-brand-text flex items-center justify-center">
            <img className="h-30 w-20 mt-10" src={ pregnant } alt="pregnant"/>
            </span>
            <h4 className="text-4xl mb-4">Welcome</h4>
            <h4>Secure Patient Open Access System</h4>
            </div>
                <h1 className="text-4xl mb-4">Login</h1>
                <div className="flex flex-col items-center space-y-4">
                    <Link
                        to="/loginemail"
                        className="inline-block px-6 py-3 text-white primarycol rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
                    >
                        Login with Email
                    </Link>
                    <Link
                        to="/loginphone"
                        className="inline-block px-6 py-3 text-white primarycol rounded-lg shadow-md hover:bg-green-600 transition duration-300"
                    >
                        Login with Phone Number
                    </Link>
                </div>
                {/* <div className="text-center py-2 mt-6 text-gray-500">
                    <Link to={'/resetpassword'} className="underline text-black">Forgot Password</Link>
                </div>
                <div className="text-center py-2 text-gray-500">
                    Don&apos;t have an account yet? <hr />
                    <Link to={'/register'} className="underline text-black">Register now</Link>
                </div> */}
            </div>
        </div>
    );
}

export default Planding;
