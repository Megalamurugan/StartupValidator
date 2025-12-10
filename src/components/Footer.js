import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 shadow-inner mt-10">
      <div className="container mx-auto text-center py-4 text-gray-400">
        &copy; {new Date().getFullYear()} Startup Validator. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
