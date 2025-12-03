// import React, { use } from "react";
// import { Link, NavLink } from "react-router";
// import { AuthContext } from "../Provider/AuthProvider";
// import { toast, ToastContainer } from "react-toastify";

// const Navbar = () => {
//   const { user, logOut } = use(AuthContext);

//   const handleLogOut = () => {
//     logOut()
//       .then(() => {
//         toast("You Logged out seccessfully");
//       })
//       .catch((error) => {
//         toast(error);
//       });
//   };

//   const getNavLinkClass = ({ isActive }) =>
//     `font-semibold px-4 py-2 rounded-lg transition duration-200 ${
//       isActive
//         ? "text-teal-700 bg-teal-100 hover:bg-teal-200"
//         : "text-gray-600 hover:text-teal-600 hover:bg-gray-100"
//     }`;

//   const links = (
//     <>
//       <li>
//         <NavLink to="/" className={getNavLinkClass}>
//           Home
//         </NavLink>
//       </li>
//       <li>
//         <NavLink to="/services" className={getNavLinkClass}>
//           Services
//         </NavLink>
//       </li>
//       <li>
//         <NavLink to="/myprofile" className={getNavLinkClass}>
//           My Profile
//         </NavLink>
//       </li>
//     </>
//   );

//   return (
//     <div className="navbar bg-white shadow-lg sticky top-0 z-50 px-4 md:px-8">
//       <div className="navbar-start">
//         <div className="dropdown">
//           <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M4 6h16M4 12h8m-8 6h16"
//               />
//             </svg>
//           </div>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content bg-white rounded-box z-[99] mt-3 w-52 p-2 shadow-xl space-y-2"
//           >
//             {links}
//           </ul>
//         </div>
//         <Link
//           to="/"
//           className="text-2xl font-extrabold text-teal-700 hover:text-teal-800 transition duration-300"
//         >
//           PetCarePro
//         </Link>
//       </div>

//       <div className="navbar-center hidden lg:flex">
//         <ul className="menu menu-horizontal px-1 space-x-2">{links}</ul>
//       </div>

//       <div className="navbar-end">
//         {user ? (
//           <div className="flex items-center space-x-4">
//             <div className="relative group cursor-pointer">
//               <img
//                 referrerPolicy="no-referrer"
//                 className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-500 transition-transform duration-300 group-hover:scale-105"
//                 src={user?.photoURL || "https://via.placeholder.com/150?text=P"}
//                 alt={user?.displayName || "User"}
//               />
//               <span className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-gray-800 text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-lg">
//                 {user?.displayName || "User"}
//               </span>
//             </div>

//             <button
//               className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition duration-300 cursor-pointer"
//               type="button"
//               onClick={handleLogOut}
//             >
//               LogOut
//             </button>
//           </div>
//         ) : (
//           <div className="flex space-x-3">
//             <Link
//               to="/login"
//               className="px-4 py-2 text-sm font-semibold bg-teal-600 text-white rounded-lg shadow-md hover:bg-teal-700 transition duration-300 cursor-pointer"
//             >
//               Login
//             </Link>
//             <Link
//               to="/register"
//               className="hidden sm:inline-block px-4 py-2 text-sm font-semibold bg-gray-200 text-gray-700 rounded-lg shadow-md hover:bg-gray-300 transition duration-300 cursor-pointer"
//             >
//               Register
//             </Link>
//           </div>
//         )}
//       </div>
//       <ToastContainer />
//     </div>
//   );
// };

// export default Navbar;

import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { toast, ToastContainer } from "react-toastify";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);

  // ... (handleLogOut and getNavLinkClass remain the same)
  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast("You Logged out seccessfully");
      })
      .catch((error) => {
        toast(error);
      });
  };

  const getNavLinkClass = ({ isActive }) =>
    `font-semibold px-4 py-2 rounded-lg transition duration-200 ${
      isActive
        ? "text-teal-700 bg-teal-100 hover:bg-teal-200"
        : "text-gray-600 hover:text-teal-600 hover:bg-gray-100"
    }`;

  const links = (
    <>
      <li>
        <NavLink to="/" className={getNavLinkClass}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/services" className={getNavLinkClass}>
          Services
        </NavLink>
      </li>
      <li>
        <NavLink to="/faq" className={getNavLinkClass}>
          Faq
        </NavLink>
      </li>
      <li>
        <NavLink to="/contact" className={getNavLinkClass}>
          Contact
        </NavLink>
      </li>
      {user && (
        <li>
          <NavLink to="/myprofile" className={getNavLinkClass}>
            My Profile
          </NavLink>
        </li>
      )}
    </>
  );

  return (
    <div className="bg-white shadow-lg sticky top-0 z-50">
      {" "}
      {/* Outer container for full-width background */}
      {/* The key change is here: 
        Replaced lg:max-w-7xl with lg:max-w-[1310px] 
        (1280px + 30px = 1310px) 
      */}
      <div className="navbar lg:max-w-[1310px] lg:mx-auto px-4 md:px-8">
        <div className="navbar-start">
          <div className="dropdown">
            {/* ... (Dropdown content remains the same) */}
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white rounded-box z-[99] mt-3 w-52 p-2 shadow-xl space-y-2"
            >
              {links}
            </ul>
          </div>
          <Link
            to="/"
            className="text-2xl font-extrabold text-teal-700 hover:text-teal-800 transition duration-300"
          >
            PetCarePro
          </Link>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 space-x-2">{links}</ul>
        </div>

        <div className="navbar-end">
          {/* ... (User/Login/Logout content remains the same) */}
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="relative group cursor-pointer">
                <img
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-500 transition-transform duration-300 group-hover:scale-105"
                  src={
                    user?.photoURL || "https://via.placeholder.com/150?text=P"
                  }
                  alt={user?.displayName || "User"}
                />
                <span className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-gray-800 text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-lg">
                  {user?.displayName || "User"}
                </span>
              </div>

              <button
                className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition duration-300 cursor-pointer"
                type="button"
                onClick={handleLogOut}
              >
                LogOut
              </button>
            </div>
          ) : (
            <div className="flex space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold bg-teal-600 text-white rounded-lg shadow-md hover:bg-teal-700 transition duration-300 cursor-pointer"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hidden sm:inline-block px-4 py-2 text-sm font-semibold bg-gray-200 text-gray-700 rounded-lg shadow-md hover:bg-gray-300 transition duration-300 cursor-pointer"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Navbar;
