import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Layers,
  Smartphone,
  Sparkles,
  Upload,
} from 'lucide-react';

const PREVIEW_CRITERIA = [
  { label: 'Thesis & Problem Framing', score: 90, color: 'var(--success)' },
  { label: 'Research & Source Quality', score: 84, color: 'var(--success)' },
  { label: 'Analytical Depth', score: 76, color: 'var(--warning)' },
  { label: 'Organization & Flow', score: 93, color: 'var(--success)' },
  { label: 'Citations & Style', score: 80, color: 'var(--success)' },
];

const FEATURES = [
  {
    icon: Upload,
    title: 'Dual Document Intake',
    body: 'Upload your report and grading rubric side by side on desktop, or cleanly stacked with native mobile file pickers.',
  },
  {
    icon: ClipboardCheck,
    title: 'Criterion-by-Criterion Scoring',
    body: 'Break every submission down into weighted rubric rows with concrete evidence and targeted revision tips.',
  },
  {
    icon: BarChart3,
    title: 'Fluid Charts & Summaries',
    body: 'Visual score profiles resize smoothly inside every container so labels stay sharp on phones and monitors alike.',
  },
  {
    icon: CheckCircle2,
    title: 'Actionable Revision Checklists',
    body: 'Turn feedback into touch-friendly checkboxes prioritized by high, medium, and low grade impact.',
  },
  {
    icon: Smartphone,
    title: 'True Mobile-First Layout',
    body: 'Zero horizontal scroll. Wide assessment tables automatically convert into readable stacked cards on smaller screens.',
  },
  {
    icon: Layers,
    title: 'Clean White Grid Nude Canvas',
    body: 'Warm, distraction-free editorial grid aesthetic tuned for long reading sessions and crisp WCAG AA contrast.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Upload Report & Rubric',
    body: 'Pick PDF, DOCX, TXT, MD, or spreadsheet rubric files from your device or drag them into the workspace.',
  },
  {
    num: '02',
    title: 'Review Weighted Breakdown',
    body: 'Inspect overall grade bands, criterion progress bars, and responsive score charts in one organized dashboard.',
  },
  {
    num: '03',
    title: 'Act on the Checklist',
    body: 'Work through concrete improvement items before final submission and track completed edits across sessions.',
  },
];

export function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                Mobile-First Rubric Grading
              </span>

              <h1 className="text-hero">
                Assess every report with clarity, on any screen.
              </h1>

              <p className="text-lead">
                Markaholic pairs your academic report with its grading rubric to deliver structured scores, expandable criterion feedback, and a practical revision checklist.
              </p>

              <div className="hero-actions">
                <Link to="/upload" className="btn btn-primary">
                  Start Assessment
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/dashboard" className="btn btn-secondary">
                  Explore Sample Dashboard
                </Link>
              </div>

              <div className="hero-meta">
                <span className="hero-meta__item">
                  <FileCheck2 size={16} aria-hidden="true" />
                  PDF, DOCX, TXT, MD &amp; CSV
                </span>
                <span className="hero-meta__item">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  Responsive 320px–1920px+
                </span>
              </div>
            </div>

            {/* Live Product Preview */}
            <div className="preview-shell" aria-label="Sample Markaholic assessment preview">
              <div className="preview-bar">
                <div className="preview-dots" aria-hidden="true">
                  <span className="preview-dot" />
                  <span className="preview-dot" />
                  <span className="preview-dot" />
                </div>
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-muted)' }}>
                  ENV-304 Capstone Preview
                </span>
              </div>

              <div className="preview-body">
                <div className="preview-score-row">
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Overall Score
                    </p>
                    <p className="preview-grade">84 / 100</p>
                  </div>
                  <span className="badge badge-success">Grade A- · Strong</span>
                </div>

                <div className="preview-meter-list">
                  {PREVIEW_CRITERIA.map((item) => (
                    <div key={item.label} className="meter-row">
                      <div className="meter-row__top">
                        <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.label}</span>
                        <span style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>{item.score}%</span>
                      </div>
                      <div className="meter-track" role="progressbar" aria-valuenow={item.score} aria-valuemin={0} aria-valuemax={100} aria-label={item.label}>
                        <div className="meter-fill" style={{ width: `${item.score}%`, backgroundColor: item.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: '0.875rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-nude)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--text-primary)' }}>Top revision tip:</strong>{' '}
                  Add sensitivity bands to Table 3 cost-benefit estimates and standardize APA 7th DOIs.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="section-block" aria-labelledby="features-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Built for clarity</span>
            <h2 id="features-heading" className="text-h2">
              Every tool you need from draft upload to final grade check
            </h2>
            <p className="text-lead">
              Designed from the ground up with fluid grids, accessible controls, and zero clutter across mobile, tablet, and desktop.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="feature-card">
                  <span className="icon-tile" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3 className="text-h3">{feature.title}</h3>
                  <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                    {feature.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-block" aria-labelledby="how-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Simple workflow</span>
            <h2 id="how-heading" className="text-h2">
              Three calm steps to stronger submissions
            </h2>
          </div>

          <div className="steps-grid">
            {STEPS.map((step) => (
              <article key={step.num} className="step-card">
                <span className="step-num">{step.num}</span>
                <h3 className="text-h3">{step.title}</h3>
                <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="section-block">
        <div className="container">
          <div className="cta-banner">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '58ch' }}>
              <h2 className="text-h2" style={{ color: 'var(--text-on-dark)' }}>
                Ready to review your next report?
              </h2>
              <p style={{ color: 'var(--text-on-dark-muted)', fontSize: 'var(--text-body)' }}>
                Upload a report and rubric now, or jump directly into a sample assessment dashboard to see how every screen adapts.
              </p>
            </div>
            <div className="cta-banner__actions">
              <Link to="/upload" className="btn btn-accent">
                Upload Documents
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/dashboard"
                className="btn btn-secondary"
                style={{ background: 'transparent', color: 'var(--text-on-dark)', borderColor: 'rgba(250,247,243,0.35)' }}
              >
                Explore Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
