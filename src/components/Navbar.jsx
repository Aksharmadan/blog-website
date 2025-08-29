import React, { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="section-center flex justify-between items-center py-4">
        <div className="text-2xl font-bold">
          <a href="/" className="hover:text-pink-300 transition-colors">
            Akshar Madan
          </a>
        </div>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>
        <ul className={`md:flex items-center gap-8 ${isOpen ? "block" : "hidden"} md:block absolute md:static top-16 left-0 w-full md:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 md:bg-transparent p-4 md:p-0 transition-all duration-300`}>
          <li>
            <a href="#featured" className="block py-2 md:py-0 text-lg hover:text-pink-300 transition-colors">
              Stories
            </a>
          </li>
          <li>
            <a href="#about" className="block py-2 md:py-0 text-lg hover:text-pink-300 transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#contact" className="block py-2 md:py-0 text-lg hover:text-pink-300 transition-colors">
              Contact
            </a>
          </li>
          <li>
            <a href="https://github.com/aksharmadan" target="_blank" rel="noopener noreferrer" className="block py-2 md:py-0 text-lg hover:text-pink-300 transition-colors">
              GitHub
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/aksharmadan" target="_blank" rel="noopener noreferrer" className="block py-2 md:py-0 text-lg hover:text-pink-300 transition-colors">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;