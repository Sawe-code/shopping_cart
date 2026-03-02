import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 max-w-6xl mx-auto bg-white sticky top-0 z-10 shadow-md">
      <h1 className="sm:text-xl md:text-2xl lg:text-3xl font-extrabold tracking-wide text-red-600">
        <Link to="/">Shopping Cart</Link>
      </h1>
      <ul className="flex justify-end items-center gap-4 lg:space-x-8">
        <li>
          <Link to="/" className="hover:underline hover:text-red-600 text-xl font-bold active:text-blue-500 transition duration-200">Home</Link>
        </li>
        <li>
          <Link to="/cart" className="hover:underline hover:text-red-600 text-xl font-bold active:text-blue-500 transition duration-200">Cart</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
