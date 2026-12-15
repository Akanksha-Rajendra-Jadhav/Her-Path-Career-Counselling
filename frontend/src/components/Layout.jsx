import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/Auth.jsx';
import { api } from '../api/index.js';
import { SITE } from '../config/site.js';

export const Logo = () => (
  <Link to="/" className="logo" aria-label="Her Path home">
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="var(--ink)" /><path d="M7 23 L14 9 L18.5 17 L21.5 12.5 L26 23Z" fill="var(--sun)" /></svg>
    <span>Her Path</span>
  </Link>
);

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <header className="topbar">
        <div className="bar">
          <Logo />
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
          <nav className={open ? 'nav open' : 'nav'} onClick={close}>
            <NavLink to="/careers">Careers</NavLink>
            <NavLink to="/courses">Courses</NavLink>
            <NavLink to="/learn-at-home">Learn at Home</NavLink>
            <NavLink to="/business">Business</NavLink>
            <NavLink to="/stories">Stories</NavLink>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/events">Events</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            {user?.role === 'ADMIN' ? <NavLink to="/admin">Admin</NavLink> : user && <NavLink to="/dashboard">Dashboard</NavLink>}
            {user ? (
              <button className="btn ghost small" onClick={() => { logout(); nav('/'); }}>Log out</button>
            ) : (
              <><NavLink to="/login">Log in</NavLink><Link className="btn small" to="/register">Get started</Link></>
            )}
          </nav>
        </div>
      </header>
      {api.mode === 'demo' && <div className="demo-banner">Demo mode: everything you enter is saved only in this browser.</div>}
      <main>{children}</main>
      <footer className="footer">
        <div className="bar foot-grid">
          <div><Logo /><p className="muted">{SITE.tagline}.</p></div>
          <div><h4>Explore</h4><Link to="/careers">Career options</Link><Link to="/courses">Courses</Link><Link to="/learn-at-home">Learn at home</Link><Link to="/business">Start a business</Link><Link to="/stories">Success stories</Link></div>
          <div><h4>Support</h4><Link to="/assessment">Career assessment</Link><Link to="/counsellors">Counsellors</Link><Link to="/events">Events</Link><Link to="/resources">Resources</Link></div>
          <div><h4>Her Path</h4><Link to="/about">About</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
        </div>
        <p className="bar copy muted">© {new Date().getFullYear()} {SITE.name}. Scheme and course details change, so please confirm them on official websites.</p>
      </footer>
    </>
  );
}
