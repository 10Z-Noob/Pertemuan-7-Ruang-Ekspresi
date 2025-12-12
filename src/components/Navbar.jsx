// ...existing code...
import React from 'react';

export default function Navbar() {
  const navItems = ['Home', 'About', 'Program', 'Project', 'Testimonials', 'Contact'];

  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="relative flex justify-between items-center px-6 py-2 bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center">
        <img src="src/assets/blue1.png" alt="Ruang Ekspresi Logo" className="w-10" />
        <div className="w-4" />
        <div>
          <img src="src/assets/blue2.png" alt="Ruang Ekspresi Text" className="w-17" />
        </div>
      </div>

      {/* Menu Navigasi (desktop) */}
      <ul className="hidden md:flex gap-6 ">
        {navItems.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-gray-600 text-sm font-medium hover:text-blue-500 transition-colors duration-200"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      {/* Hamburger (mobile) */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen((s) => !s)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="text-gray-600 focus:outline-none hover:text-white hover:bg-gray-400 hover:shadow-md p-2 rounded-md transition-shadow duration-150"
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu (dropdown) */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-md border-t border-gray-200 z-20">
          <ul className="flex flex-col p-4 gap-2">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-700 text-sm font-medium py-2 px-2 hover:text-blue-500 hover:bg-gray-50 rounded transition-colors duration-150"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};
// ...existing code...