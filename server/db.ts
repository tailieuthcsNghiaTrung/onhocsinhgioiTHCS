import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dataDir = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'themis_judge_cache.db');
export const judgeDb = new Database(dbPath);
judgeDb.pragma('journal_mode = WAL');
judgeDb.pragma('cache_size = -2000'); // ~2 MB RAM cap for SQLite cache
judgeDb.pragma('temp_store = FILE');
judgeDb.pragma('mmap_size = 0');
judgeDb.pragma('wal_autocheckpoint = 100');

judgeDb.exec(`
  CREATE TABLE IF NOT EXISTS problem_test_cache (
    problem_id TEXT PRIMARY KEY,
    themis_code TEXT NOT NULL,
    time_limit_ms INTEGER NOT NULL DEFAULT 1000,
    max_score REAL NOT NULL DEFAULT 10.0,
    tests_json TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export interface CachedTestCase {
  orderIndex: number;
  inputData: string;
  expectedOutput: string;
  isSample: boolean;
  weight: number;
}

export interface CachedProblemJudgeData {
  problemId: string;
  themisCode: string;
  timeLimitMs: number;
  maxScore: number;
  tests: CachedTestCase[];
}

export function upsertProblemTestCache(data: CachedProblemJudgeData) {
  judgeDb
    .prepare(
      `INSERT INTO problem_test_cache (problem_id, themis_code, time_limit_ms, max_score, tests_json, updated_at)
       VALUES (?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(problem_id) DO UPDATE SET
         themis_code = excluded.themis_code,
         time_limit_ms = excluded.time_limit_ms,
         max_score = excluded.max_score,
         tests_json = excluded.tests_json,
         updated_at = datetime('now')`
    )
    .run(
      data.problemId,
      data.themisCode,
      data.timeLimitMs,
      data.maxScore,
      JSON.stringify(data.tests)
    );
}

export function getProblemTestCache(problemId: string): CachedProblemJudgeData | null {
  const row = judgeDb
    .prepare(
      'SELECT problem_id, themis_code, time_limit_ms, max_score, tests_json FROM problem_test_cache WHERE problem_id = ?'
    )
    .get(problemId) as
    | {
        problem_id: string;
        themis_code: string;
        time_limit_ms: number;
        max_score: number;
        tests_json: string;
      }
    | undefined;
  if (!row) return null;
  try {
    return {
      problemId: row.problem_id,
      themisCode: row.themis_code,
      timeLimitMs: row.time_limit_ms,
      maxScore: row.max_score,
      tests: JSON.parse(row.tests_json) as CachedTestCase[],
    };
  } catch {
    return null;
  }
}

export function deleteProblemTestCache(problemId: string) {
  judgeDb.prepare('DELETE FROM problem_test_cache WHERE problem_id = ?').run(problemId);
}
