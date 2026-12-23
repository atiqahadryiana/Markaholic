import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { AssessmentRecord, INITIAL_ASSESSMENTS } from '../data/assessments';

const STORAGE_KEY = 'markaholic.assessments.v1';

interface AssessmentContextValue {
  assessments: AssessmentRecord[];
  activeAssessment: AssessmentRecord;
  setActiveAssessmentId: (id: string) => void;
  addAssessment: (record: AssessmentRecord) => void;
  toggleChecklistItem: (assessmentId: string, itemId: string) => void;
  deleteAssessment: (id: string) => void;
}

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

function loadInitial(): AssessmentRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_ASSESSMENTS;
    const parsed = JSON.parse(raw) as AssessmentRecord[];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    return INITIAL_ASSESSMENTS;
  } catch {
    return INITIAL_ASSESSMENTS;
  }
}

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [assessments, setAssessments] = useState<AssessmentRecord[]>(loadInitial);
  const [activeId, setActiveId] = useState<string>(() => loadInitial()[0].id);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(assessments));
    } catch {
      // Ignore storage quota errors
    }
  }, [assessments]);

  const activeAssessment = useMemo(() => {
    return assessments.find((a) => a.id === activeId) ?? assessments[0] ?? INITIAL_ASSESSMENTS[0];
  }, [assessments, activeId]);

  const addAssessment = (record: AssessmentRecord) => {
    setAssessments((prev) => [record, ...prev]);
    setActiveId(record.id);
  };

  const toggleChecklistItem = (assessmentId: string, itemId: string) => {
    setAssessments((prev) =>
      prev.map((a) => {
        if (a.id !== assessmentId) return a;
        return {
          ...a,
          checklist: a.checklist.map((item) =>
            item.id === itemId ? { ...item, completed: !item.completed } : item
          ),
        };
      })
    );
  };

  const deleteAssessment = (id: string) => {
    setAssessments((prev) => {
      const next = prev.filter((a) => a.id !== id);
      if (next.length === 0) return INITIAL_ASSESSMENTS;
      if (activeId === id) setActiveId(next[0].id);
      return next;
    });
  };

  const value: AssessmentContextValue = {
    assessments,
    activeAssessment,
    setActiveAssessmentId: setActiveId,
    addAssessment,
    toggleChecklistItem,
    deleteAssessment,
  };

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>;
}

export function useAssessments(): AssessmentContextValue {
  const ctx = useContext(AssessmentContext);
  if (!ctx) throw new Error('useAssessments must be used inside AssessmentProvider');
  return ctx;
}
