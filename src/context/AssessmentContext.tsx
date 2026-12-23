import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { AssessmentRecord, INITIAL_ASSESSMENTS } from '../data/assessments';

const LEGACY_STORAGE_KEY = 'markaholic.assessments.v1';

interface AssessmentContextValue {
  assessments: AssessmentRecord[];
  activeAssessment: AssessmentRecord;
  setActiveAssessmentId: (id: string) => void;
  addAssessment: (record: AssessmentRecord) => void;
  toggleChecklistItem: (assessmentId: string, itemId: string) => void;
  deleteAssessment: (id: string) => void;
}

const AssessmentContext = createContext<AssessmentContextValue | null>(null);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [assessments, setAssessments] = useState<AssessmentRecord[]>(INITIAL_ASSESSMENTS);
  const [activeId, setActiveId] = useState<string>(INITIAL_ASSESSMENTS[0].id);

  // Clear any previously saved history from earlier builds
  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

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
