import { IF_THEN_PROBLEMS } from './problemsIfThen';
import { LOOP_PROBLEMS } from './problemsLoops';
import { ARRAY1D_PROBLEMS } from './problemsArray1D';
import { LUA_BO_PROBLEMS } from './problemsLuaBo';
import { DOAN_CON_PROBLEMS } from './problemsDoanCon';
import { DAY_CON_MAX_PROBLEMS } from './problemsDayConMax';
import { CHUONG_TRINH_CON_PROBLEMS } from './problemsChuongTrinhCon';
import { MANG_CONG_DON_PROBLEMS } from './problemsMangCongDon';
import { SO_TRUOT_PROBLEMS } from './problemsSoTruot';
import { HAI_CON_TRO_PROBLEMS } from './problemsHaiConTro';
import { TIM_KIEM_NHI_PHAN_PROBLEMS } from './problemsTimKiemNhiPhan';
import { SO_LON_PROBLEMS } from './problemsSoLon';
import { SO_NGUYEN_TO_PROBLEMS } from './problemsSoNguyenTo';

export interface SeedTopic {
  id: string;
  slug: string;
  title: string;
  level: 'co_ban' | 'trung_cap' | 'nang_cao';
  description: string;
  sortOrder: number;
}

export interface SeedExam {
  id: string;
  title: string;
  sourceLabel: string;
  sourceUrl: string;
  year: number;
  gradeLevel: string;
  durationMinutes: number;
  totalPoints: number;
  description: string;
}

export interface SeedProblem {
  id: string;
  themisCode: string;
  title: string;
  topicId: string;
  examId: string;
  difficulty: 'co_ban' | 'trung_cap' | 'nang_cao';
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
  tests: Array<{
    orderIndex: number;
    inputData: string;
    expectedOutput: string;
    isSample: boolean;
    weight: number;
  }>;
}

export const SEED_TOPICS: SeedTopic[] = [
  {
    id: 'cau-lenh-if-then',
    slug: 'cau-lenh-if-then',
    title: 'Câu lệnh rẽ nhánh if..then',
    level: 'co_ban',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: cấu trúc if..else, biểu thức logic, phân loại tam giác, bậc thang, ngày kế tiếp.',
    sortOrder: 1,
  },
  {
    id: 'vong-lap-for-while',
    slug: 'vong-lap-for-while',
    title: 'Vòng lặp for, while',
    level: 'co_ban',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: tổng dãy, giai thừa, tách chữ số, Euclid, sàng nguyên tố, Fibonacci và phân tích thừa số.',
    sortOrder: 2,
  },
  {
    id: 'mang-1-chieu-list',
    slug: 'mang-1-chieu-list',
    title: 'Mảng 1 chiều (list)',
    level: 'co_ban',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: thao tác list/vector, đảo đoạn, xoay mảng, lọc trùng O(N), mảng cộng dồn và hiệu cực đại.',
    sortOrder: 3,
  },
  {
    id: 'chuyen-de-lua-bo-vao-chuong',
    slug: 'chuyen-de-lua-bo-vao-chuong',
    title: 'Chuyên đề Lùa bò vào chuồng',
    level: 'trung_cap',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: mảng đánh dấu, đếm phân phối, bảng băm, đếm cặp và chia K chuồng số dư O(N).',
    sortOrder: 4,
  },
  {
    id: 'chuyen-de-tim-doan-con',
    slug: 'chuyen-de-tim-doan-con',
    title: 'Chuyên đề Tìm đoạn con',
    level: 'trung_cap',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: cửa sổ trượt cố định, hai con trỏ co giãn và cộng dồn kết hợp bảng băm O(N).',
    sortOrder: 5,
  },
  {
    id: 'chuyen-de-day-con-lon-nhat',
    slug: 'chuyen-de-day-con-lon-nhat',
    title: 'Chuyên đề Tìm dãy con lớn nhất',
    level: 'nang_cao',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: thuật toán Kadane (truy vết, mảng vòng tròn), LIS O(N log N), MSIS và DP không kề nhau.',
    sortOrder: 6,
  },
  {
    id: 'chuyen-de-chuong-trinh-con',
    slug: 'chuyen-de-chuong-trinh-con',
    title: 'Chuyên đề Chương trình con',
    level: 'co_ban',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: thiết kế hàm & thủ tục, hàm lồng hàm (siêu nguyên tố, đối xứng) và đệ quy lũy thừa nhanh.',
    sortOrder: 7,
  },
  {
    id: 'chuyen-de-mang-cong-don',
    slug: 'chuyen-de-mang-cong-don',
    title: 'Chuyên đề Mảng cộng dồn',
    level: 'trung_cap',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: truy vấn tổng đoạn O(1), mảng hiệu (Difference Array), tổng chia hết cho K và cộng dồn 2 chiều.',
    sortOrder: 8,
  },
  {
    id: 'chuyen-de-so-truot-linh-hoat',
    slug: 'chuyen-de-so-truot-linh-hoat',
    title: 'Chuyên đề Số trượt linh hoạt',
    level: 'trung_cap',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: cửa sổ trượt co giãn tìm đoạn dài nhất/ngắn nhất, đếm đoạn tối đa/đúng K loại và hàng đợi đơn điệu.',
    sortOrder: 9,
  },
  {
    id: 'chuyen-de-hai-con-tro',
    slug: 'chuyen-de-hai-con-tro',
    title: 'Chuyên đề Hai con trỏ',
    level: 'trung_cap',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: trộn 2 dãy, hai con trỏ đối đầu, ghép cặp tham lam, bể nước và đếm bộ ba tam giác O(N²).',
    sortOrder: 10,
  },
  {
    id: 'chuyen-de-tim-kiem-nhi-phan',
    slug: 'chuyen-de-tim-kiem-nhi-phan',
    title: 'Chuyên đề Tìm kiếm nhị phân',
    level: 'nang_cao',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: lower_bound/upper_bound, căn bậc hai 10¹⁸ và Tìm kiếm nhị phân trên đáp án (cắt dây, xếp bò, chia đoạn).',
    sortOrder: 11,
  },
  {
    id: 'chuyen-de-so-lon',
    slug: 'chuyen-de-so-lon',
    title: 'Chuyên đề Số lớn',
    level: 'trung_cap',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: so sánh, cộng, trừ, nhân số hàng nghìn chữ số, chia dư Horner O(|A|), N!, Fibonacci và ƯCLN số lớn.',
    sortOrder: 12,
  },
  {
    id: 'chuyen-de-so-nguyen-to',
    slug: 'chuyen-de-so-nguyen-to',
    title: 'Chuyên đề Số nguyên tố',
    level: 'nang_cao',
    description:
      'Lý thuyết riêng & 10 bài tập từ dễ đến khó: kiểm tra nguyên tố O(√N), sàng Eratosthenes, Goldbach, SPF, số T-Prime và sàng phân đoạn [L, R].',
    sortOrder: 13,
  },
  {
    id: 'so-hoc-uoc-boi',
    slug: 'so-hoc-uoc-boi',
    title: 'Số học, Ước số & Bội số',
    level: 'co_ban',
    description:
      'Công thức cấp số cộng O(1), đếm ước O(√N), kiểm tra số nguyên tố, sàng Eratosthenes và đồng dư cơ bản.',
    sortOrder: 14,
  },
  {
    id: 'mang-dem-tan-suat',
    slug: 'mang-dem-tan-suat',
    title: 'Mảng 1 chiều & Đếm tần suất',
    level: 'co_ban',
    description:
      'Mảng đánh dấu, bảng băm (dict / unordered_map) và duyệt tuyến tính O(N) trên dãy số.',
    sortOrder: 15,
  },
  {
    id: 'xau-ky-tu',
    slug: 'xau-ky-tu',
    title: 'Xử lý xâu ký tự',
    level: 'trung_cap',
    description:
      'Chuẩn hóa xâu, tách từ, trích xuất số trong xâu và đếm tần suất ký tự chuẩn đề thi HSG THCS.',
    sortOrder: 16,
  },
  {
    id: 'sap-xep-tim-kiem-nhi-phan',
    slug: 'sap-xep-tim-kiem-nhi-phan',
    title: 'Sắp xếp & Tìm kiếm nhị phân',
    level: 'trung_cap',
    description:
      'Tìm kiếm nhị phân trên đáp án, sắp xếp kết hợp kỹ thuật hai con trỏ giải bài toán tối ưu.',
    sortOrder: 17,
  },
  {
    id: 'quy-hoach-dong',
    slug: 'quy-hoach-dong',
    title: 'Quy hoạch động cơ bản',
    level: 'nang_cao',
    description:
      'Công thức truy hồi 1 chiều, xử lý trạng thái cấm và tính toán chia lấy dư chống tràn số.',
    sortOrder: 18,
  },
  {
    id: 'cong-don-tham-lam',
    slug: 'cong-don-tham-lam',
    title: 'Mảng cộng dồn & Tham lam',
    level: 'nang_cao',
    description:
      'Thuật toán Kadane, mảng tổng tiền tố và chiến lược tham lam đạt điểm tuyệt đối.',
    sortOrder: 19,
  },
];

