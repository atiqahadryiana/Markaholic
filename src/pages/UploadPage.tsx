import { DragEvent, FormEvent, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useAssessments } from '../context/AssessmentContext';
import { formatFileSize, generateAssessment } from '../utils/analyzer';

interface UploadCardProps {
  id: string;
  title: string;
  subtitle: string;
  accept: string;
  formatsLabel: string;
  file: File | null;
  icon: 'report' | 'rubric';
  onSelect: (file: File | null) => void;
}

function DocumentUploadCard({
  id,
  title,
  subtitle,
  accept,
  formatsLabel,
  file,
  icon,
  onSelect,
}: UploadCardProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) onSelect(dropped);
  };

  const openPicker = () => {
    inputRef.current?.click();
  };

  const Icon = icon === 'report' ? FileText : ClipboardList;

  return (
    <section className="upload-card" aria-labelledby={`${id}-heading`}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        <span className="icon-tile" aria-hidden="true">
          <Icon size={22} />
        </span>
        <div style={{ minWidth: 0 }}>
          <h2 id={`${id}-heading`} className="text-h3">
            {title}
          </h2>
          <p className="text-secondary" style={{ fontSize: 'var(--text-sm)', marginTop: '0.15rem' }}>
            {subtitle}
          </p>
        </div>
      </div>

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        className="sr-only"
        onChange={(event) => {
          const picked = event.target.files?.[0] ?? null;
          onSelect(picked);
          event.target.value = '';
        }}
      />

      <div
        className={`dropzone ${dragging ? 'is-dragging' : ''} ${file ? 'is-filled' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        {!file ? (
          <>
            <UploadCloud size={34} style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', maxWidth: '34ch' }}>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                Drag &amp; drop your file here
              </p>
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                Or use the button below to browse from your phone or computer.
              </p>
            </div>

            <button type="button" className="btn btn-secondary" onClick={openPicker}>
              Choose File
            </button>

            <p className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
              Supported: {formatsLabel}
            </p>
          </>
        ) : (
          <div className="file-summary">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Ready to assess
              </span>
            </div>

            <div style={{ minWidth: 0 }}>
              <p className="file-summary__name">{file.name}</p>
              <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginTop: '0.2rem' }}>
                {formatFileSize(file.size)} · {file.type || 'Document file'}
              </p>
            </div>

            <div className="file-summary__actions">
              <button type="button" className="btn btn-secondary btn-sm" onClick={openPicker}>
                Replace File
              </button>
              <button
                type="button"
                className="btn btn-danger-ghost btn-sm"
                onClick={() => onSelect(null)}
              >
                <Trash2 size={16} aria-hidden="true" />
                Remove
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function UploadPage() {
  const navigate = useNavigate();
  const { addAssessment } = useAssessments();

  const [reportFile, setReportFile] = useState<File | null>(null);
  const [rubricFile, setRubricFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadSamplePair = () => {
    const sampleReport = new File(
      [
        'Renewable Microgrids for Coastal Island Communities\n\nAbstract: This report evaluates solar-battery hybrid microgrids across three island municipalities, comparing capital cost, storm resilience, and diesel offset over a 15-year lifecycle.',
      ],
      'Coastal_Island_Microgrids_Final_Report_With_Very_Long_Descriptive_Filename_2026.md',
      { type: 'text/markdown' }
    );
    const sampleRubric = new File(
      [
        'Thesis & Problem Framing (20%)\nResearch & Source Quality (25%)\nAnalytical Depth (25%)\nOrganization & Flow (15%)\nCitations & Style (15%)',
      ],
      'ENG310_Energy_Systems_Rubric.txt',
      { type: 'text/plain' }
    );
    setReportFile(sampleReport);
    setRubricFile(sampleRubric);
    setError('');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!reportFile || !rubricFile) {
      setError('Please upload both a report document and a rubric document before running the assessment.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const record = await generateAssessment({
        reportFile,
        rubricFile,
        title: '',
        course: '',
        academicLevel: 'Undergraduate (Year 3)',
        notes: '',
      });
      addAssessment(record);
      navigate('/dashboard');
    } catch {
      setError('Something went wrong while preparing the preview assessment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '2rem' }}>
      <header className="page-header">
        <div className="page-header__row">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '64ch' }}>
            <span className="eyebrow">Document Intake</span>
            <h1 className="text-h1">Upload report &amp; rubric</h1>
            <p className="text-lead">
              Pair your draft report with its grading rubric. On mobile, tap either card to pick files directly from your device storage.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={loadSamplePair}>
            <Sparkles size={16} aria-hidden="true" />
            Load Sample Files
          </button>
        </div>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} noValidate>
        {/* Two-column on tablet/desktop, stacked on mobile */}
        <div className="upload-grid">
          <DocumentUploadCard
            id="report-file-input"
            title="Report Document"
            subtitle="The essay, capstone, lab report, or case study to evaluate."
            accept=".pdf,.doc,.docx,.txt,.md"
            formatsLabel="PDF, DOC, DOCX, TXT, MD"
            file={reportFile}
            icon="report"
            onSelect={(file) => {
              setReportFile(file);
              if (error) setError('');
            }}
          />

          <DocumentUploadCard
            id="rubric-file-input"
            title="Grading Rubric"
            subtitle="Criteria weights, performance bands, or course marking sheet."
            accept=".pdf,.doc,.docx,.txt,.md,.csv,.xlsx,.xls"
            formatsLabel="PDF, DOCX, XLSX, CSV, TXT, MD"
            file={rubricFile}
            icon="rubric"
            onSelect={(file) => {
              setRubricFile(file);
              if (error) setError('');
            }}
          />
        </div>

        {error && (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.625rem',
              padding: '0.875rem 1rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--danger-bg)',
              border: '1px solid var(--danger-border)',
              color: 'var(--danger)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
            }}
          >
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="upload-submit-bar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
              {reportFile && rubricFile
                ? 'Both documents attached — ready to run preview assessment'
                : 'Attach both a report and a rubric to continue'}
            </p>
            <p className="text-muted" style={{ fontSize: 'var(--text-xs)' }}>
              Preview analysis runs locally in your browser. No files leave your device.
            </p>
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Generating Assessment…' : 'Run Assessment'}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
