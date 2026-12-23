export type ScoreBand = 'strong' | 'developing' | 'needs_work';

export interface RubricCriterion {
  id: string;
  name: string;
  category: string;
  weight: number;
  score: number;
  maxScore: number;
  band: ScoreBand;
  summary: string;
  evidence: string;
  recommendation: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  priority: 'high' | 'medium' | 'low';
  criterion: string;
  completed: boolean;
}

export interface AssessmentRecord {
  id: string;
  title: string;
  course: string;
  academicLevel: string;
  reportFileName: string;
  rubricFileName: string;
  assessedAt: string;
  wordCount: number;
  overallScore: number;
  letterGrade: string;
  status: 'completed' | 'reviewed';
  summary: string;
  criteria: RubricCriterion[];
  checklist: ChecklistItem[];
}

export function getScoreBand(percentage: number): ScoreBand {
  if (percentage >= 80) return 'strong';
  if (percentage >= 65) return 'developing';
  return 'needs_work';
}

export function getBandLabel(band: ScoreBand): string {
  switch (band) {
    case 'strong':
      return 'Strong';
    case 'developing':
      return 'Developing';
    case 'needs_work':
      return 'Needs Focus';
  }
}

export function getLetterGrade(score: number): string {
  if (score >= 90) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 80) return 'A-';
  if (score >= 75) return 'B+';
  if (score >= 70) return 'B';
  if (score >= 65) return 'B-';
  if (score >= 60) return 'C+';
  return 'C';
}

