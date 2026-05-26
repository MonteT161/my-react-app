import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { to: '/', label: 'Главная' },
    { to: '/about', label: 'Обо мне' },
    { to: '/portfolio', label: 'Портфолио' },
    { to: '/contacts', label: 'Контакты' },
  ];

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">Lens & Light</Link>
        <nav className={`nav ${menuOpen ? 'nav_open' : ''}`}>
          {navLinks.map(link => (
            <NavLink key={link.to} to={link.to} className="nav__link" onClick={() => setMenuOpen(false)}>
              {({ isActive }) => <span className={isActive ? 'active' : ''}>{link.label}</span>}
            </NavLink>
          ))}
        </nav>
        <button className="burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}