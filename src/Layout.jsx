import { Link, NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="shell">
      <header className="top">
        <Link to="/" className="brand">Clear Fold</Link>
        <nav>
          <NavLink to="/privacy" className={({ isActive }) => (isActive ? 'on' : '')}>
            App privacy
          </NavLink>
          <NavLink
            to="/theme-packs"
            className={({ isActive }) => (isActive ? 'on' : '')}
          >
            Theme packs
          </NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <p>
          Clear Fold is an independent Android application. These pages are static
          documents and cannot be edited by visitors.
        </p>
      </footer>
    </div>
  );
}
