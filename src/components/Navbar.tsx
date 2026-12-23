import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  ChevronRight,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  Upload,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', description: 'Overview & features', icon: Home },
  { to: '/dashboard', label: 'Dashboard', description: 'Scores, charts & checklist', icon: LayoutDashboard },
  { to: '/rubric', label: 'Rubric Guide', description: 'Weights & grading bands', icon: BookOpen },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="Markaholic home">
          <span className="brand__mark" aria-hidden="true">
            M
            <span className="brand__dot" />
          </span>
          <span>Markaholic</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <div className="nav-group">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <Icon size={16} aria-hidden="true" className="nav-link__icon" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <Link to="/upload" className="btn btn-primary btn-sm nav-desktop__cta">
            <Upload size={16} aria-hidden="true" />
            <span>New Assessment</span>
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav-panel ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-panel__inner">
          <nav className="mobile-nav-panel__content" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={menuOpen ? 0 : -1}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  <span className="mobile-nav-link__lead">
                    <span className="mobile-nav-link__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="mobile-nav-link__text">
                      <span className="mobile-nav-link__label">{item.label}</span>
                      <span className="mobile-nav-link__desc">{item.description}</span>
                    </span>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" style={{ flexShrink: 0, opacity: 0.6 }} />
                </NavLink>
              );
            })}
            <div className="mobile-nav-cta">
              <Link
                to="/upload"
                tabIndex={menuOpen ? 0 : -1}
                className="btn btn-primary btn-full"
              >
                <Upload size={18} aria-hidden="true" />
                <span>Start New Assessment</span>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
