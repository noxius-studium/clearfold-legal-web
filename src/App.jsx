import { Routes, Route, Link } from 'react-router-dom';
import Layout from './Layout.jsx';
import Privacy from './pages/Privacy.jsx';
import ThemePacks from './pages/ThemePacks.jsx';

function Home() {
  return (
    <Layout>
      <h1>Clear Fold — Legal</h1>
      <p className="meta">Policies for the Clear Fold Android app and its theme packs.</p>
      <ul className="cards">
        <li>
          <Link to="/privacy">
            <strong>Clear Fold — Privacy Policy</strong>
            <span>Main application, package <code>com.clearfold.app</code>.</span>
          </Link>
        </li>
        <li>
          <Link to="/theme-packs">
            <strong>Theme Packs — Privacy Policy</strong>
            <span>Companion apps, packages <code>com.clearfold.app.theme.*</code>.</span>
          </Link>
        </li>
      </ul>
    </Layout>
  );
}

function NotFound() {
  return (
    <Layout>
      <h1>Page not found</h1>
      <p className="meta">
        That page does not exist. <Link to="/">Back to the legal index</Link>.
      </p>
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/theme-packs" element={<ThemePacks />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
