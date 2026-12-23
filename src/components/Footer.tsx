import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <Link to="/" className="brand" aria-label="Markaholic home">
              <span className="brand__mark" aria-hidden="true">
                M
                <span className="brand__dot" />
              </span>
              <span>Markaholic</span>
            </Link>
            <p className="text-secondary" style={{ maxWidth: '34ch', fontSize: 'var(--text-sm)' }}>
              Structured rubric feedback and report grading built to read effortlessly from a 320px phone to an ultrawide desk display.
            </p>
          </div>

          <div>
            <p className="footer-heading">Workspace</p>
            <ul className="footer-links">
              <li><Link to="/upload" className="footer-link">Upload Documents</Link></li>
              <li><Link to="/dashboard" className="footer-link">Assessment Dashboard</Link></li>
              <li><Link to="/history" className="footer-link">Past Assessments</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-heading">Reference</p>
            <ul className="footer-links">
              <li><Link to="/rubric" className="footer-link">Rubric Guide</Link></li>
              <li><Link to="/" className="footer-link">Overview</Link></li>
            </ul>
          </div>

          <div>
            <p className="footer-heading">Accessibility</p>
            <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
              Keyboard navigable, fluid typography, WCAG AA contrast, and touch targets sized for comfortable mobile use.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Markaholic. Mobile-first academic assessment workspace.</span>
          <span>Local preview mode — uploaded files stay in your browser.</span>
        </div>
      </div>
    </footer>
  );
}