export const INITIAL_ASSESSMENTS: AssessmentRecord[] = [
  {
    id: 'asm-urban-heat-2026',
    title: 'Urban Heat Island Mitigation Strategies in Southeast Asian Cities',
    course: 'ENV-304 Sustainable Urban Systems',
    academicLevel: 'Undergraduate (Year 3)',
    reportFileName: 'Urban_Heat_Island_Mitigation_Final_Report_v3.pdf',
    rubricFileName: 'ENV304_Capstone_Grading_Rubric_2026.docx',
    assessedAt: '2026-12-19',
    wordCount: 3420,
    overallScore: 84,
    letterGrade: 'A-',
    status: 'completed',
    summary:
      'Well-structured empirical report with strong comparative case studies across Singapore, Bangkok, and Kuala Lumpur. Quantitative cost-benefit modeling and citation consistency can be sharpened to move this paper into the A+ tier.',
    criteria: [
      {
        id: 'crit-thesis',
        name: 'Thesis & Problem Framing',
        category: 'Argumentation',
        weight: 20,
        score: 18,
        maxScore: 20,
        band: 'strong',
        summary: 'Clear, testable thesis connecting passive cooling corridors with measurable peak-load electricity savings.',
        evidence: 'Section 1.2 establishes baseline surface temperature differentials (+3.4°C to +5.1°C) before framing three policy hypotheses.',
        recommendation: 'Add a concise scope boundary note specifying which climate zones and informal settlement typologies are excluded.',
      },
      {
        id: 'crit-evidence',
        name: 'Research & Source Quality',
        category: 'Evidence',
        weight: 25,
        score: 21,
        maxScore: 25,
        band: 'strong',
        summary: 'Broad peer-reviewed literature base with 24 credible sources spanning urban climatology and municipal policy.',
        evidence: 'Sections 2.1–2.4 triangulate Landsat thermal data with IPCC AR6 regional projections.',
        recommendation: 'Incorporate at least two post-2024 municipal cooling audits from Bangkok or Jakarta to strengthen currency.',
      },
      {
        id: 'crit-analysis',
        name: 'Analytical Depth & Data Synthesis',
        category: 'Analysis',
        weight: 25,
        score: 19,
        maxScore: 25,
        band: 'developing',
        summary: 'Solid comparative matrix, though financial payback estimates rely on static tariff assumptions.',
        evidence: 'Table 3 compares green roof retrofit costs per m² without sensitivity bands for maintenance or water scarcity.',
        recommendation: 'Run a low/base/high sensitivity check on maintenance expenses and energy tariffs to fortify policy recommendations.',
      },
      {
        id: 'crit-structure',
        name: 'Organization & Flow',
        category: 'Communication',
        weight: 15,
        score: 14,
        maxScore: 15,
        band: 'strong',
        summary: 'Logical section progression with clear signposting, executive summary, and readable visual callouts.',
        evidence: 'Headings align directly with the three core research questions introduced in the abstract.',
        recommendation: 'Trim two overly dense paragraphs in Section 4.1 into shorter thematic blocks with sub-bullets.',
      },
      {
        id: 'crit-citations',
        name: 'Citations & Academic Style',
        category: 'Mechanics',
        weight: 15,
        score: 12,
        maxScore: 15,
        band: 'developing',
        summary: 'Generally clean APA 7th formatting with minor inconsistencies in government report DOIs and table captions.',
        evidence: 'References 9, 14, and 19 omit retrieval URLs or use inconsistent publication date formatting.',
        recommendation: 'Standardize all government whitepaper entries to APA 7th and ensure every figure has a numbered source line.',
      },
    ],
    checklist: [
      {
        id: 'chk-1',
        text: 'Add a sensitivity range (low / base / high) to Table 3 green roof payback estimates.',
        priority: 'high',
        criterion: 'Analytical Depth & Data Synthesis',
        completed: false,
      },
      {
        id: 'chk-2',
        text: 'Standardize APA 7th formatting on references 9, 14, and 19 and add missing DOIs.',
        priority: 'high',
        criterion: 'Citations & Academic Style',
        completed: false,
      },
      {
        id: 'chk-3',
        text: 'Insert a brief scope boundary paragraph in Section 1.2 covering informal settlements.',
        priority: 'medium',
        criterion: 'Thesis & Problem Framing',
        completed: true,
      },
      {
        id: 'chk-4',
        text: 'Cite two recent (2024–2026) municipal heat action plans for Bangkok or Jakarta.',
        priority: 'medium',
        criterion: 'Research & Source Quality',
        completed: false,
      },
      {
        id: 'chk-5',
        text: 'Split the two 240+ word paragraphs in Section 4.1 for smoother readability.',
        priority: 'low',
        criterion: 'Organization & Flow',
        completed: true,
      },
    ],
  },
  {
    id: 'asm-ai-triage-2026',
    title: 'Evaluating Bias in Automated Clinical Triage Models',
    course: 'CS-412 Ethics in Machine Learning',
    academicLevel: 'Undergraduate (Year 4)',
    reportFileName: 'Clinical_Triage_Bias_Audit_Draft2.pdf',
    rubricFileName: 'CS412_Research_Paper_Rubric.pdf',
    assessedAt: '2026-12-14',
    wordCount: 4180,
    overallScore: 76,
    letterGrade: 'B+',
    status: 'reviewed',
    summary:
      'Compelling problem statement and reproducible fairness metrics. Strengthen the baseline comparison section and clarify dataset limitations to boost analytical rigor.',
    criteria: [
      {
        id: 'crit-a1',
        name: 'Thesis & Problem Framing',
        category: 'Argumentation',
        weight: 20,
        score: 17,
        maxScore: 20,
        band: 'strong',
        summary: 'Sharp articulation of false-negative risk disparities across rural vs. urban hospital cohorts.',
        evidence: 'Opening vignette grounds algorithmic bias in real triage delay outcomes.',
        recommendation: 'State the primary fairness definition chosen (equalized odds vs. calibration) earlier in the intro.',
      },
      {
        id: 'crit-a2',
        name: 'Research & Source Quality',
        category: 'Evidence',
        weight: 25,
        score: 19,
        maxScore: 25,
        band: 'developing',
        summary: 'Strong seminal papers included, though newer clinical validation guidelines are absent.',
        evidence: 'References heavily favor 2019–2021 studies.',
        recommendation: 'Add recent FDA/WHO AI-in-health evaluation frameworks.',
      },
      {
        id: 'crit-a3',
        name: 'Analytical Depth & Data Synthesis',
        category: 'Analysis',
        weight: 25,
        score: 16,
        maxScore: 25,
        band: 'needs_work',
        summary: 'Subgroup metrics are computed accurately, but root causes of label shift are under-explored.',
        evidence: 'Section 3.3 reports disparity numbers without confidence intervals.',
        recommendation: 'Include 95% bootstrap confidence intervals and discuss historical access bias in labels.',
      },
      {
        id: 'crit-a4',
        name: 'Organization & Flow',
        category: 'Communication',
        weight: 15,
        score: 12,
        maxScore: 15,
        band: 'strong',
        summary: 'Clean IMRaD layout with easy-to-follow section numbering.',
        evidence: 'Abstract maps clearly to Methods, Results, and Discussion.',
        recommendation: 'Move the glossary of fairness metrics into a compact summary box in Section 2.',
      },
      {
        id: 'crit-a5',
        name: 'Citations & Academic Style',
        category: 'Mechanics',
        weight: 15,
        score: 12,
        maxScore: 15,
        band: 'developing',
        summary: 'Consistent IEEE style with minor equation labeling gaps.',
        evidence: 'Equations 2 and 4 are referenced in prose as "the formula above".',
        recommendation: 'Cross-reference equations by number throughout Section 3.',
      },
    ],
    checklist: [
      {
        id: 'chk-a1',
        text: 'Add 95% confidence intervals to all subgroup disparity tables.',
        priority: 'high',
        criterion: 'Analytical Depth & Data Synthesis',
        completed: false,
      },
      {
        id: 'chk-a2',
        text: 'Reference WHO/FDA clinical AI validation frameworks in the literature review.',
        priority: 'medium',
        criterion: 'Research & Source Quality',
        completed: false,
      },
      {
        id: 'chk-a3',
        text: 'Replace "the formula above" with explicit equation numbers.',
        priority: 'low',
        criterion: 'Citations & Academic Style',
        completed: true,
      },
    ],
  },
  {
    id: 'asm-supply-chain-2026',
    title: 'Cold-Chain Resilience for Regional Pharmaceutical Distribution',
    course: 'BUS-220 Operations Strategy',
    academicLevel: 'Postgraduate / Masters',
    reportFileName: 'Pharma_Cold_Chain_Resilience_Case.docx',
    rubricFileName: 'BUS220_Executive_Case_Rubric.xlsx',
    assessedAt: '2026-12-08',
    wordCount: 2890,
    overallScore: 91,
    letterGrade: 'A+',
    status: 'completed',
    summary:
      'Executive-ready case analysis combining IoT excursion logs with practical route redundancy modeling. Clear prioritization matrix and crisp writing throughout.',
    criteria: [
      {
        id: 'crit-s1',
        name: 'Thesis & Problem Framing',
        category: 'Argumentation',
        weight: 20,
        score: 19,
        maxScore: 20,
        band: 'strong',
        summary: 'Quantifies spoilage losses cleanly and sets measurable resilience KPIs.',
        evidence: 'Executive brief opens with a \$1.8M annual excursion cost baseline.',
        recommendation: 'Minor polish: note regulatory penalty exposure alongside direct spoilage.',
      },
      {
        id: 'crit-s2',
        name: 'Research & Source Quality',
        category: 'Evidence',
        weight: 25,
        score: 23,
        maxScore: 25,
        band: 'strong',
        summary: 'Balances academic operations literature with current industry telemetry benchmarks.',
        evidence: 'Combines 18 sources including ISO cold-chain compliance guides.',
        recommendation: 'Verify latest regional customs clearance timelines in Appendix B.',
      },
      {
        id: 'crit-s3',
        name: 'Analytical Depth & Data Synthesis',
        category: 'Analysis',
        weight: 25,
        score: 22,
        maxScore: 25,
        band: 'strong',
        summary: 'Scenario stress tests are thorough and clearly tied to capital budget.',
        evidence: 'Includes three disruption scenarios with recovery time objectives.',
        recommendation: 'Add a quick note on driver training adoption risks.',
      },
      {
        id: 'crit-s4',
        name: 'Organization & Flow',
        category: 'Communication',
        weight: 15,
        score: 14,
        maxScore: 15,
        band: 'strong',
        summary: 'Crisp executive hierarchy with scannable callout summaries.',
        evidence: 'Every section opens with a single-sentence takeaway.',
        recommendation: 'Keep figure legends slightly shorter for mobile PDF readers.',
      },
      {
        id: 'crit-s5',
        name: 'Citations & Academic Style',
        category: 'Mechanics',
        weight: 15,
        score: 13,
        maxScore: 15,
        band: 'strong',
        summary: 'Professional tone and accurate Harvard referencing.',
        evidence: 'Consistent in-text citation formatting across all 14 pages.',
        recommendation: 'Alphabetize the final two appendix entries.',
      },
    ],
    checklist: [
      {
        id: 'chk-s1',
        text: 'Add one paragraph noting regulatory compliance penalty exposure.',
        priority: 'medium',
        criterion: 'Thesis & Problem Framing',
        completed: true,
      },
      {
        id: 'chk-s2',
        text: 'Alphabetize the final two appendix reference entries.',
        priority: 'low',
        criterion: 'Citations & Academic Style',
        completed: false,
      },
    ],
  },
];

