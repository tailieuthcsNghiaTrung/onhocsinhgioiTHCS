import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'Chưa cấu hình GEMINI_API_KEY trong phần Settings > Secrets. Vui lòng kiểm tra lại.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export interface ProblemInputForAI {
  themisCode: string;
  title: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraintsText: string;
  sampleInput: string;
  sampleOutput: string;
  timeLimitMs: number;
}

export interface GeneratedSolutionResult {
  solutionPython: string;
  solutionCpp: string;
  solutionExplanation: string;
}

/**
 * Generates concise, optimal, TLE-proof Python 3 and C++ 17 reference solutions
 * tailored specifically for Vietnamese THCS (Middle School) Olympiad students.
 */
export async function generateOptimalSolutions(
  problem: ProblemInputForAI
): Promise<GeneratedSolutionResult> {
  const ai = getAiClient();

  const prompt = `Bạn là giáo viên chuyên bồi dưỡng Học sinh giỏi Tin học THCS (lớp 8–9) tại Việt Nam.
Hãy viết lời giải mẫu tối ưu bằng CẢ HAI ngôn ngữ Python 3 và C++ 17 cho bài toán sau:

- Mã bài (Themis): ${problem.themisCode}
- Tên bài: ${problem.title}
- Giới hạn thời gian: ${problem.timeLimitMs} ms
- Đề bài:
${problem.statement}
- Dữ liệu vào:
${problem.inputFormat}
- Dữ liệu ra:
${problem.outputFormat}
- Ràng buộc:
${problem.constraintsText}
- Ví dụ Input:
${problem.sampleInput}
- Ví dụ Output:
${problem.sampleOutput}

YÊU CẦU BẮT BUỘC VỀ CODE MẪU:
1. Lệnh ngắn gọn, đơn giản, trực quan, dễ hiểu với học sinh THCS (không dùng macro phức tạp, không dùng OOP/template rườm rà).
2. Thuật toán PHẢI đạt độ phức tạp tối ưu nhất để đạt 100% điểm tuyệt đối trên mọi subtask, tuyệt đối KHÔNG bị quá thời gian (TLE) và KHÔNG bị tràn số (dùng long long trong C++ khi cần).
3. Đọc từ stdin và ghi ra stdout chuẩn (hệ thống chấm tự động tương thích cả stdin/stdout và tệp Themis .INP/.OUT).
   - Python: dùng import sys; sys.stdin.read().split() (hoặc sys.stdin.readline() nếu cần đọc theo dòng giữ khoảng trắng) để nhập nhanh.
   - C++: dùng #include <bits/stdc++.h>, ios::sync_with_stdio(false); cin.tie(nullptr);.
4. Kiểm tra kỹ trên ví dụ mẫu để đảm bảo kết quả khớp chính xác 100%.
5. Viết phần giải thích thuật toán (solutionExplanation) bằng tiếng Việt thật dễ hiểu cho học sinh THCS theo đúng cấu trúc 4 mục đánh số sau:
1. Ý tưởng thuật toán (giải thích vì sao cách làm ngây thơ bị TLE và ý tưởng tối ưu)
2. Các bước thực hiện (liệt kê rõ từng Bước 1, Bước 2, ...)
3. Minh họa trên ví dụ (chạy tay từng bước trên ví dụ mẫu của đề)
4. Độ phức tạp & Lưu ý tránh mất điểm (độ phức tạp thời gian/bộ nhớ, kiểu long long chống tràn số, trường hợp biên cần chú ý)`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          solutionPython: {
            type: Type.STRING,
            description: 'Clean, concise, optimal Python 3 code reading stdin and writing stdout.',
          },
          solutionCpp: {
            type: Type.STRING,
            description: 'Clean, concise, optimal C++ 17 code reading stdin and writing stdout.',
          },
          solutionExplanation: {
            type: Type.STRING,
            description: 'Clear Vietnamese explanation of the algorithm and time/space complexity.',
          },
        },
        required: ['solutionPython', 'solutionCpp', 'solutionExplanation'],
      },
    },
  });

  const raw = (response.text ?? '{}').trim();
  const parsed = JSON.parse(raw) as GeneratedSolutionResult;
  return {
    solutionPython: (parsed.solutionPython || '').trim(),
    solutionCpp: (parsed.solutionCpp || '').trim(),
    solutionExplanation: (parsed.solutionExplanation || '').trim(),
  };
}

