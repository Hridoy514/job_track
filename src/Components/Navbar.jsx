import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase.init";
import { signOut } from "firebase/auth";
import { toast } from "react-toastify";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/HowItWorks" },
    { name: "Companies", path: "/companies" },
    { name: "Career Resources", path: "/career" },
    { name: "Top Employers", path: "/TopEmployers" },
    { name: "About Us", path: "/aboutUs" },
  ];

  const handleLogout = async () => {
    await signOut(auth);
    toast("Logout successfull");
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between relative">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600 z-10">
          Job<span className="text-black">Track</span>
        </Link>

        {/* Center nav links (desktop) */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 space-x-6">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right side (auth-aware) */}
        <div className="hidden md:flex items-center space-x-4 z-10">
          {!user ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-blue-600"
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-blue-600"
                }
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <img
                src={
                  user.photoURL ||
                  "https://i.ibb.co.com/B2Rctwb3/undraw-finance-guy-avatar-vhop.png"
                }
                alt="profile"
                className="w-8 h-8 rounded-full cursor-pointer border-2 border-blue-500"
                onClick={() => navigate("/profile")}
              />
              <button
                onClick={handleLogout}
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile menu icon */}
        <button
          className="md:hidden text-2xl text-gray-700 z-10"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 shadow-md">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-blue-600"
                }
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}

            {!user ? (
              <>
                <NavLink to="/login" onClick={() => setIsOpen(false)}>
                  Login
                </NavLink>
                <NavLink to="/register" onClick={() => setIsOpen(false)}>
                  Register
                </NavLink>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    navigate("/profile");
                    setIsOpen(false);
                  }}
                  className="text-left text-gray-700 hover:text-blue-600"
                >
                  My Profile
                </button>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="text-left text-gray-700 hover:text-blue-600"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
