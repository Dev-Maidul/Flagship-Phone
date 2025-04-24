import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { IoMdCart } from "react-icons/io";
import { FaBookmark } from "react-icons/fa";
import { CartContext } from "../providers/Context";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  console.log(cart);
  return (
    <div className="navbar bg-base-100 shadow-sm max-w-screen 2xl mx-auto px-8 md:px-12 lg:px-16 xl:px-24">
      <div className="navbar-start p-0">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className=" cursor-pointer menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-indigo-600" : ""
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "text-indigo-600" : ""
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  isActive ? "text-indigo-600" : ""
                }
              >
                <FaBookmark size={20} />
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  isActive ? "text-indigo-600" : ""
                }
              >
                <IoMdCart size={20} />
                <p>{cart.length}</p>
              </NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className="font-bold text-xl">
          FlagshipFaceOff
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex"></div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "text-indigo-600" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "text-indigo-600" : "")}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/favorites"
              className={({ isActive }) => (isActive ? "text-indigo-600" : "")}
            >
              <FaBookmark size={20} />
            </NavLink>
          </li>
          {/* <li className="relative">
            <NavLink
              to="/cart"
              className={({ isActive }) => (isActive ? "text-indigo-600" : "")}
            >
              <IoMdCart size={20} />
              <p>{cart.length}</p>
            </NavLink>
          </li> */}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
