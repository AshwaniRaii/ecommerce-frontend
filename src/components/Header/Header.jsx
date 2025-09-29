import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-900">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center gap-8 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className={({ isActive }) =>`block ${isActive ? "dark:text-red-600" : "text-white"}`}
          href="#">
          Home
        </NavLink>

        <div className="flex flex-1 items-center justify-end md:justify-between">
          <nav aria-label="Global" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <NavLink
                  to="/add-product"
                  className={({isActive}) => `${isActive ? "dark:text-red-600" : "text-white"}`}
                  href="#"
                >
                  Add Product
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/update-product"
                  className={({isActive})=> `${isActive ? "dark:text-red-600" : "text-white"}`}
                  href="#"
                >
                  Update Product
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <div className="sm:flex sm:gap-4">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `className="block rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium ${
                    isActive ? "text-red-800" : "text-white"
                  } transition hover:bg-teal-700 dark:hover:bg-teal-500`
                }
                href="#"
              >
                Login
              </NavLink>

              <NavLink 
                to="/register"
                className={({isActive}) => `hidden rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium transition sm:block dark:bg-gray-800  ${isActive ? "dark:text-red-600" : "text-white"}`}
                href="#"
              >
                Register
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
