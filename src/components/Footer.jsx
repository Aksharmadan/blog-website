import React from "react";

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8">
      <div className="section-center grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-4">Akshar Madan</h3>
          <p className="text-gray-200">
            Passionate about creating innovative web experiences and exploring new technologies.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#featured" className="hover:text-pink-300 transition-colors">
                Featured Stories
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-pink-300 transition-colors">
                About Me
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-pink-300 transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Connect</h3>
          <ul className="space-y-2">
            <li>
              <a href="https://github.com/aksharmadan" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/aksharmadan" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:aksharmadan000@gmail.com" className="hover:text-pink-300 transition-colors">
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-8 text-center text-gray-300">
        <p>&copy; {new Date().getFullYear()} Akshar Madan. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;