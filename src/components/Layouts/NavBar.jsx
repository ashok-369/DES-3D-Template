import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import DESLogo from "../../../assets/DES_LOGO.png"

const NavBar = () => {
  const linkClass = "text-neutral-200 hover:text-white px-3 py-2 rounded-md text-sm font-medium";
  const activeClass = "bg-neutral-700 text-white";
  const navigate = useNavigate()
  return (
    <nav className="bg-neutral-900  p-4 shadow-md">

      <ul className="flex space-x-4 justify-center">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? `${linkClass} ${activeClass}` : linkClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? `${linkClass} ${activeClass}` : linkClass}>
            About
          </NavLink>
        </li>
        
        <img
          src={DESLogo}
          alt="DES Logo"
          onClick={() => navigate("/")}
          className="h-10 w-10 cursor-pointer transition-transform duration-300 hover:scale-105"
        />
        <li>
          <NavLink to="/services" className={({ isActive }) => isActive ? `${linkClass} ${activeClass}` : linkClass}>
            Services
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? `${linkClass} ${activeClass}` : linkClass}>
            Contact
          </NavLink>
        </li>
      </ul>
      
    </nav>
  );
};

export default NavBar;
