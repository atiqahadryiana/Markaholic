import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Plus, Search, Trash2 } from 'lucide-react';
import { useAssessments } from '../context/AssessmentContext';
import { getScoreBand, getBandLabel } from '../data/assessments';

export function HistoryPage() {
  const navigate = useNavigate();
  const { assessments, setActiveAssessmentId, deleteAssessment } = useAssessments();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'strong' | 'developing'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assessments.filter((item) => {
      const band = getScoreBand(item.overallScore);
      if (filter === 'strong' && band !== 'strong') return false;
      if (filter === 'developing' && band === 'strong') return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.course.toLowerCase().includes(q) ||
        item.reportFileName.toLowerCase().includes(q)
      );
    });
  }, [assessments, query, filter]);

  const openAssessment = (id: string) => {
    setActiveAssessmentId(id);
    navigate('/dashboard');
  };

  return (
    <div className="container" style={{ paddingBottom: '2rem' }}>
      <header className="page-header">
        <div className="page-header__row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '64ch' }}>
            <span className="eyebrow">Saved Reports</span>
            <h1 className="text-h1">Assessment History</h1>
            <p className="text-lead">
              Browse past evaluations cleanly as a structured table on desktop or stacked score cards on mobile and tablet.
            </p>
          </div>
          <Link to="/upload" className="btn btn-primary">
            <Plus size={18} aria-hidden="true" />
            New Assessment
          </Link>
        </div>
      </header>

      <section className="toolbar" style={{ marginBottom: '1.25rem' }} aria-label="Filter assessments">
        <div className="toolbar-search">
          <Search size={18} className="toolbar-search__icon" aria-hidden="true" />
          <label htmlFor="history-search" className="sr-only">
            Search assessments
          </label>
          <input
            id="history-search"
            type="search"
            className="input"
            placeholder="Search by title, course, or filename…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="toolbar-filters" role="group" aria-label="Filter by score band">
          <button
            type="button"
            className={`filter-chip ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({assessments.length})
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === 'strong' ? 'is-active' : ''}`}
            onClick={() => setFilter('strong')}
          >
            Strong (80%+)
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === 'developing' ? 'is-active' : ''}`}
            onClick={() => setFilter('developing')}
          >
            Developing (&lt;80%)
          </button>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="card card-padded" style={{ textAlign: 'center', padding: '2.5rem 1.25rem' }}>
          <h2 className="text-h3">No matching assessments</h2>
          <p className="text-muted" style={{ marginTop: '0.4rem', fontSize: 'var(--text-sm)' }}>
            Try clearing your search term or upload a new report to assess.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="responsive-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Report Title</th>
                  <th>Course</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Band</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const band = getScoreBand(item.overallScore);
                  const badgeCls =
                    band === 'strong'
                      ? 'badge badge-success'
                      : band === 'developing'
                        ? 'badge badge-warning'
                        : 'badge badge-danger';
                  return (
                    <tr key={item.id}>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', maxWidth: '340px' }}>
                          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</span>
                          <span className="text-muted break-anywhere" style={{ fontSize: 'var(--text-xs)' }}>
                            {item.reportFileName}
                          </span>
                        </div>
                      </td>
                      <td style={{ whiteSpace: 'nowrap', fontSize: 'var(--text-sm)' }}>{item.course}</td>
                      <td style={{ whiteSpace: 'nowrap', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                        {item.assessedAt}
                      </td>
                      <td style={{ whiteSpace: 'nowrap', fontWeight: 700 }}>
                        {item.overallScore}/100 ({item.letterGrade})
                      </td>
                      <td>
                        <span className={badgeCls}>{getBandLabel(band)}</span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => openAssessment(item.id)}
                          >
                            View
                            <ArrowRight size={15} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger-ghost btn-icon"
                            aria-label={`Delete ${item.title}`}
                            onClick={() => deleteAssessment(item.id)}
                          >
                            <Trash2 size={17} aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Stacked Cards */}
          <div className="responsive-cards-list two-col-tablet">
            {filtered.map((item) => {
              const band = getScoreBand(item.overallScore);
              const badgeCls =
                band === 'strong'
                  ? 'badge badge-success'
                  : band === 'developing'
                    ? 'badge badge-warning'
                    : 'badge badge-danger';
              return (
                <article
                  key={item.id}
                  className="card card-padded"
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className={badgeCls}>{getBandLabel(band)}</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>
                      {item.overallScore}/100 · {item.letterGrade}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', minWidth: 0 }}>
                    <h2 className="text-h3 break-anywhere">{item.title}</h2>
                    <p className="text-secondary" style={{ fontSize: 'var(--text-sm)' }}>
                      {item.course} · {item.assessedAt}
                    </p>
                    <p className="text-muted break-anywhere" style={{ fontSize: 'var(--text-xs)' }}>
                      {item.reportFileName}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto', paddingTop: '0.25rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => openAssessment(item.id)}
                    >
                      Open Dashboard
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-icon"
                      aria-label={`Delete ${item.title}`}
                      onClick={() => deleteAssessment(item.id)}
                    >
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
