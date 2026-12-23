import { Link } from 'react-router-dom';
import { ArrowLeft, Database, EyeOff, ShieldCheck, Trash2 } from 'lucide-react';

const PRIVACY_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Your documents stay on your device',
    body: 'Reports and grading rubrics selected in the Upload workspace are read locally inside your browser for preview assessment. They are not uploaded to an external server or stored in the cloud.',
  },
  {
    icon: Database,
    title: 'No saved history',
    body: 'Markaholic does not save assessment history to localStorage, cookies, or any database. Everything exists only in memory for your current tab and clears as soon as you refresh or close the page.',
  },
  {
    icon: EyeOff,
    title: 'No tracking or ad cookies',
    body: 'Markaholic does not use third-party analytics trackers, advertising pixels, or cross-site cookies.',
  },
  {
    icon: Trash2,
    title: 'Full control over your data',
    body: 'You can delete any individual assessment from the History page, or clear your browser’s site data to remove every locally saved record immediately.',
  },
];

export function PrivacyPage() {
  return (
    <div className="container" style={{ paddingBottom: '2.5rem' }}>
      <header className="page-header">
        <div className="page-header__row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '64ch' }}>
            <span className="eyebrow">Privacy Note</span>
            <h1 className="text-h1">How Markaholic handles your data</h1>
            <p className="text-lead">
              A concise, plain-language summary of what happens when you upload reports and use the assessment workspace.
            </p>
          </div>
          <Link to="/" className="btn btn-secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </header>

      <section className="features-grid" aria-label="Privacy commitments" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' }}>
        {PRIVACY_POINTS.map((point) => {
          const Icon = point.icon;
          return (
            <article key={point.title} className="feature-card">
              <span className="icon-tile" aria-hidden="true">
                <Icon size={22} />
              </span>
              <h2 className="text-h3">{point.title}</h2>
              <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                {point.body}
              </p>
            </article>
          );
        })}
      </section>

      <section
        className="card card-padded"
        style={{
          marginTop: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
          maxWidth: '72ch',
        }}
        aria-labelledby="privacy-preview-note"
      >
        <h2 id="privacy-preview-note" className="text-h3">
          Preview Mode Notice
        </h2>
        <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
          Markaholic currently operates in local preview mode. If a backend grading service is connected in a future version, this note will be updated before any files are transmitted off your device.
        </p>
        <p className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
          Last updated: December 2026
        </p>
      </section>
    </div>
  );
}
