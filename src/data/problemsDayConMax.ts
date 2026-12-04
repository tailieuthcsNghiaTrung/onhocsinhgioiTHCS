import type { SeedProblem } from './seedCatalog';

export const DAY_CON_MAX_PROBLEMS: SeedProblem[] = [
  {
    id: 'DCLN01',
    themisCode: 'DCLN01',
    title: 'Bài 01: Dãy con bất kỳ (không cần liên tiếp) có tổng lớn nhất',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy chọn ra một dãy con KHÁC RỖNG (các phần tử không nhất thiết đứng liên tiếp nhau) sao cho tổng các phần tử được chọn là lớn nhất có thể.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN01.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng lớn nhất của một dãy con khác rỗng.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6\n-3 5 -1 8 0 -4',
    sampleOutput: '13',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    pos_sum = 0
    has_pos = False
    mx = a[0]
    for x in a:
        if x > mx:
            mx = x
        if x > 0:
            pos_sum += x
            has_pos = True
    print(pos_sum if has_pos else mx)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long posSum = 0, mx = 0;
    bool hasPos = false;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (i == 0 || x > mx) mx = x;
        if (x > 0) {
            posSum += x;
            hasPos = true;
        }
    }
    cout << (hasPos ? posSum : mx) << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vì các phần tử được chọn KHÔNG cần đứng liên tiếp nhau:
  + Nếu mảng có ít nhất một số dương, ta chỉ cần chọn TẤT CẢ các số dương để tổng lớn nhất.
  + Nếu mảng không có số dương nào (toàn số âm hoặc số 0), vì dãy con phải KHÁC RỖNG nên cách tối ưu nhất là chọn đúng 1 phần tử lớn nhất (max của mảng).

2. Các bước thực hiện
- Bước 1: Đọc N và lần lượt từng số x.
- Bước 2: Đồng thời tính tổng các số dương posSum (kèm cờ hasPos) và tìm giá trị lớn nhất mx.
- Bước 3: Nếu hasPos là True in posSum, ngược lại in mx.

3. Minh họa trên ví dụ
- Mảng [-3, 5, -1, 8, 0, -4] có các số dương là 5 và 8 → tổng lớn nhất = 5 + 8 = 13.
- Nếu mảng toàn số âm [-7, -2, -9] → không có số dương → chọn phần tử lớn nhất là -2.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Quên kiểm tra trường hợp mảng toàn số âm là lỗi rất hay gặp (in sai thành 0 thay vì số âm lớn nhất).`,
    tests: [
      { orderIndex: 1, inputData: '6\n-3 5 -1 8 0 -4\n', expectedOutput: '13', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-7 -2 -9 -5\n', expectedOutput: '-2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n-5 0 -2\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4\n1000000000 1000000000 1000000000 1000000000\n', expectedOutput: '4000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1\n-100\n', expectedOutput: '-100', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN02',
    themisCode: 'DCLN02',
    title: 'Bài 02: Đoạn con liên tiếp có tổng lớn nhất (Kadane)',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG [L, R] (1 ≤ L ≤ R ≤ N).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN02.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng lớn nhất của một đoạn con liên tiếp khác rỗng.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6\n-2 4 -1 3 -5 2',
    sampleOutput: '6',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cur = a[0]
    best = a[0]
    for i in range(1, n):
        cur = a[i] if a[i] > cur + a[i] else cur + a[i]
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
        if (cur > best) best = cur;
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Áp dụng Thuật toán Kadane O(N): tại mỗi phần tử x, tổng lớn nhất của đoạn con kết thúc tại x là max(x, cur + x) — hoặc nối tiếp đoạn trước nếu cur > 0, hoặc bỏ đoạn trước và bắt đầu lại tại x.

2. Các bước thực hiện
- Bước 1: Đọc phần tử đầu tiên, khởi tạo cur = a[0] và best = a[0].
- Bước 2: Duyệt các phần tử còn lại: cur = max(x, cur + x) và best = max(best, cur).
- Bước 3: In ra best.

3. Minh họa trên ví dụ
- Dãy [-2, 4, -1, 3, -5, 2] → đoạn tối ưu là [4, -1, 3] có tổng bằng 6.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Khởi tạo cur = best = a[0] và dùng kiểu long long để tránh tràn số khi N = 2×10⁵.`,
    tests: [
      { orderIndex: 1, inputData: '6\n-2 4 -1 3 -5 2\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-8 -3 -6 -2\n', expectedOutput: '-2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n1 2 3 4 5\n', expectedOutput: '15', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '7\n3 -2 5 -1 2 -10 4\n', expectedOutput: '7', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1\n-50\n', expectedOutput: '-50', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN03',
    themisCode: 'DCLN03',
    title: 'Bài 03: Truy vết vị trí [L, R] của đoạn con tổng lớn nhất',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ (đánh số từ 1 đến N). Hãy tìm đoạn con liên tiếp khác rỗng [L, R] có tổng lớn nhất và in ra tổng lớn nhất đó cùng hai chỉ số L, R.\n\nNếu có nhiều đoạn cùng đạt tổng lớn nhất, hãy chọn đoạn có chỉ số kết thúc R nhỏ nhất; nếu vẫn bằng nhau thì chọn đoạn có chỉ số bắt đầu L nhỏ nhất.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN03.INP).',
    outputFormat: 'Ghi ba số nguyên cách nhau một dấu cách: tổng lớn nhất, chỉ số L và chỉ số R (1-indexed).',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6\n-2 4 -1 3 -5 2',
    sampleOutput: '6 2 4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cur = a[0]
    start = 1
    best = a[0]
    best_l = 1
    best_r = 1
    for i in range(1, n):
        if cur < 0:
            cur = a[i]
            start = i + 1
        else:
            cur += a[i]
        if cur > best:
            best = cur
            best_l = start
            best_r = i + 1
    print(best, best_l, best_r)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long cur = a[0], best = a[0];
    int start = 1, bestL = 1, bestR = 1;
    for (int i = 1; i < n; i++) {
        if (cur < 0) {
            cur = a[i];
            start = i + 1;
        } else {
            cur += a[i];
        }
        if (cur > best) {
            best = cur;
            bestL = start;
            bestR = i + 1;
        }
    }
    cout << best << " " << bestL << " " << bestR << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Mở rộng Thuật toán Kadane bằng cách lưu thêm điểm bắt đầu start của đoạn đang xét.
- Khi cur < 0, việc cộng tiếp vào chỉ làm giảm tổng nên ta cắt bỏ đoạn cũ, bắt đầu lại tại i + 1 (1-indexed). Khi cur >= 0, ta giữ nguyên start cũ (nhờ vậy nếu cur == 0 vẫn ưu tiên L nhỏ nhất).
- Chỉ cập nhật (best, bestL, bestR) khi cur > best (dấu lớn hơn ngặt) để luôn ưu tiên R nhỏ nhất!

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a. Khởi tạo cur = best = a[0], start = bestL = bestR = 1.
- Bước 2: Duyệt i từ 1 đến N - 1: nếu cur < 0 đặt lại cur = a[i], start = i + 1; ngược lại cur += a[i].
- Bước 3: Nếu cur > best thì cập nhật best = cur, bestL = start, bestR = i + 1.
- Bước 4: In best, bestL, bestR.

3. Minh họa trên ví dụ
- Dãy [-2, 4, -1, 3, -5, 2]: tại i=1 (giá trị 4), cur cũ = -2 < 0 nên start = 2; tới i=3 (giá trị 3) tổng đạt 6 → kết quả "6 2 4".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Nhớ chuyển đổi sang vị trí 1-indexed (i + 1) khi lưu start và bestR.`,
    tests: [
      { orderIndex: 1, inputData: '6\n-2 4 -1 3 -5 2\n', expectedOutput: '6 2 4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-5 -2 -9 -2\n', expectedOutput: '-2 2 2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n1 2 3 4 5\n', expectedOutput: '15 1 5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n0 3 -1 2 -5\n', expectedOutput: '4 1 4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n5 -10 2 3 -10 5\n', expectedOutput: '5 1 1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN04',
    themisCode: 'DCLN04',
    title: 'Bài 04: Đoạn con liên tiếp không giảm dài nhất',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm độ dài lớn nhất của một đoạn con liên tiếp gồm các phần tử không giảm (aᵢ ≤ aᵢ₊₁ với mọi vị trí liên tiếp trong đoạn).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN04.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn con liên tiếp không giảm dài nhất.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '8\n5 2 2 3 7 1 4 4',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cur = 1
    best = 1
    for i in range(1, n):
        if a[i] >= a[i - 1]:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 1
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int cur = 1, best = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] >= a[i - 1]) {
            cur++;
            if (cur > best) best = cur;
        } else {
            cur = 1;
        }
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Duyệt một lượt từ trái sang phải, dùng cur lưu độ dài đoạn không giảm kết thúc tại i.
- Nếu a[i] >= a[i - 1] (cho phép dấu bằng!) thì nối dài cur += 1 và cập nhật best; ngược lại đặt cur = 1.

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a. Khởi tạo cur = 1, best = 1.
- Bước 2: Lặp i từ 1 đến N - 1: nếu a[i] >= a[i - 1] tăng cur và cập nhật best; ngược lại đặt cur = 1.
- Bước 3: In best.

3. Minh họa trên ví dụ
- Dãy [5, 2, 2, 3, 7, 1, 4, 4] có đoạn không giảm dài nhất là [2, 2, 3, 7] độ dài 4.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Khác với tăng ngặt (>), dãy không giảm dùng dấu >= nên các số bằng nhau liên tiếp được tính nối tiếp nhau.`,
    tests: [
      { orderIndex: 1, inputData: '8\n5 2 2 3 7 1 4 4\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n5 4 3 2 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n7 7 7 7 7\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n-10\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n1 2 1 2 2 3\n', expectedOutput: '4', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN05',
    themisCode: 'DCLN05',
    title: 'Bài 05: Đoạn con liên tiếp đan dấu dài nhất',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên KHÁC 0: a₁, a₂, ..., aₙ. Một đoạn con liên tiếp được gọi là đan dấu nếu hai phần tử bất kỳ đứng kề nhau trong đoạn luôn trái dấu nhau (một số dương và một số âm).\n\nHãy tìm độ dài lớn nhất của một đoạn con liên tiếp đan dấu.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên khác 0 (hoặc tệp DCLN05.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn con liên tiếp đan dấu dài nhất.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ |aᵢ| ≤ 10⁹.',
    sampleInput: '8\n3 -2 5 -1 -4 6 -2 9',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cur = 1
    best = 1
    for i in range(1, n):
        if (a[i] > 0) != (a[i - 1] > 0):
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 1
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int cur = 1, best = 1;
    for (int i = 1; i < n; i++) {
        if ((a[i] > 0) != (a[i - 1] > 0)) {
            cur++;
            if (cur > best) best = cur;
        } else {
            cur = 1;
        }
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Hai số khác 0 trái dấu nhau khi và chỉ khi (a[i] > 0) != (a[i - 1] > 0).
- Cách kiểm tra dấu trực tiếp này an toàn 100% (không bị tràn số 64-bit như khi viết a[i] * a[i - 1] < 0 nếu |a[i]| lớn!).

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a. Khởi tạo cur = 1, best = 1.
- Bước 2: Lặp i từ 1 đến N - 1: nếu a[i] và a[i - 1] trái dấu thì cur += 1 và cập nhật best; ngược lại cur = 1.
- Bước 3: In ra best.

3. Minh họa trên ví dụ
- Dãy [3, -2, 5, -1, -4, 6, -2, 9] gồm hai đoạn đan dấu: [3, -2, 5, -1] (dài 4) và [-4, 6, -2, 9] (dài 4) → lớn nhất là 4.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Tránh kiểm tra trái dấu bằng phép nhân a[i] * a[i - 1] < 0 với kiểu int vì 10⁹ × 10⁹ sẽ tràn số 32-bit; so sánh (a[i] > 0) != (a[i - 1] > 0) luôn nhanh và không bao giờ tràn số.`,
    tests: [
      { orderIndex: 1, inputData: '8\n3 -2 5 -1 -4 6 -2 9\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n1 2 3 4\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n-1 2 -3 4 -5\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n-7\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n1000000000 -1000000000 1000000000 5 -5 5\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN06',
    themisCode: 'DCLN06',
    title: 'Bài 06: Dãy con tăng ngặt dài nhất (LIS — O(N log N))',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Một dãy con (không nhất thiết gồm các phần tử liên tiếp, nhưng giữ nguyên thứ tự trước sau) được gọi là tăng ngặt nếu mỗi phần tử đứng sau lớn hơn hẳn phần tử đứng trước nó.\n\nHãy tìm độ dài lớn nhất của một dãy con tăng ngặt (Longest Increasing Subsequence — LIS).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN06.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài dãy con tăng ngặt dài nhất.',
    constraintsText: 'Subtask 1 (50%): 1 ≤ N ≤ 2000.\nSubtask 2 (50%): 1 ≤ N ≤ 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '8\n10 9 2 5 3 7 101 18',
    sampleOutput: '4',
    solutionPython: `import sys
from bisect import bisect_left

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    tails = []
    for x in data[1 : n + 1]:
        pos = bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    print(len(tails))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> tails;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Quy hoạch động O(N²) chỉ đủ qua Subtask 1 (N ≤ 2000). Để đạt điểm tuyệt đối trên N = 10⁵, ta tối ưu xuống O(N log N):
- Duy trì mảng tails luôn tăng ngặt, trong đó tails[k] lưu giá trị kết thúc NHỎ NHẤT có thể của một dãy con tăng độ dài k + 1.
- Khi gặp phần tử x mới, tìm vị trí đầu tiên pos sao cho tails[pos] ≥ x (bisect_left / lower_bound): nếu không có (pos == len(tails)) thì nối thêm x mở rộng độ dài LIS; ngược lại thay tails[pos] = x để "đẹp hơn" cho các phần tử sau nối vào.

2. Các bước thực hiện
- Bước 1: Đọc N và khởi tạo mảng rỗng tails.
- Bước 2: Với mỗi x trong mảng, tìm vị trí pos = lower_bound(tails, x).
- Bước 3: Nếu pos ở cuối mảng thì push_back(x), ngược lại gán tails[pos] = x.
- Bước 4: Độ dài mảng tails chính là độ dài LIS.

3. Minh họa trên ví dụ
- Dãy [10, 9, 2, 5, 3, 7, 101, 18]:
  + tails biến đổi: [10] → [9] → [2] → [2,5] → [2,3] → [2,3,7] → [2,3,7,101] → [2,3,7,18].
  + Độ dài cuối cùng = 4 (tương ứng dãy con [2, 3, 7, 18] hoặc [2, 3, 7, 101]).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N log N), bộ nhớ O(N).
- Lưu ý: Với dãy TĂNG NGẶT bắt buộc dùng bisect_left / lower_bound (vị trí đầu tiên ≥ x).`,
    tests: [
      { orderIndex: 1, inputData: '8\n10 9 2 5 3 7 101 18\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n7 7 7 7 7\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '6\n6 5 4 3 2 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '7\n1 2 3 4 5 6 7\n', expectedOutput: '7', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '9\n3 1 5 2 6 4 9 7 8\n', expectedOutput: '5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN07',
    themisCode: 'DCLN07',
    title: 'Bài 07: Dãy con không giảm dài nhất (LNDS — O(N log N))',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm độ dài lớn nhất của một dãy con (không nhất thiết liên tiếp) KHÔNG GIẢM, tức là mỗi phần tử đứng sau lớn hơn hoặc bằng (≥) phần tử đứng trước nó.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN07.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài dãy con không giảm dài nhất.',
    constraintsText: '1 ≤ N ≤ 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n3 1 2 2 1 3 2',
    sampleOutput: '4',
    solutionPython: `import sys
from bisect import bisect_right

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    tails = []
    for x in data[1 : n + 1]:
        pos = bisect_right(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    print(len(tails))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> tails;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        auto it = upper_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tương tự bài DCLN06, nhưng vì dãy KHÔNG GIẢM cho phép các phần tử bằng nhau đứng nối tiếp nhau (≤), ta chỉ cần đổi đúng 1 hàm tìm kiếm nhị phân:
  + Dùng bisect_right (Python) / upper_bound (C++) để tìm vị trí đầu tiên LỚN HƠN HẲN x (> x).
  + Nhờ vậy, khi x bằng phần tử cuối của tails, x sẽ được nối thêm vào cuối thay vì ghi đè!

2. Các bước thực hiện
- Bước 1: Đọc N và khởi tạo mảng tails.
- Bước 2: Với mỗi x: tìm pos = upper_bound(tails, x); nếu ở cuối thì thêm x, ngược lại thay tails[pos] = x.
- Bước 3: In kích thước mảng tails.

3. Minh họa trên ví dụ
- Dãy [3, 1, 2, 2, 1, 3, 2]: dãy con không giảm dài nhất là [1, 2, 2, 3] hoặc [1, 2, 2, 2] đều có độ dài 4.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N log N), bộ nhớ O(N).
- Lưu ý: Ghi nhớ cặp đôi vàng: Tăng ngặt → lower_bound / bisect_left; Không giảm → upper_bound / bisect_right.`,
    tests: [
      { orderIndex: 1, inputData: '7\n3 1 2 2 1 3 2\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n7 7 7 7 7\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n5 4 3 2 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '6\n-2 -2 -1 -3 -1 0\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1\n10\n', expectedOutput: '1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN08',
    themisCode: 'DCLN08',
    title: 'Bài 08: Dãy con tăng ngặt có tổng lớn nhất (MSIS)',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ. Hãy tìm TỔNG lớn nhất của một dãy con (không nhất thiết liên tiếp) tăng ngặt (a_{i₁} < a_{i₂} < ... < a_{iₖ}).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp DCLN08.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng lớn nhất của một dãy con tăng ngặt.',
    constraintsText: '1 ≤ N ≤ 2000; 1 ≤ aᵢ ≤ 10⁹.',
    sampleInput: '7\n1 101 2 3 100 4 5',
    sampleOutput: '106',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    dp = a[:]
    for i in range(n):
        best_prev = 0
        ai = a[i]
        for j in range(i):
            if a[j] < ai and dp[j] > best_prev:
                best_prev = dp[j]
        dp[i] = best_prev + ai
    print(max(dp))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n), dp(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long bestPrev = 0;
        for (int j = 0; j < i; j++) {
            if (a[j] < a[i] && dp[j] > bestPrev) {
                bestPrev = dp[j];
            }
        }
        dp[i] = bestPrev + a[i];
        if (dp[i] > ans) ans = dp[i];
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Quy hoạch động 1 chiều: gọi dp[i] là tổng lớn nhất của một dãy con tăng ngặt kết thúc đúng tại phần tử a[i].
- Để tạo dãy con kết thúc tại i, ta có thể nối a[i] vào sau bất kỳ vị trí j < i nào thỏa mãn a[j] < a[i]:
  dp[i] = a[i] + max(0, max_{j < i, a[j] < a[i]} dp[j]).

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a.
- Bước 2: Với mỗi i từ 0 đến N - 1, duyệt j từ 0 đến i - 1 tìm bestPrev lớn nhất thỏa a[j] < a[i].
- Bước 3: Gán dp[i] = bestPrev + a[i] và cập nhật đáp án ans = max(ans, dp[i]).
- Bước 4: In ra ans.

3. Minh họa trên ví dụ
- Dãy [1, 101, 2, 3, 100, 4, 5]:
  + Dãy tăng dài nhất là [1, 2, 3, 4, 5] nhưng tổng chỉ là 15.
  + Dãy tăng có tổng lớn nhất là [1, 2, 3, 100] có tổng 106!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N²) (với N ≤ 2000 chỉ ~2 triệu phép toán, chạy vài mili-giây), bộ nhớ O(N).
- Lưu ý: Tổng có thể đạt 2000 × 10⁹ = 2×10¹² nên C++ phải dùng kiểu long long cho mảng dp.`,
    tests: [
      { orderIndex: 1, inputData: '7\n1 101 2 3 100 4 5\n', expectedOutput: '106', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n10 5 4 3\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n3 4 5 10 1\n', expectedOutput: '22', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n8 8 8 8 8\n', expectedOutput: '8', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4\n1000000000 1000000001 1000000002 50\n', expectedOutput: '3000000003', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN09',
    themisCode: 'DCLN09',
    title: 'Bài 09: Dãy con không kề nhau có tổng lớn nhất (DP O(N))',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy chọn ra một dãy con KHÁC RỖNG sao cho không có hai phần tử nào được chọn đứng kề nhau trong mảng ban đầu và tổng các phần tử được chọn là lớn nhất có thể.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN09.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng lớn nhất tìm được.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6\n3 2 7 10 -5 8',
    sampleOutput: '21',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    if n == 1:
        print(a[0])
    else:
        prev2 = a[0]
        prev1 = max(a[0], a[1])
        for i in range(2, n):
            take = (prev2 if prev2 > 0 else 0) + a[i]
            cur = prev1 if prev1 > take else take
            prev2, prev1 = prev1, cur
        print(prev1)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    if (n == 1) {
        cout << a[0] << "\\n";
        return 0;
    }
    long long prev2 = a[0];
    long long prev1 = max(a[0], a[1]);
    for (int i = 2; i < n; i++) {
        long long take = max(0LL, prev2) + a[i];
        long long cur = max(prev1, take);
        prev2 = prev1;
        prev1 = cur;
    }
    cout << prev1 << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Quy hoạch động 1 chiều tối ưu bộ nhớ O(1): gọi dp[i] là tổng lớn nhất của một dãy con khác rỗng không kề nhau xét trong đoạn từ a[0] đến a[i].
- Tại vị trí i có 2 lựa chọn:
  + Không chọn a[i]: giữ nguyên dp[i - 1].
  + Chọn a[i]: có thể chỉ lấy mình a[i] (nếu dp[i - 2] < 0) hoặc ghép với dp[i - 2] → take = max(0, dp[i - 2]) + a[i].
  + Công thức: dp[i] = max(dp[i - 1], max(0, dp[i - 2]) + a[i]).

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a. Nếu N == 1 in ngay a[0].
- Bước 2: Khởi tạo prev2 = a[0], prev1 = max(a[0], a[1]).
- Bước 3: Lặp i từ 2 đến N - 1 tính cur rồi trượt prev2 = prev1, prev1 = cur.
- Bước 4: In ra prev1.

3. Minh họa trên ví dụ
- Mảng [3, 2, 7, 10, -5, 8]: chọn các vị trí a[0]=3, a[3]=10, a[5]=8 (không có hai phần tử nào kề nhau!) → tổng 3 + 10 + 8 = 21.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1) (chỉ cần 2 biến prev2, prev1).
- Lưu ý: Nhờ viết max(0, prev2) + a[i], công thức tự động xử lý đúng cả khi mảng chứa toàn số âm (trả về phần tử âm lớn nhất).`,
    tests: [
      { orderIndex: 1, inputData: '6\n3 2 7 10 -5 8\n', expectedOutput: '21', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-5 -2 -9 -3\n', expectedOutput: '-2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n5 5 10 100 10\n', expectedOutput: '105', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n42\n', expectedOutput: '42', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n10 -1 -1 10 -1\n', expectedOutput: '20', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DCLN10',
    themisCode: 'DCLN10',
    title: 'Bài 10: Đoạn con tổng lớn nhất trên mảng vòng tròn',
    topicId: 'chuyen-de-day-con-lon-nhat',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng vòng tròn gồm N số nguyên a₁, a₂, ..., aₙ (phần tử aₙ đứng liền kề ngay trước a₁). Hãy tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG trên mảng vòng tròn đó (mỗi vị trí chỉ được lấy tối đa một lần).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DCLN10.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng đoạn con liên tiếp lớn nhất trên mảng vòng tròn.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5\n5 -3 5 -2 4',
    sampleOutput: '12',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    total = a[0]
    cur_max = max_k = a[0]
    cur_min = min_k = a[0]
    for i in range(1, n):
        x = a[i]
        total += x
        cur_max = x if x > cur_max + x else cur_max + x
        if cur_max > max_k:
            max_k = cur_max
        cur_min = x if x < cur_min + x else cur_min + x
        if cur_min < min_k:
            min_k = cur_min
    if max_k < 0:
        print(max_k)
    else:
        print(max(max_k, total - min_k))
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
    long long total = x;
    long long curMax = x, maxK = x;
    long long curMin = x, minK = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        total += x;
        curMax = max(x, curMax + x);
        maxK = max(maxK, curMax);
        curMin = min(x, curMin + x);
        minK = min(minK, curMin);
    }
    if (maxK < 0) {
        cout << maxK << "\\n";
    } else {
        cout << max(maxK, total - minK) << "\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Một đoạn con trên mảng vòng tròn chỉ có đúng 2 khả năng:
  + Khả năng 1 (không vòng qua ranh giới cuối-đầu): tổng lớn nhất chính là kết quả Kadane thông thường (maxK).
  + Khả năng 2 (có vòng từ cuối nối sang đầu): phần bị BỎ ĐI ở giữa mảng lại là một đoạn con liên tiếp thông thường! Muốn phần giữ lại lớn nhất thì phần bỏ đi ở giữa phải có tổng NHỎ NHẤT (minK) → tổng phần giữ lại bằng (total − minK).
- Trường hợp đặc biệt: nếu mảng gồm TOÀN SỐ ÂM (maxK < 0), khi đó minK == total nên total - minK == 0 (tương ứng bỏ hết cả mảng — rỗng, không hợp lệ!). Khi đó đáp án bắt buộc là maxK.

2. Các bước thực hiện
- Bước 1: Đọc phần tử đầu, khởi tạo total = curMax = maxK = curMin = minK = a[0].
- Bước 2: Duyệt phần còn lại: đồng thời tính tổng mảng total, Kadane lớn nhất maxK và Kadane nhỏ nhất minK.
- Bước 3: Nếu maxK < 0 in maxK; ngược lại in max(maxK, total - minK).

3. Minh họa trên ví dụ
- Mảng vòng [5, -3, 5, -2, 4]: total = 9, maxK = 9 (cả mảng), minK = -3 (phần tử -3).
- Vòng qua cuối-đầu lấy [5, -2, 4, 5] = total - (-3) = 9 - (-3) = 12!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Quên nhánh "if (maxK < 0)" sẽ bị sai WA ngay trên test mảng toàn số âm.`,
    tests: [
      { orderIndex: 1, inputData: '5\n5 -3 5 -2 4\n', expectedOutput: '12', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-5 -2 -8 -3\n', expectedOutput: '-2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n1 -2 3 -2\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3\n5 -3 5\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n3 -1 2 -1 3\n', expectedOutput: '7', isSample: false, weight: 1 },
    ],
  },
];
