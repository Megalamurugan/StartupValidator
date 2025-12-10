import React from "react";
import { FaRocket } from "react-icons/fa";

function Navbar({ user, onLogout }) {
  return (
    <nav className="bg-gray-800 shadow-lg sticky top-0 z-50 border-b border-gray-700">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-2">
          <FaRocket className="text-indigo-400 text-2xl" />
          <span className="text-xl font-bold text-indigo-400">Startup Validator</span>
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <span className="text-gray-200 font-medium">Hello, {user.name}</span>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