export const RUBRIC_GUIDE = [
  {
    name: 'Thesis & Problem Framing',
    weight: '20%',
    focus: 'Clarity of core claim, defined scope boundaries, and alignment with the prompt.',
    strongDescriptor: 'Original, specific, testable thesis maintained consistently throughout the report.',
    developingDescriptor: 'Clear topic with minor ambiguity in scope or central argument.',
    needsWorkDescriptor: 'Broad summary without a focused analytical claim.',
  },
  {
    name: 'Research & Source Quality',
    weight: '25%',
    focus: 'Credibility, currency, and diversity of peer-reviewed or primary evidence.',
    strongDescriptor: 'Authoritative, up-to-date sources triangulated critically across viewpoints.',
    developingDescriptor: 'Adequate credible sources, though slightly dated or narrow in range.',
    needsWorkDescriptor: 'Heavy reliance on secondary summaries or unverified references.',
  },
  {
    name: 'Analytical Depth & Data Synthesis',
    weight: '25%',
    focus: 'Interpretation of data, trade-offs, sensitivity checks, and original insights.',
    strongDescriptor: 'Rigorous synthesis linking evidence directly to nuanced conclusions.',
    developingDescriptor: 'Accurate reporting of findings with limited stress-testing or critique.',
    needsWorkDescriptor: 'Descriptive summary without analytical evaluation.',
  },
  {
    name: 'Organization & Flow',
    weight: '15%',
    focus: 'Logical progression, signposting, visual clarity, and executive readability.',
    strongDescriptor: 'Effortless navigation with crisp transitions and well-integrated tables/charts.',
    developingDescriptor: 'Generally logical order with occasional dense paragraphs or abrupt jumps.',
    needsWorkDescriptor: 'Disjointed structure that makes arguments difficult to follow.',
  },
  {
    name: 'Citations & Academic Style',
    weight: '15%',
    focus: 'Consistent referencing format, precise terminology, and polished mechanics.',
    strongDescriptor: 'Consistent citation style, zero formatting drift, and refined academic voice.',
    developingDescriptor: 'Minor citation inconsistencies or occasional informal phrasing.',
    needsWorkDescriptor: 'Missing attributions, inconsistent style, or frequent editing errors.',
  },
];
