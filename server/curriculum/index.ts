import { THEORY_TOPICS } from './lessons.ts';
import { PROBLEMS_01_04 } from './problems_01_04.ts';
import { PROBLEMS_05_07 } from './problems_05_07.ts';
import { PROBLEMS_08_10 } from './problems_08_10.ts';
import { PROBLEMS_11_13 } from './problems_11_13.ts';
import { PROBLEMS_14_17 } from './problems_14_17.ts';
import type { CurriculumProblem, TheoryTopicMeta } from './types.ts';

export { THEORY_TOPICS };
export type { CurriculumProblem, TheoryTopicMeta };

export const THEORY_PROBLEMS: CurriculumProblem[] = [
  ...PROBLEMS_01_04,
  ...PROBLEMS_05_07,
  ...PROBLEMS_08_10,
  ...PROBLEMS_11_13,
  ...PROBLEMS_14_17,
];

const PROBLEM_MAP = new Map<string, CurriculumProblem>(
  THEORY_PROBLEMS.map((p) => [p.id, p])
);

const PROBLEMS_BY_TOPIC = new Map<string, CurriculumProblem[]>();
for (const p of THEORY_PROBLEMS) {
  const list = PROBLEMS_BY_TOPIC.get(p.topicId) || [];
  list.push(p);
  PROBLEMS_BY_TOPIC.set(p.topicId, list);
}
for (const list of PROBLEMS_BY_TOPIC.values()) {
  list.sort((a, b) => a.orderInTopic - b.orderInTopic);
}

export function getTheoryProblemById(problemId: string): CurriculumProblem | undefined {
  return PROBLEM_MAP.get(problemId);
}

export function getPublicTheoryBundle() {
  return {
    topics: THEORY_TOPICS.map((t) => ({
      ...t,
      problemCount: (PROBLEMS_BY_TOPIC.get(t.id) || []).length,
    })),
    problems: THEORY_PROBLEMS.map((p) => ({
      id: p.id,
      themisCode: p.themisCode,
      orderInTopic: p.orderInTopic,
      title: p.title,
      topicId: p.topicId,
      examId: '',
      difficulty: p.difficulty,
      maxScore: p.maxScore,
      timeLimitMs: p.timeLimitMs,
      memoryLimitMb: p.memoryLimitMb,
      statement: p.statement,
      inputFormat: p.inputFormat,
      outputFormat: p.outputFormat,
      constraintsText: p.constraintsText,
      sampleInput: p.sampleInput,
      sampleOutput: p.sampleOutput,
      testCount: p.tests.length,
      isPublished: true,
      createdAt: null,
    })),
  };
}