/**
 * Generates diverse test inputs (sample, edge cases, medium cases, large boundary cases)
 * for a problem. Outputs will be computed deterministically by executing the compiled
 * reference solution on the server so expected outputs are 100% accurate.
 */
export async function generateTestInputs(
  problem: ProblemInputForAI,
  count = 8
): Promise<Array<{ input: string; isSample: boolean; description: string }>> {
  const ai = getAiClient();
  const targetCount = Math.min(Math.max(count, 4), 15);

  const prompt = `Bạn là người ra đề thi Học sinh giỏi Tin học THCS dùng phần mềm chấm Themis.
Hãy sinh đúng ${targetCount} bộ dữ liệu đầu vào (TEST INPUT) đa dạng, đúng định dạng và hợp lệ 100% theo ràng buộc cho bài toán sau:

- Mã bài: ${problem.themisCode}
- Tên bài: ${problem.title}
- Đề bài:
${problem.statement}
- Dữ liệu vào:
${problem.inputFormat}
- Ràng buộc:
${problem.constraintsText}
- Ví dụ Input:
${problem.sampleInput}

YÊU CẦU:
1. Test 1 phải là đúng ví dụ mẫu (isSample = true).
2. Các test tiếp theo phải bao phủ:
   - Trường hợp biên nhỏ nhất (ví dụ N = 1, giá trị nhỏ nhất, kết quả bằng 0 hoặc không tồn tại).
   - Trường hợp đặc biệt (số âm, phần tử trùng nhau, dãy tăng dần/giảm dần, số nguyên tố lớn hoặc số chính phương nếu là bài số học).
   - Các test trung bình và lớn (giá trị gần giới hạn lớn trong ràng buộc, nhưng độ dài mỗi chuỗi input không quá 4000 ký tự để truyền gọn).
3. Chỉ sinh INPUT đúng định dạng (không kèm lời giải thích trong trường input).`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            input: { type: Type.STRING, description: 'Exact raw test input text.' },
            isSample: { type: Type.BOOLEAN, description: 'True only for the sample test case.' },
            description: { type: Type.STRING, description: 'Short note on what case this tests.' },
          },
          required: ['input', 'isSample', 'description'],
        },
      },
    },
  });

  const raw = (response.text ?? '[]').trim();
  const parsed = JSON.parse(raw) as Array<{ input: string; isSample: boolean; description: string }>;
  return Array.isArray(parsed)
    ? parsed
        .filter((item) => item && typeof item.input === 'string' && item.input.trim().length > 0)
        .slice(0, 15)
    : [];
}

export interface ParsedExamBundle {
  exam: {
    title: string;
    sourceLabel: string;
    year: number;
    gradeLevel: string;
    durationMinutes: number;
    totalPoints: number;
    description: string;
  };
  problems: Array<{
    themisCode: string;
    title: string;
    topicSlug: string;
    difficulty: 'co_ban' | 'trung_cap' | 'nang_cao';
    maxScore: number;
    timeLimitMs: number;
    statement: string;
    inputFormat: string;
    outputFormat: string;
    constraintsText: string;
    sampleInput: string;
    sampleOutput: string;
  }>;
}

/**
 * Extracts structured THCS exam metadata and individual problems from raw text extracted
 * from an uploaded Microsoft Word (.docx) exam file.
 */
