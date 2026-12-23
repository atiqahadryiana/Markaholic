import { Link } from 'react-router-dom';
import { Github, Linkedin } from 'lucide-react';

const GITHUB_URL = 'https://github.com/atiqahadryiana';
const LINKEDIN_URL = 'www.linkedin.com/in/sitinuratiqahadryiana';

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
              <li><Link to="/privacy" className="footer-link">Privacy Note</Link></li>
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
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem 1.25rem' }}>
            <span>© 2026 Markaholic. All rights reserved.</span>
            <Link to="/privacy" className="footer-link" style={{ minHeight: '44px', fontSize: 'var(--text-sm)' }}>
              Privacy Note
            </Link>
          </div>
          <div className="footer-socials" aria-label="Social links">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={19} aria-hidden="true" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Linkedin size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
