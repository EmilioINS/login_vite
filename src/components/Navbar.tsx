import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Home, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="brand">
          <ShieldCheck size={28} />
          <span>AuthApp</span>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <Home size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            Inicio
          </Link>
          <Link to="/profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}>
            <User size={18} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
            {user?.name || 'Mi Perfil'}
          </Link>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.875rem' }}>
            <LogOut size={16} />
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
};
