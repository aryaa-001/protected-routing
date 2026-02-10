import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useProtected } from "../Context/userContext";

const Navigation = () => {
  const {authUser } = useProtected();

 const navigate = useNavigate()

  const baseClasses =
    "flex items-center justify-between px-4 py-2 rounded-md text-sm font-medium transition-colors";

  const activeClasses = "bg-indigo-50 text-indigo-600 border border-indigo-200";

  const inactiveClasses =
    "text-gray-700 hover:bg-gray-100 hover:text-indigo-600";

  return (
    <nav className="flex h-full flex-col gap-2 bg-white p-3 border border-gray-300">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
        }
      >
        About
      </NavLink>

      <button
        onClick={() => {
          localStorage.removeItem("authUser");
          navigate("/login", { replace: true });
        }}
        className="
    mt-auto
    flex items-center gap-2
    px-4 py-2
    cursor-pointer
    rounded-md
    text-sm font-medium
    border
    text-red-600
    hover:bg-red-50
    hover:text-red-700
    transition-colors
  "
      >
        Logout
      </button>
    </nav>
  );
};

export default Navigation;