export async function parseWordExamText(
  rawText: string,
  fileName: string
): Promise<ParsedExamBundle> {
  const ai = getAiClient();
  const trimmedText = rawText.slice(0, 35000);

  const prompt = `Bạn là công cụ số hóa đề thi Học sinh giỏi Tin học THCS từ tệp Word (${fileName}).
Hãy phân tích nội dung văn bản đề thi dưới đây và trích xuất đầy đủ thông tin đề thi cùng danh sách TẤT CẢ các bài toán trong đề.

Các topicSlug hợp lệ để phân loại tự động từng bài:
- "so-hoc-uoc-boi" (Số học, ước, bội, nguyên tố, chia hết)
- "mang-dem-tan-suat" (Mảng 1 chiều, đếm tần suất, dãy số)
- "xau-ky-tu" (Xâu ký tự, chuẩn hóa, tách từ/số)
- "sap-xep-tim-kiem-nhi-phan" (Sắp xếp, tìm kiếm nhị phân, hai con trỏ)
- "quy-hoach-dong" (Quy hoạch động, đếm cách đi)
- "cong-don-tham-lam" (Mảng cộng dồn, tham lam, đoạn con)

Lưu ý:
- themisCode chỉ gồm CHỮ IN HOA, SỐ, DẤU GẠCH DƯỚI (tối đa 20 ký tự, ví dụ BAI1, SODEP, CATGO).
- Nếu đề bài thiếu sampleInput/sampleOutput rõ ràng, hãy trích đúng ví dụ trong đề hoặc tạo 1 ví dụ minh họa khớp đề.
- Nếu tổng điểm không ghi rõ, mặc định 20.0 và chia đều/hợp lý cho các bài.

NỘI DUNG TỆP WORD:
${trimmedText}`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          exam: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              sourceLabel: { type: Type.STRING },
              year: { type: Type.INTEGER },
              gradeLevel: { type: Type.STRING },
              durationMinutes: { type: Type.INTEGER },
              totalPoints: { type: Type.NUMBER },
              description: { type: Type.STRING },
            },
            required: [
              'title',
              'sourceLabel',
              'year',
              'gradeLevel',
              'durationMinutes',
              'totalPoints',
              'description',
            ],
          },
          problems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                themisCode: { type: Type.STRING },
                title: { type: Type.STRING },
                topicSlug: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                maxScore: { type: Type.NUMBER },
                timeLimitMs: { type: Type.INTEGER },
                statement: { type: Type.STRING },
                inputFormat: { type: Type.STRING },
                outputFormat: { type: Type.STRING },
                constraintsText: { type: Type.STRING },
                sampleInput: { type: Type.STRING },
                sampleOutput: { type: Type.STRING },
              },
              required: [
                'themisCode',
                'title',
                'topicSlug',
                'difficulty',
                'maxScore',
                'timeLimitMs',
                'statement',
                'inputFormat',
                'outputFormat',
                'constraintsText',
                'sampleInput',
                'sampleOutput',
              ],
            },
          },
        },
        required: ['exam', 'problems'],
      },
    },
  });

  const parsed = JSON.parse((response.text ?? '{}').trim()) as ParsedExamBundle;
  return parsed;
}

export interface WebExamSearchResult {
  summary: string;
  sources: Array<{ title: string; uri: string }>;
  bundle: ParsedExamBundle;
}

/**
 * Uses Gemini with Google Search grounding to find real Vietnamese THCS Informatics Olympiad
 * exams from web sources and convert them into an importable exam + problems bundle.
 */
export async function searchWebThcsExams(query: string): Promise<WebExamSearchResult> {
  const ai = getAiClient();

  // Step 1: Grounded web search using Google Search tool
  const searchResponse = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: `Tìm thông tin chi tiết về đề thi Học sinh giỏi Tin học cấp THCS tại Việt Nam theo từ khóa: "${query}".
Hãy liệt kê tên đề thi, năm thi, cấp thi (Huyện/Tỉnh/Thành phố), thời gian làm bài và nội dung chi tiết 2–3 bài lập trình tiêu biểu có trong đề (gồm tên tệp Themis .INP/.OUT, yêu cầu đề bài, dữ liệu vào/ra, giới hạn và ví dụ mẫu).`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const groundedText = (searchResponse.text ?? '').trim();
  const rawChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const sources: Array<{ title: string; uri: string }> = [];
  const seen = new Set<string>();
  for (const chunk of rawChunks) {
    const web = chunk.web;
    if (web?.uri && !seen.has(web.uri)) {
      seen.add(web.uri);
      sources.push({
        title: web.title || web.uri,
        uri: web.uri,
      });
    }
  }

  // Step 2: Convert grounded search content into structured importable bundle
  const bundle = await parseWordExamText(
    `Nguồn tìm kiếm web cho từ khóa: ${query}\n\n${groundedText}`,
    `WebSearch_${query}`
  );
  if (sources.length > 0 && !bundle.exam.sourceLabel) {
    bundle.exam.sourceLabel = sources[0].title;
  }

  return {
    summary: groundedText.slice(0, 1200),
    sources,
    bundle,
  };
}
