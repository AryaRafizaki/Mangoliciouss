import React from "react";
import { NavLink } from "react-router-dom";

export default function HeaderGuest() {
  return (
    <header className="w-full flex items-center justify-between px-8 py-6 text-pink-600 bg-pink-100 shadow-md fixed top-0 left-0 z-10">

      {/* Kiri - Menu Navigasi */}
      <nav className="space-x-6 hidden md:flex text-sm font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-pink-600 font-bold" : "hover:text-pink-400"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/Shop"
          className={({ isActive }) =>
            isActive ? "text-pink-600 font-bold" : "hover:text-pink-400"
          }
        >
          Produk
        </NavLink>
        <NavLink
          to="/About"
          className={({ isActive }) =>
            isActive ? "text-pink-600 font-bold" : "hover:text-pink-400"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/About"
          className={({ isActive }) =>
            isActive ? "text-pink-600 font-bold" : "hover:text-pink-400"
          }
        >
          Ulasan
        </NavLink>
      </nav>

      {/* Tengah - Nama Brand */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <h1 className="text-2xl md:text-3xl font-bold text-pink-500 tracking-wide">
          Lababy World<span className="text-yellow-500"> & Gift</span>
        </h1>
      </div>

      {/* Kanan - Tombol */}
      <div className="space-x-3 hidden md:flex">
        <NavLink to="/login">
          <button className="bg-pink-400 hover:bg-pink-500 text-white text-sm font-semibold px-4 py-2 rounded-full">Login</button>
        </NavLink>
        <NavLink to="/register">
          <button className="bg-pink-400 hover:bg-pink-500 text-white text-sm font-semibold px-4 py-2 rounded-full">
            Register
          </button>
        </NavLink>
      </div>
    </header>
  );
}
