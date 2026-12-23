import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAssessments } from '../context/AssessmentContext';
import { ScoreBand, getBandLabel } from '../data/assessments';

type DashSection = 'overview' | 'rubric' | 'checklist';

function bandBadgeClass(band: ScoreBand): string {
  if (band === 'strong') return 'badge badge-success';
  if (band === 'developing') return 'badge badge-warning';
  return 'badge badge-danger';
}

function bandBarColor(band: ScoreBand): string {
  if (band === 'strong') return '#1f6b4a';
  if (band === 'developing') return '#b87a14';
  return '#a3333d';
}

function priorityBadgeClass(priority: 'high' | 'medium' | 'low'): string {
  if (priority === 'high') return 'badge badge-danger';
  if (priority === 'medium') return 'badge badge-warning';
  return 'badge badge-neutral';
}

export function DashboardPage() {
  const { activeAssessment, assessments, setActiveAssessmentId, toggleChecklistItem } =
    useAssessments();

  const [section, setSection] = useState<DashSection>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => ({
    [activeAssessment.criteria[0]?.id ?? '']: true,
  }));

  const chartData = useMemo(
    () =>
      activeAssessment.criteria.map((c) => {
        const pct = Math.round((c.score / c.maxScore) * 100);
        const shortName = c.name.split(' ')[0];
        return {
          name: shortName,
          fullName: c.name,
          percent: pct,
          band: c.band,
          scoreLabel: `${c.score}/${c.maxScore}`,
        };
      }),
    [activeAssessment]
  );

  const completedCount = activeAssessment.checklist.filter((item) => item.completed).length;
  const strongCount = activeAssessment.criteria.filter((c) => c.band === 'strong').length;
  const checklistPct =
    activeAssessment.checklist.length > 0
      ? Math.round((completedCount / activeAssessment.checklist.length) * 100)
      : 0;

  const toggleCriterion = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navItems: { id: DashSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'rubric', label: 'Rubric Breakdown', icon: ClipboardCheck },
    { id: 'checklist', label: 'Revision Checklist', icon: CheckSquare },
  ];

  return (
    <div className="container-wide">
      <div className={`dashboard-shell ${sidebarCollapsed ? 'is-collapsed' : ''}`}>
        {/* Desktop Sidebar */}
        <aside className="dash-sidebar" aria-label="Dashboard sections">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            {!sidebarCollapsed && (
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                Assessment
              </span>
            )}
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              onClick={() => setSidebarCollapsed((prev) => !prev)}
            >
              {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
          </div>

          <nav className="dash-sidebar__nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`dash-nav-btn ${section === item.id ? 'is-active' : ''}`}
                  onClick={() => setSection(item.id)}
                  title={item.label}
                >
                  <Icon size={18} aria-hidden="true" style={{ flexShrink: 0 }} />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>

          {!sidebarCollapsed && (
            <div style={{ marginTop: '0.5rem', paddingTop: '0.875rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <label htmlFor="dash-assessment-select" className="field-label" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                Switch submission
              </label>
              <select
                id="dash-assessment-select"
                className="select"
                style={{ fontSize: 'var(--text-sm)' }}
                value={activeAssessment.id}
                onChange={(e) => setActiveAssessmentId(e.target.value)}
              >
                {assessments.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title.length > 32 ? `${item.title.slice(0, 32)}…` : item.title}
                  </option>
                ))}
              </select>

              <Link to="/upload" className="btn btn-primary btn-sm btn-full">
                <Plus size={16} aria-hidden="true" />
                New Assessment
              </Link>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <div className="dash-main">
          {/* Header Card */}
          <header className="card card-padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                <span className="badge badge-info">{activeAssessment.course}</span>
                <span className="badge badge-neutral">{activeAssessment.academicLevel}</span>
              </div>
              <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                Assessed {activeAssessment.assessedAt}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <h1 className="text-h2 break-anywhere">{activeAssessment.title}</h1>
              <p className="text-secondary" style={{ maxWidth: '72ch', fontSize: 'var(--text-sm)' }}>
                {activeAssessment.summary}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              <span className="break-anywhere">
                <strong>Report:</strong> {activeAssessment.reportFileName}
              </span>
              <span className="break-anywhere">
                <strong>Rubric:</strong> {activeAssessment.rubricFileName}
              </span>
            </div>
          </header>

          {/* Compact Mobile / Tablet Section Switcher */}
          <div className="dash-mobile-bar" role="tablist" aria-label="Dashboard sections">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={section === item.id}
                  className={`dash-pill ${section === item.id ? 'is-active' : ''}`}
                  onClick={() => setSection(item.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* KPI Score Overview Grid */}
          <section className="kpi-grid" aria-label="Score summary metrics">
            <article className="kpi-card">
              <span className="kpi-label">Overall Score</span>
              <p className="kpi-value">{activeAssessment.overallScore} / 100</p>
              <span className="kpi-sub">Letter grade {activeAssessment.letterGrade}</span>
            </article>

            <article className="kpi-card">
              <span className="kpi-label">Strong Criteria</span>
              <p className="kpi-value">
                {strongCount} / {activeAssessment.criteria.length}
              </p>
              <span className="kpi-sub">Scoring 80% or higher</span>
            </article>

            <article className="kpi-card">
              <span className="kpi-label">Checklist Progress</span>
              <p className="kpi-value">{checklistPct}%</p>
              <span className="kpi-sub">
                {completedCount} of {activeAssessment.checklist.length} edits completed
              </span>
            </article>

            <article className="kpi-card">
              <span className="kpi-label">Estimated Length</span>
              <p className="kpi-value">{activeAssessment.wordCount.toLocaleString()}</p>
              <span className="kpi-sub">Words analyzed</span>
            </article>
          </section>

          {/* Overview Charts */}
          {section === 'overview' && (
            <section className="charts-grid" aria-label="Score visualizations">
              <article className="card card-padded">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <BarChart3 size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <h2 className="text-h3">Criterion Performance (%)</h2>
                </div>
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 8, left: -18, bottom: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e8dfd4" vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: '#585049', fontSize: 12 }} axisLine={{ stroke: '#d4c6b7' }} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: '#6e655c', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        formatter={(value) => [`${value}%`, 'Score']}
                        contentStyle={{
                          borderRadius: 10,
                          border: '1px solid #e8dfd4',
                          background: '#ffffff',
                          fontSize: 13,
                        }}
                      />
                      <Bar dataKey="percent" radius={[8, 8, 0, 0]} maxBarSize={52}>
                        {chartData.map((entry) => (
                          <Cell key={entry.fullName} fill={bandBarColor(entry.band)} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </article>

              <article className="card card-padded">
                <h2 className="text-h3" style={{ marginBottom: '0.75rem' }}>
                  Balanced Profile
                </h2>
                <div className="chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={chartData} outerRadius="68%">
                      <PolarGrid stroke="#e8dfd4" />
                      <PolarAngleAxis dataKey="name" tick={{ fill: '#585049', fontSize: 11 }} />
                      <Radar
                        name="Score %"
                        dataKey="percent"
                        stroke="#b85638"
                        fill="#b85638"
                        fillOpacity={0.22}
                        strokeWidth={2}
                      />
                      <Tooltip
                        formatter={(value) => [`${value}%`, 'Score']}
                        contentStyle={{
                          borderRadius: 10,
                          border: '1px solid #e8dfd4',
                          background: '#ffffff',
                          fontSize: 13,
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </article>
            </section>
          )}

          {/* Expandable Rubric Criteria (shown in Overview & Rubric tabs) */}
          {(section === 'overview' || section === 'rubric') && (
            <section aria-labelledby="rubric-breakdown-heading" style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <h2 id="rubric-breakdown-heading" className="text-h2">
                  Rubric Breakdown
                </h2>
                <span className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                  Tap any criterion to inspect evidence &amp; feedback
                </span>
              </div>

              <div className="criteria-list">
                {activeAssessment.criteria.map((criterion) => {
                  const pct = Math.round((criterion.score / criterion.maxScore) * 100);
                  const isOpen = !!expandedIds[criterion.id];
                  return (
                    <article key={criterion.id} className="criterion-card">
                      <button
                        type="button"
                        className="criterion-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleCriterion(criterion.id)}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', minWidth: 0 }}>
                          <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>
                            {criterion.name}
                          </span>
                          <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                            {criterion.category} · Weight {criterion.weight}%
                          </span>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.625rem' }}>
                          <span className={bandBadgeClass(criterion.band)}>
                            {getBandLabel(criterion.band)}
                          </span>
                          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                            {criterion.score}/{criterion.maxScore} ({pct}%)
                          </span>
                          {isOpen ? (
                            <ChevronUp size={18} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                          ) : (
                            <ChevronDown size={18} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="criterion-panel">
                          <div className="meter-track" aria-hidden="true">
                            <div
                              className="meter-fill"
                              style={{ width: `${pct}%`, backgroundColor: bandBarColor(criterion.band) }}
                            />
                          </div>

                          <p className="text-primary" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                            <strong>Assessment:</strong> {criterion.summary}
                          </p>
                          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                            <strong>Evidence noted:</strong> {criterion.evidence}
                          </p>
                          <div
                            style={{
                              padding: '0.75rem 0.9rem',
                              borderRadius: 'var(--radius-md)',
                              background: 'var(--bg-surface)',
                              border: '1px solid var(--border-subtle)',
                              fontSize: 'var(--text-sm)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <strong>Recommendation:</strong> {criterion.recommendation}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Touch-Friendly Improvement Checklist (shown in Overview & Checklist tabs) */}
          {(section === 'overview' || section === 'checklist') && (
            <section aria-labelledby="checklist-heading" style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                <h2 id="checklist-heading" className="text-h2">
                  Improvement Checklist
                </h2>
                <span className="badge badge-neutral">
                  {completedCount}/{activeAssessment.checklist.length} done
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {activeAssessment.checklist.map((item) => (
                  <label
                    key={item.id}
                    className={`checklist-item ${item.completed ? 'is-done' : ''}`}
                  >
                    <input
                      type="checkbox"
                      className="checklist-checkbox"
                      checked={item.completed}
                      onChange={() => toggleChecklistItem(activeAssessment.id, item.id)}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', minWidth: 0, flex: 1 }}>
                      <span
                        style={{
                          fontSize: 'var(--text-sm)',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                          textDecoration: item.completed ? 'line-through' : 'none',
                        }}
                      >
                        {item.text}
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                        <span className={priorityBadgeClass(item.priority)}>
                          {item.priority} priority
                        </span>
                        <span className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                          {item.criterion}
                        </span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
