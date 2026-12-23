import { Link } from 'react-router-dom';
import { Github, Linkedin, ShieldCheck } from 'lucide-react';

const GITHUB_URL = 'https://github.com/atiqahadryiana';
const LINKEDIN_URL = 'https://www.linkedin.com/in/your-linkedin-profile';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-layout">
          <div className="footer-brand-col">
            <Link to="/" className="brand" aria-label="Markaholic home">
              <span className="brand__mark" aria-hidden="true">
                M
                <span className="brand__dot" />
              </span>
              <span>Markaholic</span>
            </Link>
            <p className="footer-tagline">
              Structured rubric feedback and report grading built to read effortlessly on any screen.
            </p>
            <div className="footer-socials" aria-label="Social links">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer-nav-cols">
            <div>
              <p className="footer-heading">Workspace</p>
              <ul className="footer-links">
                <li><Link to="/" className="footer-link">Home</Link></li>
                <li><Link to="/upload" className="footer-link">Upload Documents</Link></li>
                <li><Link to="/dashboard" className="footer-link">Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <p className="footer-heading">Reference</p>
              <ul className="footer-links">
                <li><Link to="/rubric" className="footer-link">Rubric Guide</Link></li>
                <li><Link to="/privacy" className="footer-link">Privacy Note</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Markaholic. All rights reserved.</span>
          <span className="badge badge-neutral">
            <ShieldCheck size={14} aria-hidden="true" />
            Local preview · No history saved
          </span>
        </div>
      </div>
    </footer>
  );
}
