import { SYLLABUS } from '../data/syllabus';
import { ExamId, ProgressStats, SubjectData } from '../types';

export function getSubjectStats(
  subject: SubjectData,
  completed: Record<string, boolean>
): ProgressStats {
  const total = subject.chapters.length;
  const done = subject.chapters.filter((c) => Boolean(completed[c.id])).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { total, done, pct };
}

export function getOverallStats(
  completed: Record<string, boolean>,
  revision: Record<string, boolean>
): ProgressStats & { revCount: number } {
  let total = 0;
  let done = 0;
  for (const subject of SYLLABUS) {
    total += subject.chapters.length;
    for (const ch of subject.chapters) {
      if (completed[ch.id]) done += 1;
    }
  }
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const revCount = Object.values(revision).filter(Boolean).length;
  return { total, done, pct, revCount };
}

export function getExamStats(
  examId: ExamId,
  completed: Record<string, boolean>
): ProgressStats {
  let total = 0;
  let done = 0;
  for (const subject of SYLLABUS) {
    for (const ch of subject.chapters) {
      if (examId === 'Annual' || ch.exam === examId) {
        total += 1;
        if (completed[ch.id]) done += 1;
      }
    }
  }
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return { total, done, pct };
}

export function getMilestoneLabel(pct: number): string {
  if (pct === 100) return 'Syllabus Complete';
  if (pct >= 75) return 'Final Stretch';
  if (pct >= 50) return 'Halfway Complete';
  if (pct >= 20) return 'Building Momentum';
  if (pct > 0) return 'Underway';
  return 'Ready to Begin';
}