export const SEED_EXAMS: SeedExam[] = [
  {
    id: 'exam-hsg-huyen-01',
    title: 'Đề thi chọn HSG Tin học lớp 9 cấp Huyện — Đề chuẩn số 01',
    sourceLabel: 'Bộ đề ôn luyện THCS chuẩn Themis',
    sourceUrl: '',
    year: 2026,
    gradeLevel: 'Lớp 8 – 9 (Cấp Huyện/Quận)',
    durationMinutes: 120,
    totalPoints: 20.0,
    description:
      'Gồm 3 bài (TONGCHAN, SOXAU, CATGO) kiểm tra kỹ năng tối ưu công thức số học O(1), xử lý xâu và tìm kiếm nhị phân trên đáp án.',
  },
  {
    id: 'exam-hsg-tinh-02',
    title: 'Đề thi chọn HSG Tin học lớp 9 cấp Tỉnh — Đề chuẩn số 02',
    sourceLabel: 'Bộ đề ôn luyện THCS chuẩn Themis',
    sourceUrl: '',
    year: 2026,
    gradeLevel: 'Lớp 9 (Cấp Tỉnh/Thành phố)',
    durationMinutes: 150,
    totalPoints: 20.0,
    description:
      'Gồm 4 bài (DEMUOC, CAPSO, THUYEN, BACTANG) đòi hỏi độ phức tạp O(√N), O(N), O(N log N) và quy hoạch động cơ bản.',
  },
];

