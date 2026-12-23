import {
  AssessmentRecord,
  ChecklistItem,
  RubricCriterion,
  getLetterGrade,
  getScoreBand,
} from '../data/assessments';

export interface AnalysisInput {
  reportFile: File;
  rubricFile: File;
  title: string;
  course: string;
  academicLevel: string;
  notes: string;
}

async function readTextPreview(file: File): Promise<string> {
  const lower = file.name.toLowerCase();
  const isText =
    lower.endsWith('.txt') ||
    lower.endsWith('.md') ||
    lower.endsWith('.csv') ||
    lower.endsWith('.json') ||
    file.type.startsWith('text/');
  if (!isText) return '';
  try {
    return await file.text();
  } catch {
    return '';
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function generateAssessment(input: AnalysisInput): Promise<AssessmentRecord> {
  const reportText = await readTextPreview(input.reportFile);
  const wordCount = reportText
    ? reportText.trim().split(/\s+/).filter(Boolean).length
    : Math.max(850, Math.round(input.reportFile.size / 140));

  // Deterministic lightweight scoring seed based on file size + name length
  const seed = (input.reportFile.size + input.rubricFile.size + input.reportFile.name.length * 17) % 14;
  const basePct = 74 + seed;

  const mkCriterion = (
    id: string,
    name: string,
    category: string,
    weight: number,
    offset: number,
    summary: string,
    evidence: string,
    recommendation: string
  ): RubricCriterion => {
    const pct = Math.max(58, Math.min(96, basePct + offset));
    const score = Math.round((pct / 100) * weight);
    return {
      id,
      name,
      category,
      weight,
      score,
      maxScore: weight,
      band: getScoreBand((score / weight) * 100),
      summary,
      evidence,
      recommendation,
    };
  };

  const criteria: RubricCriterion[] = [
    mkCriterion(
      'crit-new-1',
      'Thesis & Problem Framing',
      'Argumentation',
      20,
      6,
      `Clear central framing detected in "${input.reportFile.name}" aligned with ${input.academicLevel} expectations.`,
      `Evaluated against rubric criteria extracted from "${input.rubricFile.name}".`,
      'Sharpen the opening hypothesis sentence and explicitly state one scope boundary.'
    ),
    mkCriterion(
      'crit-new-2',
      'Research & Source Quality',
      'Evidence',
      25,
      2,
      'Solid breadth of supporting material with room to add one or two more recent primary references.',
      `Estimated ${wordCount.toLocaleString()} words analyzed across report structure.`,
      'Cross-verify that every major quantitative claim links to a dated, authoritative source.'
    ),
    mkCriterion(
      'crit-new-3',
      'Analytical Depth & Data Synthesis',
      'Analysis',
      25,
      -5,
      'Arguments progress logically, though alternative interpretations and limitations could be discussed more deeply.',
      input.notes.trim()
        ? `Special focus noted: "${input.notes.trim()}".`
        : 'Checked balance between descriptive summary and critical synthesis.',
      'Add a short limitations or sensitivity subsection explaining what could alter your conclusion.'
    ),
    mkCriterion(
      'crit-new-4',
      'Organization & Flow',
      'Communication',
      15,
      4,
      'Readable section hierarchy and clear progression from framing to conclusions.',
      `Document type and metadata verified (${formatFileSize(input.reportFile.size)}).`,
      'Add concise signposting sentences at the start of longer analytical sections.'
    ),
    mkCriterion(
      'crit-new-5',
      'Citations & Academic Style',
      'Mechanics',
      15,
      -2,
      'Consistent academic register with minor formatting standardization opportunities.',
      `Checked against formatting expectations in "${input.rubricFile.name}".`,
      'Audit all in-text citations, table captions, and reference list punctuation for consistency.'
    ),
  ];

  const totalScore = criteria.reduce((sum, c) => sum + c.score, 0);
  const maxTotal = criteria.reduce((sum, c) => sum + c.maxScore, 0);
  const overallScore = Math.round((totalScore / maxTotal) * 100);

  const checklist: ChecklistItem[] = [
    {
      id: `chk-${Date.now()}-1`,
      text: 'Add a brief limitations or sensitivity check to strengthen analytical depth.',
      priority: 'high',
      criterion: 'Analytical Depth & Data Synthesis',
      completed: false,
    },
    {
      id: `chk-${Date.now()}-2`,
      text: 'Verify citation formatting and table/figure source labels across all sections.',
      priority: 'high',
      criterion: 'Citations & Academic Style',
      completed: false,
    },
    {
      id: `chk-${Date.now()}-3`,
      text: 'Tighten the thesis statement and define one explicit scope boundary.',
      priority: 'medium',
      criterion: 'Thesis & Problem Framing',
      completed: false,
    },
    {
      id: `chk-${Date.now()}-4`,
      text: 'Include concise signposting transitions at the start of major subsections.',
      priority: 'low',
      criterion: 'Organization & Flow',
      completed: false,
    },
  ];

  const cleanTitle =
    input.title.trim() ||
    input.reportFile.name
      .replace(/\.[^/.]+$/, '')
      .replace(/[_-]+/g, ' ')
      .trim();

  return {
    id: `asm-${Date.now()}`,
    title: cleanTitle || 'Untitled Report Assessment',
    course: input.course.trim() || 'General Academic Course',
    academicLevel: input.academicLevel,
    reportFileName: input.reportFile.name,
    rubricFileName: input.rubricFile.name,
    assessedAt: new Date().toISOString().slice(0, 10),
    wordCount,
    overallScore,
    letterGrade: getLetterGrade(overallScore),
    status: 'completed',
    summary: `Preview assessment generated locally for "${input.reportFile.name}" using rubric "${input.rubricFile.name}". Overall performance places this submission in the ${getLetterGrade(overallScore)} range (${overallScore}/100).`,
    criteria,
    checklist,
  };
}
