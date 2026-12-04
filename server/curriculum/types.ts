import type { DifficultyLevel } from '../../src/types.ts';

export interface TheoryCodeExample {
  title: string;
  description: string;
  cpp: string;
  python: string;
}

export interface TheoryTopicMeta {
  id: string;
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  level: DifficultyLevel;
  summary: string;
  objectives: string[];
  coreConcepts: Array<{
    heading: string;
    content: string;
  }>;
  syntaxComparison: TheoryCodeExample[];
  workedExample: {
    problemTitle: string;
    statement: string;
    sampleInput: string;
    sampleOutput: string;
    analysis: string;
    cpp: string;
    python: string;
  };
  commonPitfalls: string[];
  complexityNote: string;
}

export interface CurriculumTestCase {
  orderIndex: number;
  inputData: string;
  expectedOutput: string;
  isSample: boolean;
  weight: number;
}

export interface CurriculumProblem {
  id: string;
  themisCode: string;
  orderInTopic: number; // 1..10 (easy -> hard)
  title: string;
  topicId: string;
  difficulty: DifficultyLevel;
  maxScore: number;
  timeLimitMs: number;
  memoryLimitMb: number;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraintsText: string;
  sampleInput: string;
  sampleOutput: string;
  solutionPython: string;
  solutionCpp: string;
  solutionExplanation: string;
  tests: CurriculumTestCase[];
}

export interface CompactProblemSpec {
  code: string;
  title: string;
  order: number;
  difficulty: DifficultyLevel;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  tests: Array<[string, string]>;
  cpp: string;
  py: string;
  idea: string;
  steps: string;
  trace: string;
  complexity: string;
  timeLimitMs?: number;
}

export function buildTopicProblems(
  topicId: string,
  specs: CompactProblemSpec[]
): CurriculumProblem[] {
  return specs.map((s) => {
    const id = `lt_${s.code.toLowerCase()}`;
    const sample = s.tests[0] || ['', ''];
    const explanation = [
      `1. Ý tưởng thuật toán\n${s.idea.trim()}`,
      `2. Các bước thực hiện\n${s.steps.trim()}`,
      `3. Minh họa trên ví dụ\n${s.trace.trim()}`,
      `4. Độ phức tạp & Lưu ý tránh mất điểm\n${s.complexity.trim()}`,
    ].join('\n\n');

    return {
      id,
      themisCode: s.code.toUpperCase(),
      orderInTopic: s.order,
      title: s.title,
      topicId,
      difficulty: s.difficulty,
      maxScore: 10,
      timeLimitMs: s.timeLimitMs ?? 1000,
      memoryLimitMb: 256,
      statement: s.statement,
      inputFormat: s.inputFormat,
      outputFormat: s.outputFormat,
      constraintsText: s.constraints,
      sampleInput: sample[0],
      sampleOutput: sample[1],
      solutionCpp: s.cpp.trim(),
      solutionPython: s.py.trim(),
      solutionExplanation: explanation,
      tests: s.tests.map(([inp, out], idx) => ({
        orderIndex: idx + 1,
        inputData: inp,
        expectedOutput: out,
        isSample: idx === 0,
        weight: 1,
      })),
    };
  });
}