export const SEED_PROBLEMS: SeedProblem[] = [
  {
    id: 'TONGCHAN',
    themisCode: 'TONGCHAN',
    title: 'Tổng các số chẵn trong đoạn [L, R]',
    topicId: 'so-hoc-uoc-boi',
    examId: 'exam-hsg-huyen-01',
    difficulty: 'co_ban',
    maxScore: 6.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên dương L và R (L ≤ R). Hãy tính tổng tất cả các số nguyên chẵn nằm trong đoạn [L, R].\n\nLưu ý: Với R lên tới 10⁹, nếu dùng vòng lặp duyệt từng số sẽ bị quá thời gian (TLE). Hãy sử dụng công thức tổng cấp số cộng.',
    inputFormat: 'Một dòng chứa hai số nguyên dương L và R cách nhau một dấu cách (hoặc tệp TONGCHAN.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng các số chẵn trong đoạn [L, R] (hoặc tệp TONGCHAN.OUT).',
    constraintsText:
      'Subtask 1 (50%): 1 ≤ L ≤ R ≤ 10⁶.\nSubtask 2 (50%): 1 ≤ L ≤ R ≤ 10⁹ (chú ý kiểu 64-bit long long trong C++).',
    sampleInput: '3 8',
    sampleOutput: '18',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    l, r = int(data[0]), int(data[1])
    if l % 2 != 0:
        l += 1
    if r % 2 != 0:
        r -= 1
    if l > r:
        print(0)
    else:
        n = (r - l) // 2 + 1
        print((l + r) * n // 2)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long l, r;
    if (!(cin >> l >> r)) return 0;

    if (l % 2 != 0) l++;
    if (r % 2 != 0) r--;

    if (l > r) {
        cout << 0 << '\\n';
    } else {
        long long n = (r - l) / 2 + 1;
        long long tong = (l + r) / 2 * n;
        cout << tong << '\\n';
    }
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nNếu dùng vòng lặp duyệt từng số từ L đến R thì với R = 10⁹ sẽ mất khoảng 10⁹ bước → chắc chắn bị Quá thời gian (TLE). Nhận xét: các số chẵn liên tiếp cách đều nhau 2 đơn vị nên tạo thành một cấp số cộng, ta có thể tính tổng ngay bằng công thức toán học trong O(1).\n\n2. Các bước thực hiện\n- Bước 1: Tìm số chẵn đầu tiên ≥ L: nếu L lẻ thì tăng L lên 1.\n- Bước 2: Tìm số chẵn cuối cùng ≤ R: nếu R lẻ thì giảm R đi 1.\n- Bước 3: Nếu sau khi điều chỉnh mà L > R thì trong đoạn không có số chẵn nào → in 0.\n- Bước 4: Tính số số hạng n = (R - L) / 2 + 1 và tổng S = (L + R) / 2 × n.\n\n3. Minh họa trên ví dụ (L = 3, R = 8)\n- L = 3 lẻ → L = 4; R = 8 chẵn giữ nguyên.\n- Số số hạng n = (8 - 4) / 2 + 1 = 3 (gồm 4, 6, 8).\n- Tổng S = (4 + 8) / 2 × 3 = 6 × 3 = 18.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(1), Bộ nhớ: O(1).\n- Lưu ý C++: Tổng có thể đạt ~2.5×10¹⁷ (vượt int), bắt buộc dùng long long và chia (L + R) cho 2 trước khi nhân với n để không bị tràn số (vì L, R đều chẵn nên L + R luôn chẵn).',
    tests: [
      { orderIndex: 1, inputData: '3 8', expectedOutput: '18', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1 10', expectedOutput: '30', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2 2', expectedOutput: '2', isSample: false, weight: 1 },
      {
        orderIndex: 5,
        inputData: '1 1000000000',
        expectedOutput: '250000000500000000',
        isSample: false,
        weight: 1,
      },
      {
        orderIndex: 6,
        inputData: '100000001 1000000000',
        expectedOutput: '247500000450000000',
        isSample: false,
        weight: 1,
      },
    ],
  },
  {
    id: 'DEMUOC',
    themisCode: 'DEMUOC',
    title: 'Đếm số ước nguyên dương',
    topicId: 'so-hoc-uoc-boi',
    examId: 'exam-hsg-tinh-02',
    difficulty: 'co_ban',
    maxScore: 5.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một số nguyên dương N. Hãy đếm số lượng ước nguyên dương của N.\n\nVí dụ: N = 12 có 6 ước nguyên dương là 1, 2, 3, 4, 6, 12.',
    inputFormat: 'Một dòng chứa số nguyên dương N (hoặc tệp DEMUOC.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng ước nguyên dương của N (hoặc tệp DEMUOC.OUT).',
    constraintsText: 'Subtask 1 (40%): 1 ≤ N ≤ 10⁶.\nSubtask 2 (60%): 1 ≤ N ≤ 10¹².',
    sampleInput: '12',
    sampleOutput: '6',
    solutionPython: `import math
import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    dem = 0
    for i in range(1, math.isqrt(n) + 1):
        if n % i == 0:
            dem += 1 if i * i == n else 2
    print(dem)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    long long n;
    if (!(cin >> n)) return 0;

    long long dem = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            dem += (i * i == n) ? 1 : 2;
        }
    }
    cout << dem << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nNếu duyệt i từ 1 đến N sẽ mất O(N) — với N = 10¹² sẽ bị TLE ngay lập tức. Nhận xét: mọi ước i của N đều đi kèm một ước đối xứng là N / i, và luôn có ít nhất một số trong cặp nhỏ hơn hoặc bằng √N.\n\n2. Các bước thực hiện\n- Bước 1: Duyệt i từ 1 đến ⌊√N⌋ (trong C++ viết điều kiện i * i <= n, trong Python dùng math.isqrt(n)).\n- Bước 2: Nếu N % i == 0:\n  + Nếu i * i == N (N là số chính phương, hai ước trùng nhau) → cộng 1 vào biến đếm.\n  + Ngược lại (i ≠ N / i) → cộng 2 vào biến đếm.\n- Bước 3: In biến đếm ra màn hình.\n\n3. Minh họa trên ví dụ (N = 12)\n- ⌊√12⌋ = 3, duyệt i = 1, 2, 3:\n- i = 1: 12 % 1 == 0 → cặp (1, 12) → đếm = 2.\n- i = 2: 12 % 2 == 0 → cặp (2, 6) → đếm = 4.\n- i = 3: 12 % 3 == 0 → cặp (3, 4) → đếm = 6.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(√N) — với N = 10¹² tối đa 10⁶ vòng lặp, chạy dưới 0.05s. Bộ nhớ: O(1).\n- Lưu ý: Trong Python nên dùng math.isqrt(n) thay vì int(math.sqrt(n)) để tránh sai số số thực với N lớn; trong C++ biến i và n đều phải là long long để i * i không tràn số.',
    tests: [
      { orderIndex: 1, inputData: '12', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '36', expectedOutput: '9', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '999999937', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000000', expectedOutput: '169', isSample: false, weight: 1 },
      { orderIndex: 6, inputData: '720720', expectedOutput: '240', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CAPSO',
    themisCode: 'CAPSO',
    title: 'Đếm cặp số có tổng bằng K',
    topicId: 'mang-dem-tan-suat',
    examId: 'exam-hsg-tinh-02',
    difficulty: 'co_ban',
    maxScore: 5.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho dãy gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên K. Hãy đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho aᵢ + aⱼ = K.',
    inputFormat: 'Dòng đầu chứa N và K.\nDòng hai chứa N số nguyên a₁, ..., aₙ.',
    outputFormat: 'Một số nguyên duy nhất là số cặp thỏa mãn.',
    constraintsText: 'Subtask 1 (50%): 1 ≤ N ≤ 2000.\nSubtask 2 (50%): 1 ≤ N ≤ 2×10⁵, |aᵢ|, |K| ≤ 10⁹.',
    sampleInput: '5 6\n1 5 7 -1 5',
    sampleOutput: '3',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n, k = int(data[0]), int(data[1])
    dem = {}
    ans = 0
    for i in range(2, 2 + n):
        x = int(data[i])
        ans += dem.get(k - x, 0)
        dem[x] = dem.get(x, 0) + 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;

    unordered_map<long long, long long> dem;
    dem.reserve(n * 2);
    long long ans = 0;

    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        auto it = dem.find(k - x);
        if (it != dem.end()) ans += it->second;
        dem[x]++;
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nDùng 2 vòng lặp lồng nhau kiểm tra mọi cặp (i, j) mất O(N²), chỉ qua được Subtask 1 (N ≤ 2000). Để đạt 100% điểm với N = 2×10⁵, khi đang xét phần tử x = a[j], ta chỉ cần biết có bao nhiêu phần tử đứng TRƯỚC nó mang giá trị (K - x).\n\n2. Các bước thực hiện\n- Bước 1: Tạo bảng đếm tần suất dem (dict trong Python hoặc unordered_map trong C++) ban đầu rỗng, biến ket_qua = 0.\n- Bước 2: Duyệt lần lượt từng phần tử x trong dãy:\n  + Cộng dem[K - x] vào ket_qua (số cách ghép x với các phần tử đứng trước).\n  + Tăng dem[x] thêm 1.\n- Bước 3: In ra ket_qua.\n\n3. Minh họa trên ví dụ (N = 5, K = 6, dãy: 1, 5, 7, -1, 5)\n- x = 1: tìm 5 (chưa có, +0), lưu dem[1] = 1.\n- x = 5: tìm 1 (có 1 lần, +1 → ans = 1), lưu dem[5] = 1.\n- x = 7: tìm -1 (chưa có, +0), lưu dem[7] = 1.\n- x = -1: tìm 7 (có 1 lần, +1 → ans = 2), lưu dem[-1] = 1.\n- x = 5: tìm 1 (có 1 lần, +1 → ans = 3), lưu dem[5] = 2.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: Trung bình O(N), Bộ nhớ: O(N).\n- Lưu ý: Số cặp tối đa là N×(N-1)/2 ≈ 2×10¹⁰ (vượt kiểu int), nên biến ket_qua trong C++ bắt buộc là long long. Luôn cộng kết quả TRƯỚC khi tăng dem[x] để tránh tự ghép một phần tử với chính nó khi 2x = K.',
    tests: [
      { orderIndex: 1, inputData: '5 6\n1 5 7 -1 5', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 4\n2 2 2 2', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 10\n1 2 3', expectedOutput: '0', isSample: false, weight: 1 },
      {
        orderIndex: 4,
        inputData: '6 0\n-3 3 -3 3 0 0',
        expectedOutput: '5',
        isSample: false,
        weight: 1,
      },
      {
        orderIndex: 5,
        inputData: '5 100\n50 50 50 50 50',
        expectedOutput: '10',
        isSample: false,
        weight: 1,
      },
    ],
  },
  {
    id: 'DOANCON',
    themisCode: 'DOANCON',
    title: 'Đoạn con liên tiếp không giảm dài nhất',
    topicId: 'mang-dem-tan-suat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho dãy N số nguyên a₁, a₂, ..., aₙ. Tìm độ dài lớn nhất của một đoạn con liên tiếp không giảm (aₗ ≤ aₗ₊₁ ≤ ... ≤ aᵣ).',
    inputFormat: 'Dòng đầu chứa N.\nDòng hai chứa N số nguyên a₁, ..., aₙ.',
    outputFormat: 'Một số nguyên là độ dài lớn nhất tìm được.',
    constraintsText: '1 ≤ N ≤ 2×10⁵, |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n2 2 1 3 4 4 2',
    sampleOutput: '4',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    cur = ans = 1
    for i in range(1, n):
        cur = cur + 1 if a[i] >= a[i - 1] else 1
        if cur > ans:
            ans = cur
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long prev_v, cur_v;
    cin >> prev_v;
    int cur = 1, ans = 1;

    for (int i = 1; i < n; i++) {
        cin >> cur_v;
        if (cur_v >= prev_v) cur++;
        else cur = 1;
        if (cur > ans) ans = cur;
        prev_v = cur_v;
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nMột đoạn con liên tiếp không giảm có thể kéo dài từ vị trí trước đó nếu phần tử hiện tại lớn hơn hoặc bằng phần tử liền trước nó. Vì vậy chỉ cần duyệt dãy một lần duy nhất từ trái sang phải và cập nhật độ dài đang mở rộng.\n\n2. Các bước thực hiện\n- Bước 1: Đọc phần tử đầu tiên, khởi tạo độ dài đoạn hiện tại cur = 1 và kết quả lớn nhất ans = 1.\n- Bước 2: Với mỗi phần tử tiếp theo a[i] (i từ 1 đến N - 1):\n  + Nếu a[i] ≥ a[i - 1]: đoạn không giảm tiếp tục dài ra → cur = cur + 1.\n  + Ngược lại (a[i] < a[i - 1]): bắt đầu đoạn mới từ a[i] → cur = 1.\n  + Cập nhật ans = max(ans, cur).\n- Bước 3: In ra ans.\n\n3. Minh họa trên ví dụ (dãy: 2, 2, 1, 3, 4, 4, 2)\n- 2 → cur = 1, ans = 1\n- 2 (≥ 2) → cur = 2, ans = 2\n- 1 (< 2) → cur = 1, ans = 2\n- 3 (≥ 1) → cur = 2 → 4 (≥ 3) → cur = 3 → 4 (≥ 4) → cur = 4, ans = 4\n- 2 (< 4) → cur = 1 → Kết quả cuối: 4.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(N), Bộ nhớ: O(1) nếu đọc cuốn chiếu từng số trong C++.\n- Lưu ý: Đề yêu cầu "không giảm" nên điều kiện là dấu ≥ (lớn hơn HOẶC BẰNG), rất nhiều bạn nhầm sang dấu > dẫn đến mất điểm các test có phần tử liên tiếp bằng nhau.',
    tests: [
      { orderIndex: 1, inputData: '7\n2 2 1 3 4 4 2', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n5 4 3 2 1', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n1 2 3 4 5', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n42', expectedOutput: '1', isSample: false, weight: 1 },
      {
        orderIndex: 5,
        inputData: '8\n1 2 2 3 1 1 1 1',
        expectedOutput: '4',
        isSample: false,
        weight: 1,
      },
    ],
  },
  {
    id: 'DEMTU',
    themisCode: 'DEMTU',
    title: 'Đếm số từ và tìm độ dài từ dài nhất',
    topicId: 'xau-ky-tu',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một xâu ký tự S có thể chứa nhiều dấu cách thừa ở đầu, cuối và giữa các từ. Hãy đếm số lượng từ và tìm độ dài của từ dài nhất trong S.',
    inputFormat: 'Một dòng chứa xâu S (có ít nhất 1 từ).',
    outputFormat: 'Hai số nguyên: số lượng từ và độ dài từ dài nhất, cách nhau 1 dấu cách.',
    constraintsText: '1 ≤ |S| ≤ 10⁶.',
    sampleInput: '  Hoc   sinh gioi  Tin hoc  ',
    sampleOutput: '5 4',
    solutionPython: `import sys

words = sys.stdin.read().split()
if words:
    print(len(words), max(len(w) for w in words))
else:
    print(0, 0)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string w;
    int dem = 0, max_len = 0;
    while (cin >> w) {
        dem++;
        if ((int)w.size() > max_len) max_len = (int)w.size();
    }
    cout << dem << ' ' << max_len << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nThay vì viết vòng lặp tự xử lý từng dấu cách đầu/cuối/giữa dễ sai sót, ta tận dụng cơ chế tách từ có sẵn của ngôn ngữ: mọi khoảng trắng liên tiếp (dấu cách, tab, xuống dòng) đều được tự động bỏ qua để lấy ra đúng từng từ.\n\n2. Các bước thực hiện\n- Trong Python:\n  + Gọi words = sys.stdin.read().split() để tách toàn bộ xâu thành danh sách các từ sạch.\n  + Số lượng từ là len(words); độ dài từ lớn nhất là max(len(w) for w in words).\n- Trong C++:\n  + Dùng vòng lặp while (cin >> w) — mỗi lần lặp cin tự động bỏ qua mọi dấu cách thừa và đọc trọn 1 từ vào w.\n  + Tăng biến đếm dem lên 1 và cập nhật max_len = max(max_len, (int)w.size()).\n\n3. Minh họa trên ví dụ ("  Hoc   sinh gioi  Tin hoc  ")\n- Các từ tách được: "Hoc" (3), "sinh" (4), "gioi" (4), "Tin" (3), "hoc" (3).\n- Tổng số từ = 5, độ dài lớn nhất = 4 → In: 5 4.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(|S|), Bộ nhớ: O(|S|).\n- Lưu ý: Trong Python tuyệt đối KHÔNG dùng split(" ") vì khi có nhiều dấu cách liên tiếp sẽ sinh ra các chuỗi rỗng ""; hãy luôn dùng split() không truyền tham số.',
    tests: [
      {
        orderIndex: 1,
        inputData: '  Hoc   sinh gioi  Tin hoc  ',
        expectedOutput: '5 4',
        isSample: true,
        weight: 1,
      },
      { orderIndex: 2, inputData: 'Python', expectedOutput: '1 6', isSample: false, weight: 1 },
      {
        orderIndex: 3,
        inputData: '   a  bb   ccc  dddd  ',
        expectedOutput: '4 4',
        isSample: false,
        weight: 1,
      },
      {
        orderIndex: 4,
        inputData: 'TinHocTHCS 2026 Themis',
        expectedOutput: '3 10',
        isSample: false,
        weight: 1,
      },
      {
        orderIndex: 5,
        inputData: 'a b c d e f',
        expectedOutput: '6 1',
        isSample: false,
        weight: 1,
      },
    ],
  },
  {
    id: 'SOXAU',
    themisCode: 'SOXAU',
    title: 'Tổng các số nguyên trong xâu',
    topicId: 'xau-ky-tu',
    examId: 'exam-hsg-huyen-01',
    difficulty: 'trung_cap',
    maxScore: 7.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một xâu ký tự S gồm chữ cái, chữ số và dấu cách. Mỗi dãy chữ số liên tiếp tạo thành một số nguyên không âm. Hãy tính tổng tất cả các số xuất hiện trong xâu S.\n\nVí dụ: S = "ab12c305d7" có các số 12, 305, 7 → Tổng = 324.',
    inputFormat: 'Một dòng duy nhất chứa xâu ký tự S.',
    outputFormat: 'Một số nguyên là tổng các số tìm được.',
    constraintsText: '1 ≤ |S| ≤ 10⁶, tổng kết quả không vượt quá 10¹⁸.',
    sampleInput: 'ab12c305d7',
    sampleOutput: '324',
    solutionPython: `import sys

s = sys.stdin.read()
tong = 0
so = 0
for ch in s:
    if '0' <= ch <= '9':
        so = so * 10 + (ord(ch) - 48)
    else:
        tong += so
        so = 0
tong += so
print(tong)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    getline(cin, s);
    long long tong = 0, so = 0;

    for (char ch : s) {
        if (ch >= '0' && ch <= '9') {
            so = so * 10 + (ch - '0');
        } else {
            tong += so;
            so = 0;
        }
    }
    tong += so;
    cout << tong << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nDuyệt từng ký tự trong xâu từ trái sang phải để tích lũy dần các chữ số liên tiếp thành một số nguyên hoàn chỉnh bằng công thức: so = so × 10 + chữ_số. Ngay khi gặp ký tự không phải chữ số, ta cộng số vừa ghép được vào tổng rồi đặt lại biến tạm về 0.\n\n2. Các bước thực hiện\n- Bước 1: Khởi tạo tong = 0, so = 0.\n- Bước 2: Duyệt từng ký tự ch trong xâu S:\n  + Nếu \'0\' ≤ ch ≤ \'9\': cập nhật so = so * 10 + (giá trị chữ số của ch).\n  + Ngược lại: cộng tong += so rồi đặt lại so = 0.\n- Bước 3: Sau khi kết thúc vòng lặp, cộng nốt tong += so (phòng trường hợp xâu kết thúc bằng chữ số).\n- Bước 4: In ra tong.\n\n3. Minh họa trên ví dụ ("ab12c305d7")\n- Gặp \'a\', \'b\': so = 0.\n- Gặp \'1\', \'2\': so = 1 → 12. Gặp \'c\': tong = 12, so = 0.\n- Gặp \'3\', \'0\', \'5\': so = 3 → 30 → 305. Gặp \'d\': tong = 317, so = 0.\n- Gặp \'7\': so = 7. Hết xâu → cộng nốt so: tong = 317 + 7 = 324.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(|S|), Bộ nhớ: O(|S|).\n- Lưu ý: Rất dễ quên bước cộng nốt biến so sau vòng lặp khi xâu kết thúc bằng số! Trong C++ cần dùng getline(cin, s) để đọc trọn dòng kể cả dấu cách, và dùng kiểu long long vì tổng có thể lên tới 10¹⁸.',
    tests: [
      { orderIndex: 1, inputData: 'ab12c305d7', expectedOutput: '324', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: 'abcDEF', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '100 200 300', expectedOutput: '600', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: 'a007b000c10', expectedOutput: '17', isSample: false, weight: 1 },
      {
        orderIndex: 5,
        inputData: '999999999x1',
        expectedOutput: '1000000000',
        isSample: false,
        weight: 1,
      },
    ],
  },
  {
    id: 'CATGO',
    themisCode: 'CATGO',
    title: 'Chặt gỗ lấy ít nhất M mét',
    topicId: 'sap-xep-tim-kiem-nhi-phan',
    examId: 'exam-hsg-huyen-01',
    difficulty: 'trung_cap',
    maxScore: 7.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Có N cây gỗ với chiều cao h₁, h₂, ..., hₙ mét. Đặt lưỡi cưa ở độ cao nguyên H: mọi cây cao hơn H sẽ thu được (hᵢ - H) mét gỗ.\n\nTìm độ cao H nguyên lớn nhất để tổng lượng gỗ thu được ít nhất bằng M mét.',
    inputFormat: 'Dòng đầu chứa N và M.\nDòng hai chứa N số nguyên dương h₁, ..., hₙ.',
    outputFormat: 'Một số nguyên là độ cao H lớn nhất tìm được.',
    constraintsText:
      'Subtask 1 (40%): N ≤ 1000, hᵢ ≤ 10⁴.\nSubtask 2 (60%): 1 ≤ N ≤ 2×10⁵, 1 ≤ hᵢ ≤ 10⁹.',
    sampleInput: '4 7\n20 15 10 17',
    sampleOutput: '15',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n, m = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]

    lo, hi = 0, max(h)
    ans = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        go = 0
        for x in h:
            if x > mid:
                go += x - mid
        if go >= m:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long m;
    if (!(cin >> n >> m)) return 0;

    vector<long long> h(n);
    long long hi = 0;
    for (int i = 0; i < n; i++) {
        cin >> h[i];
        if (h[i] > hi) hi = h[i];
    }

    long long lo = 0, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long go = 0;
        for (long long x : h) {
            if (x > mid) go += x - mid;
        }
        if (go >= m) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nNhận xét tính đơn điệu: đặt lưỡi cưa H càng cao thì tổng lượng gỗ thu được càng ít (và ngược lại). Do đó thay vì thử từng giá trị H từ 0 đến 10⁹ (bị TLE), ta áp dụng Tìm kiếm nhị phân trực tiếp trên đáp án H.\n\n2. Các bước thực hiện\n- Bước 1: Đặt khoảng tìm kiếm lo = 0, hi = max(h[i]), đáp án ans = 0.\n- Bước 2: Khi lo ≤ hi:\n  + Tính giá trị giữa mid = (lo + hi) / 2.\n  + Tính tổng gỗ thu được nếu cưa ở độ cao mid: cộng (x - mid) với mọi cây có x > mid.\n  + Nếu tổng gỗ ≥ M (đủ gỗ): lưu ans = mid và thử nâng độ cao cưa lên (lo = mid + 1) để tìm H lớn nhất.\n  + Ngược lại (thiếu gỗ): bắt buộc hạ lưỡi cưa xuống (hi = mid - 1).\n- Bước 3: In ra ans.\n\n3. Minh họa trên ví dụ (N = 4, M = 7, cây: 20, 15, 10, 17)\n- Khoảng [0, 20]: thử mid = 10 → gỗ = 10+5+0+7 = 22 ≥ 7 → ans = 10, tìm [11, 20].\n- Thử mid = 15 → gỗ = 5+0+0+2 = 7 ≥ 7 → ans = 15, tìm [16, 20].\n- Thử mid = 18 → gỗ = 2 < 7 → tìm [16, 17] → mid = 16 → gỗ = 5 < 7 → dừng, kết quả H = 15.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(N log(max H)) — với N = 2×10⁵ và log₂(10⁹) ≈ 30, chỉ mất ~6×10⁶ phép tính, chạy cực nhanh. Bộ nhớ: O(N).\n- Lưu ý C++: Biến tổng lượng gỗ go và M đều phải dùng long long (vì tổng gỗ có thể lên tới 2×10¹⁴).',
    tests: [
      { orderIndex: 1, inputData: '4 7\n20 15 10 17', expectedOutput: '15', isSample: true, weight: 1 },
      {
        orderIndex: 2,
        inputData: '5 20\n4 42 40 26 46',
        expectedOutput: '36',
        isSample: false,
        weight: 1,
      },
      { orderIndex: 3, inputData: '3 1\n5 5 5', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 15\n5 5 5', expectedOutput: '0', isSample: false, weight: 1 },
      {
        orderIndex: 5,
        inputData: '4 10\n10 20 30 40',
        expectedOutput: '30',
        isSample: false,
        weight: 1,
      },
    ],
  },
  {
    id: 'THUYEN',
    themisCode: 'THUYEN',
    title: 'Số thuyền ít nhất chở học sinh',
    topicId: 'sap-xep-tim-kiem-nhi-phan',
    examId: 'exam-hsg-tinh-02',
    difficulty: 'trung_cap',
    maxScore: 5.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Có N học sinh với cân nặng w₁, w₂, ..., wₙ cần qua sông. Mỗi thuyền chở tối đa 2 học sinh và tổng cân nặng không quá W.\n\nTìm số thuyền ít nhất cần dùng (mọi wᵢ ≤ W).',
    inputFormat: 'Dòng đầu chứa N và W.\nDòng hai chứa N số nguyên dương w₁, ..., wₙ.',
    outputFormat: 'Một số nguyên duy nhất là số thuyền ít nhất.',
    constraintsText: '1 ≤ N ≤ 2×10⁵, 1 ≤ wᵢ ≤ W ≤ 10⁹.',
    sampleInput: '4 10\n7 2 3 9',
    sampleOutput: '3',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n, limit = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    w.sort()

    i, j = 0, n - 1
    thuyen = 0
    while i <= j:
        if i < j and w[i] + w[j] <= limit:
            i += 1
        j -= 1
        thuyen += 1
    print(thuyen)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long limit;
    if (!(cin >> n >> limit)) return 0;

    vector<long long> w(n);
    for (int i = 0; i < n; i++) cin >> w[i];
    sort(w.begin(), w.end());

    int i = 0, j = n - 1, thuyen = 0;
    while (i <= j) {
        if (i < j && w[i] + w[j] <= limit) i++;
        j--;
        thuyen++;
    }
    cout << thuyen << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nÁp dụng chiến lược Tham lam kết hợp Hai con trỏ: bạn nặng nhất hiện tại bắt buộc phải lên thuyền; để tiết kiệm thuyền tối đa, ta nên thử ghép bạn nặng nhất đó với bạn nhẹ nhất còn lại. Nếu ngay cả bạn nhẹ nhất cũng không ghép chung được (vượt quá W) thì bạn nặng nhất chắc chắn phải đi một mình.\n\n2. Các bước thực hiện\n- Bước 1: Sắp xếp mảng cân nặng w tăng dần.\n- Bước 2: Đặt hai con trỏ i = 0 (nhẹ nhất) và j = N - 1 (nặng nhất), biến đếm thuyen = 0.\n- Bước 3: Lặp khi i ≤ j:\n  + Nếu i < j và w[i] + w[j] ≤ W: cho cả hai bạn lên chung 1 thuyền → tăng i lên 1.\n  + Luôn đưa bạn nặng nhất j lên thuyền → giảm j đi 1 và tăng thuyen lên 1.\n- Bước 4: In ra số thuyền.\n\n3. Minh họa trên ví dụ (N = 4, W = 10, cân nặng: 7, 2, 3, 9)\n- Sau khi sắp xếp: [2, 3, 7, 9], i = 0, j = 3.\n- 2 + 9 = 11 > 10 → bạn 9 đi 1 mình (j = 2, thuyen = 1).\n- 2 + 7 = 9 ≤ 10 → ghép (2, 7) (i = 1, j = 1, thuyen = 2).\n- i == j == 1 → bạn 3 đi 1 mình (j = 0, thuyen = 3) → Kết quả: 3.\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(N log N) do bước sắp xếp; vòng lặp hai con trỏ chỉ tốn O(N). Bộ nhớ: O(N).\n- Lưu ý: Khi i == j (còn đúng 1 bạn cuối cùng), điều kiện i < j đảm bảo không cộng trùng cân nặng của chính bạn đó 2 lần.',
    tests: [
      { orderIndex: 1, inputData: '4 10\n7 2 3 9', expectedOutput: '3', isSample: true, weight: 1 },
      {
        orderIndex: 2,
        inputData: '5 100\n50 50 50 50 50',
        expectedOutput: '3',
        isSample: false,
        weight: 1,
      },
      { orderIndex: 3, inputData: '4 5\n5 5 5 5', expectedOutput: '4', isSample: false, weight: 1 },
      {
        orderIndex: 4,
        inputData: '6 10\n1 2 3 7 8 9',
        expectedOutput: '3',
        isSample: false,
        weight: 1,
      },
      { orderIndex: 5, inputData: '1 10\n8', expectedOutput: '1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'BACTANG',
    themisCode: 'BACTANG',
    title: 'Leo cầu thang có bậc hỏng',
    topicId: 'quy-hoach-dong',
    examId: 'exam-hsg-tinh-02',
    difficulty: 'nang_cao',
    maxScore: 5.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cầu thang có N bậc đánh số 1..N. Từ mặt đất (bậc 0), mỗi bước bạn có thể bước 1 hoặc 2 bậc. Có K bậc bị hỏng không được bước lên.\n\nĐếm số cách đi lên bậc N chia lấy dư cho 1000000007 (10⁹ + 7).',
    inputFormat:
      'Dòng đầu chứa N và K.\nNếu K > 0, dòng hai chứa K chỉ số bậc hỏng.',
    outputFormat: 'Một số nguyên là số cách đi modulo 10⁹ + 7.',
    constraintsText: '1 ≤ N ≤ 2×10⁵, 0 ≤ K ≤ N.',
    sampleInput: '5 1\n3',
    sampleOutput: '2',
    solutionPython: `import sys

MOD = 1000000007
data = sys.stdin.read().split()
if data:
    n, k = int(data[0]), int(data[1])
    hong = [False] * (n + 1)
    for i in range(2, 2 + k):
        pos = int(data[i])
        if 1 <= pos <= n:
            hong[pos] = True

    dp = [0] * (n + 1)
    dp[0] = 1
    if not hong[1]:
        dp[1] = 1
    for i in range(2, n + 1):
        if not hong[i]:
            dp[i] = (dp[i - 1] + dp[i - 2]) % MOD
    print(dp[n])
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const int MOD = 1000000007;
    int n, k;
    if (!(cin >> n >> k)) return 0;

    vector<bool> hong(n + 1, false);
    for (int i = 0; i < k; i++) {
        int pos;
        cin >> pos;
        if (pos >= 1 && pos <= n) hong[pos] = true;
    }

    vector<int> dp(n + 1, 0);
    dp[0] = 1;
    if (!hong[1]) dp[1] = 1;

    for (int i = 2; i <= n; i++) {
        if (!hong[i]) dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;
    }
    cout << dp[n] << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nĐây là bài toán Quy hoạch động 1 chiều kinh điển. Để bước tới bậc thứ i (nếu bậc i không hỏng), bước cuối cùng ta chỉ có thể đi 1 bậc từ (i - 1) hoặc đi 2 bậc từ (i - 2). Do đó số cách lên bậc i bằng tổng số cách lên bậc (i - 1) và bậc (i - 2).\n\n2. Các bước thực hiện\n- Bước 1: Dùng mảng đánh dấu hong[1..N] lưu các bậc bị hỏng.\n- Bước 2: Tạo mảng dp[0..N] với dp[0] = 1 (có 1 cách đứng ở mặt đất). Nếu bậc 1 không hỏng thì dp[1] = 1, ngược lại dp[1] = 0.\n- Bước 3: Duyệt i từ 2 đến N:\n  + Nếu bậc i bị hỏng → dp[i] = 0 (không thể đứng lên bậc này).\n  + Ngược lại → dp[i] = (dp[i - 1] + dp[i - 2]) % 1000000007.\n- Bước 4: In ra dp[N].\n\n3. Minh họa trên ví dụ (N = 5, K = 1, bậc hỏng = 3)\n- dp[0] = 1, dp[1] = 1, dp[2] = dp[1] + dp[0] = 2.\n- Bậc 3 hỏng → dp[3] = 0.\n- dp[4] = dp[3] + dp[2] = 0 + 2 = 2.\n- dp[5] = dp[4] + dp[3] = 2 + 0 = 2 → Kết quả: 2 (hai cách: 0→1→2→4→5 và 0→2→4→5).\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(N), Bộ nhớ: O(N).\n- Lưu ý: Phải chia lấy dư cho 10⁹ + 7 NGAY Ở MỖI BƯỚC cộng để tránh tràn số nguyên (C++) hoặc số nguyên lớn làm chậm chương trình (Python). Không dùng đệ quy thuần vì sẽ bị TLE (O(2ᴺ)) hoặc tràn ngăn xếp.',
    tests: [
      { orderIndex: 1, inputData: '5 1\n3', expectedOutput: '2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 0', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '6 2\n2 4', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 2\n2 3', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '10 0', expectedOutput: '89', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TONGMAX',
    themisCode: 'TONGMAX',
    title: 'Đoạn con liên tiếp có tổng lớn nhất',
    topicId: 'cong-don-tham-lam',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho dãy N số nguyên a₁, a₂, ..., aₙ (có thể gồm cả số dương, số 0 và số âm). Tìm tổng lớn nhất của một đoạn con liên tiếp khác rỗng.',
    inputFormat: 'Dòng đầu chứa N.\nDòng hai chứa N số nguyên a₁, ..., aₙ.',
    outputFormat: 'Một số nguyên là tổng đoạn con lớn nhất.',
    constraintsText: 'Subtask 1 (40%): N ≤ 2000.\nSubtask 2 (60%): 1 ≤ N ≤ 2×10⁵, |aᵢ| ≤ 10⁹.',
    sampleInput: '8\n-2 -3 4 -1 -2 1 5 -3',
    sampleOutput: '7',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    cur = best = int(data[1])
    for i in range(2, 1 + n):
        x = int(data[i])
        cur = x if cur + x < x else cur + x
        if cur > best:
            best = cur
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    long long x;
    cin >> x;
    long long cur = x, best = x;

    for (int i = 1; i < n; i++) {
        cin >> x;
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation:
      '1. Ý tưởng thuật toán\nDuyệt mọi cặp đoạn [l, r] tốn O(N²) → TLE trên N = 2×10⁵. Áp dụng Thuật toán Kadane: tại mỗi phần tử x, tổng đoạn con lớn nhất kết thúc ngay tại x chỉ có 2 lựa chọn: hoặc nối tiếp vào đoạn tối ưu trước đó (cur + x), hoặc bỏ đoạn trước đi và bắt đầu đoạn mới từ chính x (khi cur < 0).\n\n2. Các bước thực hiện\n- Bước 1: Đọc phần tử đầu tiên a[0], khởi tạo cur = a[0] và best = a[0].\n- Bước 2: Duyệt từng phần tử x từ vị trí thứ 2 đến N:\n  + cur = max(x, cur + x).\n  + best = max(best, cur).\n- Bước 3: In ra best.\n\n3. Minh họa trên ví dụ (dãy: -2, -3, 4, -1, -2, 1, 5, -3)\n- Khởi tạo: cur = -2, best = -2.\n- x = -3: cur = max(-3, -5) = -3, best = -2.\n- x = 4: cur = max(4, 1) = 4, best = 4.\n- x = -1 → cur = 3; x = -2 → cur = 1; x = 1 → cur = 2.\n- x = 5: cur = max(5, 7) = 7, best = 7.\n- x = -3: cur = 4, best vẫn là 7 → Kết quả: 7 (đoạn 4, -1, -2, 1, 5).\n\n4. Độ phức tạp & Lưu ý tránh mất điểm\n- Thời gian: O(N), Bộ nhớ: O(1).\n- Lưu ý cực quan trọng: Đề yêu cầu đoạn con KHÁC RỖNG nên tuyệt đối KHÔNG khởi tạo best = 0! Nếu toàn bộ dãy là số âm (VD: -5, -2, -8, -3), khởi tạo best = 0 sẽ in sai thành 0 thay vì -2; hãy luôn khởi tạo best = a[0].',
    tests: [
      {
        orderIndex: 1,
        inputData: '8\n-2 -3 4 -1 -2 1 5 -3',
        expectedOutput: '7',
        isSample: true,
        weight: 1,
      },
      { orderIndex: 2, inputData: '4\n-5 -2 -8 -3', expectedOutput: '-2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n1 2 3 4 5', expectedOutput: '15', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n-100', expectedOutput: '-100', isSample: false, weight: 1 },
      {
        orderIndex: 5,
        inputData: '6\n3 -2 5 -1 2 -4',
        expectedOutput: '7',
        isSample: false,
        weight: 1,
      },
    ],
  },
  ...IF_THEN_PROBLEMS,
  ...LOOP_PROBLEMS,
  ...ARRAY1D_PROBLEMS,
  ...LUA_BO_PROBLEMS,
  ...DOAN_CON_PROBLEMS,
  ...DAY_CON_MAX_PROBLEMS,
  ...CHUONG_TRINH_CON_PROBLEMS,
  ...MANG_CONG_DON_PROBLEMS,
  ...SO_TRUOT_PROBLEMS,
  ...HAI_CON_TRO_PROBLEMS,
  ...TIM_KIEM_NHI_PHAN_PROBLEMS,
  ...SO_LON_PROBLEMS,
  ...SO_NGUYEN_TO_PROBLEMS,
];
