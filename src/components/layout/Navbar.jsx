import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, Map, Award, LayoutDashboard, Menu, X, ShieldAlert } from 'lucide-react';
import Button from '../ui/Button';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Report Issue', path: '/report', icon: <AlertTriangle size={18} /> },
    { name: 'District Map', path: '/map', icon: <Map size={18} /> },
    { name: 'Rewards', path: '/rewards', icon: <Award size={18} /> },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo">
          <ShieldAlert className="logo-icon" size={24} />
          <span className="logo-text">CivicLens</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu desktop-only">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        <div className="navbar-actions desktop-only">
          <Link to="/auth">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/auth">
            <Button variant="primary">Join CivicLens</Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle mobile-only" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`nav-link mobile ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
          <div className="mobile-menu-actions">
            <Link to="/auth" onClick={() => setIsOpen(false)}>
              <Button variant="outline" fullWidth>Sign In</Button>
            </Link>
            <Link to="/auth" onClick={() => setIsOpen(false)}>
              <Button variant="primary" fullWidth>Join CivicLens</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
