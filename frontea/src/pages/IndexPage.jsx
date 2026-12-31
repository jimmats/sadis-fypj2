// import axios from "axios";
// import React from "react";
// import { Link } from "react-router-dom";
// import {useCurrentUser} from '../hooks/useCurrentUser';



function IndexPage(){


    return (
        <div className="mt-8 grid gap-x-6 gap-y-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <div className="bg-gray-500 mb-2 rounded-2xl flex">
              Doctor
                <img className="rounded-2xl object-cover aspect-square" src={'http://localhost:3000/public/uploads/hw.png'} />
            </div>
            <div className="bg-gray-500 mb-2 rounded-2xl flex">
                Patient
                <img className="rounded-2xl object-cover aspect-square" src={'http://localhost:3000/public/uploads/preg.png'} />
            </div>
            <div className="bg-gray-500 mb-2 rounded-2xl flex">
                Admin
                <img className="rounded-2xl object-cover aspect-square" src={'http://localhost:3000/public/uploads/ad.png'} />
            </div>
        </div>
    );

}
export default IndexPage;