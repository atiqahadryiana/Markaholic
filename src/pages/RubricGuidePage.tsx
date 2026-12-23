import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { RUBRIC_GUIDE } from '../data/assessments';

const WEIGHT_DATA = [
  { name: 'Thesis & Framing', value: 20, color: '#1f1c19' },
  { name: 'Research Quality', value: 25, color: '#b85638' },
  { name: 'Analytical Depth', value: 25, color: '#1f6b4a' },
  { name: 'Organization', value: 15, color: '#b87a14' },
  { name: 'Citations & Style', value: 15, color: '#585049' },
];

export function RubricGuidePage() {
  return (
    <div className="container" style={{ paddingBottom: '2rem' }}>
      <header className="page-header">
        <div className="page-header__row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '64ch' }}>
            <span className="eyebrow">Grading Standards</span>
            <h1 className="text-h1">Standard Rubric Guide</h1>
            <p className="text-lead">
              Understand how Markaholic weights criteria and distinguishes Strong, Developing, and Needs Focus submissions.
            </p>
          </div>
          <Link to="/upload" className="btn btn-primary">
            Assess Your Report
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Weight Chart + Summary */}
      <section className="charts-grid" style={{ marginBottom: '1.5rem' }} aria-label="Rubric weights overview">
        <article className="card card-padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <h2 className="text-h3">Criterion Weighting (100%)</h2>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
            Research evidence and analytical depth account for half of the total score, paired with clear argumentation, structure, and citation rigor.
          </p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>
            {WEIGHT_DATA.map((item) => (
              <li
                key={item.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  fontSize: 'var(--text-sm)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 4,
                      background: item.color,
                      flexShrink: 0,
                    }}
                  />
                  {item.name}
                </span>
                <strong>{item.value}%</strong>
              </li>
            ))}
          </ul>
        </article>

        <article className="card card-padded">
          <h2 className="text-h3" style={{ marginBottom: '0.5rem' }}>
            Weight Distribution
          </h2>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={WEIGHT_DATA}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="52%"
                  outerRadius="80%"
                  paddingAngle={2}
                >
                  {WEIGHT_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Weight']}
                  contentStyle={{
                    borderRadius: 10,
                    border: '1px solid #e8dfd4',
                    background: '#ffffff',
                    fontSize: 13,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      {/* Desktop Table */}
      <div className="responsive-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Criterion</th>
              <th>Weight</th>
              <th>Strong (80–100%)</th>
              <th>Developing (65–79%)</th>
              <th>Needs Focus (&lt;65%)</th>
            </tr>
          </thead>
          <tbody>
            {RUBRIC_GUIDE.map((row) => (
              <tr key={row.name}>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', maxWidth: '220px' }}>
                    <strong>{row.name}</strong>
                    <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                      {row.focus}
                    </span>
                  </div>
                </td>
                <td style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{row.weight}</td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{row.strongDescriptor}</td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{row.developingDescriptor}</td>
                <td style={{ fontSize: 'var(--text-sm)' }}>{row.needsWorkDescriptor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Stacked Cards */}
      <div className="responsive-cards-list">
        {RUBRIC_GUIDE.map((row) => (
          <article
            key={row.name}
            className="card card-padded"
            style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h2 className="text-h3">{row.name}</h2>
              <span className="badge badge-info">Weight {row.weight}</span>
            </div>
            <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
              {row.focus}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: 'var(--text-sm)' }}>
              <div style={{ padding: '0.65rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--success-bg)', border: '1px solid var(--success-border)' }}>
                <strong style={{ color: 'var(--success)' }}>Strong (80–100%):</strong> {row.strongDescriptor}
              </div>
              <div style={{ padding: '0.65rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--warning-bg)', border: '1px solid var(--warning-border)' }}>
                <strong style={{ color: 'var(--warning)' }}>Developing (65–79%):</strong> {row.developingDescriptor}
              </div>
              <div style={{ padding: '0.65rem 0.8rem', borderRadius: 'var(--radius-sm)', background: 'var(--danger-bg)', border: '1px solid var(--danger-border)' }}>
                <strong style={{ color: 'var(--danger)' }}>Needs Focus (&lt;65%):</strong> {row.needsWorkDescriptor}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
