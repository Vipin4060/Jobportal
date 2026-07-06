import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-t-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold ">CareerConnect</h2>
            <p className="text-sm">© 2026 CareerConnect. All rights reserved.</p>
          </div>

          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href="https://linkedin.com"
              className="hover:text-gray-400"
              aria-label="Linkedin"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M19 0h-14C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76  0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zM7 19H4V9h3v10zM5.5  7.5C4.67 7.5 4 6.83 4 6s.67-1.5 1.5-1.5S7 
                    5.17 7 6s-.67 1.5-1.5 1.5zM20 
                    19h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 
                    0-2.16 1.46-2.16 2.97V19h-3V9h2.88v1.37h.04c.4-.75 
                   1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 
                   4.56V19z"
                />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              className="hover:text-pink-500"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M7.75 2C4.68 2 2 4.68 2 7.75v8.5C2 19.32 4.68 22 7.75 
      22h8.5C19.32 22 22 19.32 22 16.25v-8.5C22 4.68 19.32 
      2 16.25 2h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm6.5-1.25a1.25 
      1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM12 9a3 3 0 100 6 3 
      3 0 000-6z"
                />
              </svg>
            </a>

            <a
              href="https://facebook.com"
              className="hover:text-blue-600"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 
      12c0 5 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.5 
      1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 
      0-1.63.77-1.63 1.56v1.87h2.77l-.44 
      2.89h-2.33v6.99C18.34 21.13 22 17 22 12z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
