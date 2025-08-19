import { NavLink, Link } from "react-router-dom";
import { useState } from "react";

const linkClass = ({ isActive }) =>
  `relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
    isActive
      ? "text-primary bg-primary/10 border border-primary/20 shadow-sm"
      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
  }`;

const ActiveIndicator = ({ isActive }) =>
  isActive ? (
    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full"></span>
  ) : null;

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="font-extrabold text-xl tracking-tight text-gray-900 hover:text-primary transition-colors"
          >
            SpeechFlow
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <NavLink to="/" className={linkClass} end>
              {({ isActive }) => (
                <>
                  Home
                  <ActiveIndicator isActive={isActive} />
                </>
              )}
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              {({ isActive }) => (
                <>
                  About
                  <ActiveIndicator isActive={isActive} />
                </>
              )}
            </NavLink>
            <NavLink to="/features" className={linkClass}>
              {({ isActive }) => (
                <>
                  Features
                  <ActiveIndicator isActive={isActive} />
                </>
              )}
            </NavLink>
            <NavLink to="/dashboard" className={linkClass}>
              {({ isActive }) => (
                <>
                  Dashboard
                  <ActiveIndicator isActive={isActive} />
                </>
              )}
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              {({ isActive }) => (
                <>
                  Contact
                  <ActiveIndicator isActive={isActive} />
                </>
              )}
            </NavLink>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              to="/signin"
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle mobile menu"
            >
              <svg
                className={`w-6 h-6 transition-transform duration-200 ${
                  isMobileMenuOpen ? "rotate-90" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-sm">
            <nav className="px-4 py-4 space-y-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`
                }
                onClick={closeMobileMenu}
                end
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`
                }
                onClick={closeMobileMenu}
              >
                About
              </NavLink>
              <NavLink
                to="/features"
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`
                }
                onClick={closeMobileMenu}
              >
                Features
              </NavLink>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`
                }
                onClick={closeMobileMenu}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-primary/10 border border-primary/20"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`
                }
                onClick={closeMobileMenu}
              >
                Contact
              </NavLink>

              {/* Mobile Auth Buttons */}
              <div className="pt-4 mt-4 border-t border-gray-200 space-y-2">
                <Link
                  to="/signin"
                  className="block w-full text-center bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="block w-full text-center bg-primary text-white px-4 py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Sign Up
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
