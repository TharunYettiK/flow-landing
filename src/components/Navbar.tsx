import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from "react-router-dom";

interface DropdownItem {
  label: string;
  href?: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavItem[] = [
    {
      label: 'Platform',
      dropdown: [
        { label: 'Multi-Agent Architecture', href: '/multi-agent' },
        { label: 'Workflow Builder', href: '/workflow-builder' },
        { label: 'Language Intelligence', href: '/language-intelligence' },
        // { label: 'Omnichannel Communication', href: '#' },
        // { label: 'EHR & Systems Integration', href: '#' }
      ]
    },
    {
      label: 'Solutions',
      dropdown: [
        { label: 'Trust SocialProof', href: '/trust-social-proof' },
        // { label: 'Specialty Clinics', href: '#' },
        // { label: 'Patient Access Centers', href: '#' }
      ]
    },
    {
      label: 'Resources',
      dropdown: [
        { label: 'Case Studies', href: '#' },
        { label: 'Documentation', href: '#' },
        { label: 'Blog', href: '#' }
      ]
    }
  ];

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  return (
    <nav id="navbar-section" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
      ? 'bg-gradient-to-r from-[#F9F6F4]/50 to-[#FFE8D6]/50 shadow-lg backdrop-blur-sm'
      : 'bg-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/">
            <div className="text-2xl font-bold text-[#8B5A2B] tracking-tight">
              Flow
            </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <div
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => {
                    // Add a small delay before closing
                    setTimeout(() => setActiveDropdown(null), 100);
                  }}
                  className="relative"
                >
                  <button
                    className="flex items-center text-[#8B5A2B] hover:text-[#9CAF88] transition-colors duration-200 font-medium"
                    onClick={() => handleDropdownToggle(item.label)}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        className={`ml-1 h-4 w-4 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-0 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                    >
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.label}
                          to={dropdownItem.href || '#'}
                          className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#F9F6F4] hover:text-[#8B5A2B] transition-colors duration-200"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-[#8B5A2B] hover:text-[#9CAF88] transition-colors duration-200 font-medium">
              Login
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#9CAF88] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#8B9A77] transition-colors duration-200"
            >
              Experience Live Demo
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#8B5A2B] hover:text-[#9CAF88] transition-colors duration-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 py-4"
          >
            {navItems.map((item) => (
              <div key={item.label} className="py-2">
                <button
                  className="flex items-center justify-between w-full px-4 py-2 text-[#8B5A2B] hover:bg-[#F9F6F4] transition-colors duration-200"
                  onClick={() => handleDropdownToggle(item.label)}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''
                        }`}
                    />
                  )}
                </button>

                {item.dropdown && activeDropdown === item.label && (
                  <div className="mt-2 pl-8 space-y-1">
                    {item.dropdown.map((dropdownItem) => (
                      <a
                        key={dropdownItem.label}
                        href={dropdownItem.href}
                        className="block py-2 text-sm text-gray-600 hover:text-[#8B5A2B] transition-colors duration-200"
                      >
                        {dropdownItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="border-t border-gray-100 mt-4 pt-4 px-4 space-y-3">
              <button className="block w-full text-left text-[#8B5A2B] font-medium">
                Login
              </button>
              <button className="w-full bg-[#9CAF88] text-white py-2 rounded-lg font-medium hover:bg-[#8B9A77] transition-colors duration-200">
                Experience Live Demo
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};