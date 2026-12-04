import type { SeedProblem } from './seedCatalog';

export const DOAN_CON_PROBLEMS: SeedProblem[] = [
  {
    id: 'DC01',
    themisCode: 'DC01',
    title: 'Bài 01: Tổng lớn nhất của đoạn con độ dài đúng K',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên dương K (1 ≤ K ≤ N). Hãy tìm tổng lớn nhất trong tất cả các đoạn con liên tiếp có độ dài đúng bằng K.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC01.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng lớn nhất của đoạn con liên tiếp độ dài K.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6 3\n2 -1 5 3 -2 4',
    sampleOutput: '7',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    cur = sum(a[:k])
    best = cur
    for i in range(k, n):
        cur += a[i] - a[i - k]
        if cur > best:
            best = cur
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long cur = 0;
    for (int i = 0; i < k; i++) cur += a[i];
    long long best = cur;
    for (int i = k; i < n; i++) {
        cur += a[i] - a[i - k];
        if (cur > best) best = cur;
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sử dụng kỹ thuật Cửa sổ trượt cố định độ dài K (Sliding Window).
- Tính tổng K phần tử đầu tiên cur. Khi trượt cửa sổ sang phải 1 vị trí (đến chỉ số i), chỉ cần cộng phần tử mới a[i] và trừ phần tử vừa trượt khỏi cửa sổ a[i - k] trong O(1).

2. Các bước thực hiện
- Bước 1: Đọc N, K và mảng a.
- Bước 2: Tính cur = tổng a[0..k-1] và khởi tạo best = cur.
- Bước 3: Lặp i từ k đến N - 1: cập nhật cur += a[i] - a[i - k], rồi best = max(best, cur).
- Bước 4: In ra best.

3. Minh họa trên ví dụ
- K = 3, mảng [2, -1, 5, 3, -2, 4]:
  + [2, -1, 5] → 6
  + [-1, 5, 3] → 7
  + [5, 3, -2] → 6
  + [3, -2, 4] → 5 → Lớn nhất là 7.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Khởi tạo best = cur (tổng cửa sổ đầu tiên), tuyệt đối không khởi tạo best = 0 vì mảng có thể toàn số âm.`,
    tests: [
      { orderIndex: 1, inputData: '6 3\n2 -1 5 3 -2 4\n', expectedOutput: '7', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 2\n-5 -2 -8 -3\n', expectedOutput: '-7', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5\n1 2 3 4 5\n', expectedOutput: '15', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 1\n-10 -3 -7 -1 -9\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 3\n1000000000 1000000000 1000000000 -5\n', expectedOutput: '3000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC02',
    themisCode: 'DC02',
    title: 'Bài 02: Đếm số đoạn con độ dài K có tổng ít nhất bằng S',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ cùng hai số nguyên K và S. Hãy đếm xem có bao nhiêu đoạn con liên tiếp có độ dài đúng bằng K mà tổng các phần tử trong đoạn lớn hơn hoặc bằng S.',
    inputFormat: 'Dòng 1: ba số nguyên N, K, S.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC02.INP).',
    outputFormat: 'Một số nguyên duy nhất là số đoạn con thỏa mãn.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹; |S| ≤ 10¹⁵.',
    sampleInput: '6 3 6\n2 -1 5 3 -2 4',
    sampleOutput: '3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k, s = data[0], data[1], data[2]
    a = data[3 : 3 + n]
    cur = sum(a[:k])
    cnt = 1 if cur >= s else 0
    for i in range(k, n):
        cur += a[i] - a[i - k]
        if cur >= s:
            cnt += 1
    print(cnt)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long s;
    if (!(cin >> n >> k >> s)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long cur = 0;
    for (int i = 0; i < k; i++) cur += a[i];
    int cnt = (cur >= s) ? 1 : 0;
    for (int i = k; i < n; i++) {
        cur += a[i] - a[i - k];
        if (cur >= s) cnt++;
    }
    cout << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tương tự bài Cửa sổ trượt cố định: tính tổng đoạn đầu [0..K-1], kiểm tra cur >= S.
- Sau đó trượt dần từ K đến N - 1, mỗi bước cập nhật tổng trong O(1) bằng cur += a[i] - a[i - K] và tăng biến đếm nếu cur >= S.

2. Các bước thực hiện
- Bước 1: Đọc N, K, S và mảng a.
- Bước 2: Tính tổng K phần tử đầu tiên, khởi tạo cnt = 1 nếu tổng ≥ S, ngược lại 0.
- Bước 3: Trượt cửa sổ qua phần còn lại của mảng và đếm.
- Bước 4: In ra cnt.

3. Minh họa trên ví dụ
- Các đoạn độ dài 3 có tổng lần lượt là: 6 (≥6), 7 (≥6), 6 (≥6), 5 (<6) → có 3 đoạn thỏa mãn.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Tổng K phần tử có thể vượt int 32-bit, nhớ dùng long long cho cur và S trong C++.`,
    tests: [
      { orderIndex: 1, inputData: '6 3 6\n2 -1 5 3 -2 4\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 2 10\n1 2 3 4 5\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 2 -5\n-3 -2 -1 -4\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 3 6\n1 2 3\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 1 0\n-1 0 1 -2 5\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC03',
    themisCode: 'DC03',
    title: 'Bài 03: Đoạn con liên tiếp dài nhất gồm các phần tử bằng nhau',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm độ dài của đoạn con liên tiếp dài nhất mà tất cả các phần tử trong đoạn đều bằng nhau.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC03.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn con liên tiếp bằng nhau dài nhất.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '9\n2 2 5 5 5 1 4 4 4',
    sampleOutput: '3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cur = 1
    best = 1
    for i in range(1, n):
        if a[i] == a[i - 1]:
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
        if (a[i] == a[i - 1]) {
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
- Duyệt một lượt O(N) với biến cur đếm độ dài chuỗi bằng nhau đang kéo dài tại vị trí i, và biến best lưu độ dài lớn nhất.
- Nếu a[i] == a[i - 1] thì nối dài cur += 1 và cập nhật best; ngược lại đặt lại cur = 1.

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a.
- Bước 2: Khởi tạo cur = 1, best = 1.
- Bước 3: Lặp i từ 1 đến N - 1 cập nhật cur và best.
- Bước 4: In best.

3. Minh họa trên ví dụ
- Dãy [2, 2, 5, 5, 5, 1, 4, 4, 4]: các đoạn bằng nhau có độ dài 2, 3, 1, 3 → lớn nhất là 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Khi N = 1, vòng lặp không chạy và best = 1 cho ngay đáp án đúng.`,
    tests: [
      { orderIndex: 1, inputData: '9\n2 2 5 5 5 1 4 4 4\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n7\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n1 2 3 4 5\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '6\n-3 -3 -3 -3 -3 -3\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '7\n1 9 9 2 8 8 8\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC04',
    themisCode: 'DC04',
    title: 'Bài 04: Đoạn con liên tiếp dài nhất gồm toàn số chẵn',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm độ dài của đoạn con liên tiếp dài nhất mà mọi phần tử trong đoạn đều là số chẵn (chia hết cho 2). Nếu không có số chẵn nào, ghi 0.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC04.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn con toàn số chẵn dài nhất.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '8\n1 4 6 8 3 2 10 5',
    sampleOutput: '3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cur = 0
    best = 0
    for x in data[1 : n + 1]:
        if x % 2 == 0:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 0
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    int cur = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x % 2 == 0) {
            cur++;
            if (cur > best) best = cur;
        } else {
            cur = 0;
        }
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Duyệt từng phần tử x trong mảng: nếu x chẵn (x % 2 == 0) thì tăng độ dài đoạn chẵn hiện tại cur += 1 và cập nhật best; nếu x lẻ thì ngắt đoạn (cur = 0).

2. Các bước thực hiện
- Bước 1: Đọc N, khởi tạo cur = 0, best = 0.
- Bước 2: Duyệt từng phần tử x: kiểm tra x % 2 == 0 để cộng cur hoặc đặt lại 0.
- Bước 3: In ra best.

3. Minh họa trên ví dụ
- Dãy [1, 4, 6, 8, 3, 2, 10, 5] có hai đoạn toàn chẵn là [4, 6, 8] (độ dài 3) và [2, 10] (độ dài 2) → lớn nhất là 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Số 0 và số âm chẵn (như -4) đều thỏa x % 2 == 0.`,
    tests: [
      { orderIndex: 1, inputData: '8\n1 4 6 8 3 2 10 5\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n1 3 5 7 9\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n0 -2 -4 6\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '6\n2 1 4 6 8 10\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1\n-8\n', expectedOutput: '1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC05',
    themisCode: 'DC05',
    title: 'Bài 05: Đếm tất cả đoạn con liên tiếp gồm toàn số dương',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy đếm tổng số đoạn con liên tiếp (độ dài bất kỳ ≥ 1) mà tất cả các phần tử trong đoạn đều là số dương (> 0).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC05.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng đoạn con toàn số dương.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹ (chú ý kết quả có thể vượt int 32-bit).',
    sampleInput: '6\n2 5 -1 3 0 4',
    sampleOutput: '5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cur = 0
    ans = 0
    for x in data[1 : n + 1]:
        if x > 0:
            cur += 1
            ans += cur
        else:
            cur = 0
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long cur = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x > 0) {
            cur++;
            ans += cur;
        } else {
            cur = 0;
        }
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nếu có một khối gồm L số dương đứng liên tiếp, số đoạn con nằm trong khối đó là 1 + 2 + ... + L = L × (L + 1) / 2.
- Cách viết gọn nhất: khi gặp phần tử dương thứ cur liên tiếp, số đoạn con dương mới kết thúc ngay tại vị trí này chính bằng cur → chỉ cần cộng thẳng ans += cur!

2. Các bước thực hiện
- Bước 1: Đọc N, khởi tạo cur = 0, ans = 0 (kiểu long long).
- Bước 2: Duyệt từng số x: nếu x > 0 thì cur += 1 và ans += cur; ngược lại đặt cur = 0.
- Bước 3: In ra ans.

3. Minh họa trên ví dụ
- Mảng [2, 5, -1, 3, 0, 4]:
  + Khối [2, 5] dài 2 → 1 + 2 = 3 đoạn ([2], [5], [2,5]).
  + Khối [3] dài 1 → 1 đoạn ([3]).
  + Khối [4] dài 1 → 1 đoạn ([4]).
  + Tổng cộng: 3 + 1 + 1 = 5 đoạn.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Với N = 2×10⁵ số dương, tổng số đoạn đạt ~2×10¹⁰, nên C++ bắt buộc dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '6\n2 5 -1 3 0 4\n', expectedOutput: '5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-1 0 -5 -2\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n1 2 3 4 5\n', expectedOutput: '15', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n9\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '7\n1 1 0 1 1 1 -3\n', expectedOutput: '9', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC06',
    themisCode: 'DC06',
    title: 'Bài 06: Đoạn con dài nhất có tổng không vượt quá S (Hai con trỏ)',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên không âm S. Hãy tìm độ dài lớn nhất của một đoạn con liên tiếp có tổng các phần tử không vượt quá S (≤ S). Nếu không có đoạn nào thỏa mãn, ghi 0.',
    inputFormat: 'Dòng 1: hai số nguyên N và S.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp DC06.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn con dài nhất có tổng ≤ S.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10⁹; 0 ≤ S ≤ 10¹⁵.',
    sampleInput: '6 7\n2 1 5 1 3 2',
    sampleOutput: '3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, s = data[0], data[1]
    a = data[2 : 2 + n]
    l = 0
    cur = 0
    best = 0
    for r in range(n):
        cur += a[r]
        while cur > s:
            cur -= a[l]
            l += 1
        if r - l + 1 > best:
            best = r - l + 1
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    if (!(cin >> n >> s)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, best = 0;
    long long cur = 0;
    for (int r = 0; r < n; r++) {
        cur += a[r];
        while (cur > s) {
            cur -= a[l];
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vì tất cả phần tử đều dương (aᵢ ≥ 1), khi mở rộng đầu phải R thì tổng tăng, còn thu hẹp đầu trái L thì tổng giảm (tính đơn điệu).
- Áp dụng kỹ thuật Hai con trỏ (Two Pointers): đẩy R từ 0 đến N - 1, cộng a[R] vào cur; chừng nào cur > S thì trừ a[L] và tăng L lên 1. Sau vòng while, [L, R] chính là đoạn dài nhất kết thúc tại R có tổng ≤ S!

2. Các bước thực hiện
- Bước 1: Đọc N, S và mảng a.
- Bước 2: Khởi tạo l = 0, cur = 0, best = 0.
- Bước 3: Lặp r từ 0 đến N - 1: cộng a[r] vào cur; while cur > S trừ a[l] và tăng l; cập nhật best = max(best, r - l + 1).
- Bước 4: In ra best.

3. Minh họa trên ví dụ
- S = 7, mảng [2, 1, 5, 1, 3, 2]:
  + Đoạn [1, 5, 1] tổng 7 dài 3; đoạn [1, 3, 2] tổng 6 dài 3 → đáp án 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N) (vì l tăng tối đa N lần trong toàn bộ chương trình!), bộ nhớ O(N).
- Lưu ý: Khi a[r] > S, vòng while sẽ đẩy l lên r + 1 khiến cur = 0 và r - l + 1 = 0, hoàn toàn không bị vượt chỉ số mảng!`,
    tests: [
      { orderIndex: 1, inputData: '6 7\n2 1 5 1 3 2\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 3\n5 6 7 8\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 100\n10 20 30 10 20\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 0\n1 2 3 4 5\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 5\n5 1 1 1 1 1\n', expectedOutput: '5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC07',
    themisCode: 'DC07',
    title: 'Bài 07: Đoạn con ngắn nhất có tổng lớn hơn hoặc bằng S',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên dương S. Hãy tìm độ dài NHỎ NHẤT của một đoạn con liên tiếp có tổng các phần tử lớn hơn hoặc bằng S (≥ S).\n\nNếu không tồn tại đoạn con nào có tổng ≥ S, hãy ghi -1.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và S.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp DC07.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn ngắn nhất có tổng ≥ S, hoặc -1 nếu không tồn tại.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10⁹; 1 ≤ S ≤ 10¹⁵.',
    sampleInput: '6 7\n2 3 1 2 4 3',
    sampleOutput: '2',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, s = data[0], data[1]
    a = data[2 : 2 + n]
    l = 0
    cur = 0
    best = n + 1
    for r in range(n):
        cur += a[r]
        while cur >= s:
            if r - l + 1 < best:
                best = r - l + 1
            cur -= a[l]
            l += 1
    print(-1 if best > n else best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    if (!(cin >> n >> s)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, best = n + 1;
    long long cur = 0;
    for (int r = 0; r < n; r++) {
        cur += a[r];
        while (cur >= s) {
            best = min(best, r - l + 1);
            cur -= a[l];
            l++;
        }
    }
    cout << (best > n ? -1 : best) << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tận dụng kỹ thuật Hai con trỏ ngược với bài DC06: khi mở rộng R làm tổng cur ≥ S, ta lập tức ghi nhận độ dài (R - L + 1) rồi cố gắng thu hẹp đầu trái L càng nhiều càng tốt trong khi cur vẫn còn ≥ S để tìm đoạn ngắn nhất!

2. Các bước thực hiện
- Bước 1: Đọc N, S và mảng a. Khởi tạo l = 0, cur = 0, best = N + 1.
- Bước 2: Lặp r từ 0 đến N - 1: cộng a[r] vào cur.
- Bước 3: Trong khi cur >= S: cập nhật best = min(best, r - l + 1), rồi trừ a[l] và tăng l lên 1.
- Bước 4: Nếu best > N in -1, ngược lại in best.

3. Minh họa trên ví dụ
- S = 7, mảng [2, 3, 1, 2, 4, 3]:
  + Đoạn [4, 3] ở cuối mảng có tổng 7 ≥ 7 với độ dài 2 (ngắn nhất) → in 2.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Khởi tạo best = N + 1 để dễ dàng nhận biết trường hợp không tìm thấy (tổng cả mảng vẫn < S) và in -1.`,
    tests: [
      { orderIndex: 1, inputData: '6 7\n2 3 1 2 4 3\n', expectedOutput: '2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 100\n10 20 30 20\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5\n1 2 5 1 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 10\n2 3 2 3\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 2000000000\n1000000000 500000000 1000000000 1000000000 1\n', expectedOutput: '2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC08',
    themisCode: 'DC08',
    title: 'Bài 08: Đếm số đoạn con có tổng không vượt quá S',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên không âm S. Hãy đếm tổng số đoạn con liên tiếp [L, R] (1 ≤ L ≤ R ≤ N) có tổng các phần tử không vượt quá S.',
    inputFormat: 'Dòng 1: hai số nguyên N và S.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp DC08.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng đoạn con có tổng ≤ S.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10⁹; 0 ≤ S ≤ 10¹⁵.',
    sampleInput: '5 5\n1 2 3 1 1',
    sampleOutput: '10',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, s = data[0], data[1]
    a = data[2 : 2 + n]
    l = 0
    cur = 0
    ans = 0
    for r in range(n):
        cur += a[r]
        while cur > s:
            cur -= a[l]
            l += 1
        ans += r - l + 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    if (!(cin >> n >> s)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0;
    long long cur = 0, ans = 0;
    for (int r = 0; r < n; r++) {
        cur += a[r];
        while (cur > s) {
            cur -= a[l];
            l++;
        }
        ans += (r - l + 1);
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tương tự bài DC06, với mỗi đầu phải R ta tìm đầu trái nhỏ nhất L sao cho tổng đoạn [L, R] ≤ S.
- Vì mọi phần tử đều dương, nên MỌI đoạn con kết thúc tại R và bắt đầu từ L, L+1, ..., R đều có tổng ≤ tổng([L, R]) ≤ S!
- Số lượng các đoạn con hợp lệ kết thúc tại R là đúng (R - L + 1). Cộng dồn cho mọi R từ 0 đến N - 1 ta được đáp án trong O(N).

2. Các bước thực hiện
- Bước 1: Đọc N, S và mảng a. Khởi tạo l = 0, cur = 0, ans = 0 (kiểu long long).
- Bước 2: Duyệt r từ 0 đến N - 1: cộng a[r] vào cur; đẩy l sang phải khi cur > S; cộng (r - l + 1) vào ans.
- Bước 3: In ra ans.

3. Minh họa trên ví dụ
- S = 5, mảng [1, 2, 3, 1, 1]:
  + r=0 ([1]): +1
  + r=1 ([1,2]): +2
  + r=2 ([2,3]): +2
  + r=3 ([3,1]): +2
  + r=4 ([3,1,1]): +3 → Tổng = 1 + 2 + 2 + 2 + 3 = 10 đoạn.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Số đoạn tối đa là N(N+1)/2 ≈ 2×10¹⁰, nên biến ans ở C++ phải dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '5 5\n1 2 3 1 1\n', expectedOutput: '10', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 100\n1 2 3 4\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 2\n5 6 7\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 3\n3 3 3 3 3\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 4\n1 1 1 1\n', expectedOutput: '10', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC09',
    themisCode: 'DC09',
    title: 'Bài 09: Đếm số đoạn con có tổng bằng S (có cả số âm)',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên bất kỳ a₁, a₂, ..., aₙ (có thể chứa số âm, số 0 và số dương) và số nguyên S. Hãy đếm số đoạn con liên tiếp [L, R] (1 ≤ L ≤ R ≤ N) có tổng các phần tử ĐÚNG BẰNG S.',
    inputFormat: 'Dòng 1: hai số nguyên N và S.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC09.INP).',
    outputFormat: 'Một số nguyên duy nhất là số đoạn con liên tiếp có tổng đúng bằng S.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹; |S| ≤ 10¹⁵.',
    sampleInput: '6 5\n2 3 -2 2 5 -5',
    sampleOutput: '5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, s = data[0], data[1]
    cnt = {0: 1}
    pref = 0
    ans = 0
    for x in data[2 : 2 + n]:
        pref += x
        ans += cnt.get(pref - s, 0)
        cnt[pref] = cnt.get(pref, 0) + 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    if (!(cin >> n >> s)) return 0;
    unordered_map<long long, long long> cnt;
    cnt.reserve(n * 2);
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pref += x;
        auto it = cnt.find(pref - s);
        if (it != cnt.end()) ans += it->second;
        cnt[pref]++;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vì mảng có số âm nên KHÔNG thể dùng Hai con trỏ! Ta kết hợp Mảng cộng dồn (Prefix Sum) với Bảng băm (Hash Map).
- Tổng đoạn [L, R] bằng S ⇔ pref[R] − pref[L - 1] = S ⇔ pref[L - 1] = pref[R] − S.
- Khi duyệt đến vị trí R với tổng tiền tố hiện tại là pref, chỉ cần đếm xem giá trị (pref - S) đã xuất hiện bao nhiêu lần ở các tiền tố trước đó (kể cả pref[0] = 0).

2. Các bước thực hiện
- Bước 1: Khởi tạo bảng băm cnt = {0: 1}, pref = 0, ans = 0.
- Bước 2: Với mỗi phần tử x:
  + Cộng pref += x.
  + Cộng cnt[pref - S] vào ans.
  + Tăng cnt[pref] thêm 1.
- Bước 3: In ra ans.

3. Minh họa trên ví dụ
- S = 5, mảng [2, 3, -2, 2, 5, -5] → tiền tố pref lần lượt: 0, 2, 5, 3, 5, 10, 5.
- Các đoạn tổng bằng 5: [2,3], [2,3,-2,2], [-2,2,5], [5], [2,3,-2,2,5,-5] → đúng 5 đoạn!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian trung bình O(N), bộ nhớ O(N).
- Lưu ý: Quên dòng cnt[0] = 1 là lỗi sai phổ biến nhất, sẽ bỏ sót toàn bộ các đoạn bắt đầu từ vị trí 1.`,
    tests: [
      { orderIndex: 1, inputData: '6 5\n2 3 -2 2 5 -5\n', expectedOutput: '5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 0\n0 0 0 0\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 -3\n-1 -2 3 -3 0\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 10\n1 2 3\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 1\n1 -1 1 -1 1\n', expectedOutput: '6', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'DC10',
    themisCode: 'DC10',
    title: 'Bài 10: Đếm số đoạn con có tổng chia hết cho K',
    topicId: 'chuyen-de-tim-doan-con',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên bất kỳ a₁, a₂, ..., aₙ và số nguyên dương K. Hãy đếm số đoạn con liên tiếp [L, R] (1 ≤ L ≤ R ≤ N) sao cho tổng a_L + a_{L+1} + ... + a_R chia hết cho K.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp DC10.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng đoạn con có tổng chia hết cho K.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ K ≤ 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5 5\n4 5 0 -2 -3',
    sampleOutput: '6',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    rem = [0] * k
    rem[0] = 1
    pref = 0
    ans = 0
    for x in data[2 : 2 + n]:
        pref = (pref + x) % k
        ans += rem[pref]
        rem[pref] += 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> rem(k, 0);
    rem[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pref = ((pref + x) % k + k) % k;
        ans += rem[pref];
        rem[pref]++;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kết hợp tuyệt đẹp giữa Mảng cộng dồn và Lùa bò vào K chuồng số dư!
- Tổng đoạn [L, R] chia hết cho K ⇔ (pref[R] − pref[L - 1]) chia hết cho K ⇔ pref[R] và pref[L - 1] có CÙNG SỐ DƯ khi chia cho K!
- Ta duy trì mảng rem[0..K-1] đếm số tiền tố trước đó có số dư r (khởi tạo rem[0] = 1 cho pref[0] = 0).

2. Các bước thực hiện
- Bước 1: Đọc N, K; khởi tạo mảng rem gồm K số 0 và đặt rem[0] = 1.
- Bước 2: Duyệt từng phần tử x: cập nhật số dư tiền tố không âm pref = ((pref + x) % K + K) % K.
- Bước 3: Cộng rem[pref] vào ans rồi tăng rem[pref] += 1.
- Bước 4: In ra ans.

3. Minh họa trên ví dụ
- K = 5, mảng [4, 5, 0, -2, -3] → các số dư tiền tố (tính cả 0 ban đầu): 0, 4, 4, 4, 2, 4.
- Số dư 4 xuất hiện 4 lần → C(4, 2) = 6 cặp tương ứng đúng 6 đoạn con chia hết cho 5!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N + K), bộ nhớ O(K).
- Lưu ý: Trong C++ phải lấy dư chuẩn hóa ((pref + x) % k + k) % k để tránh chỉ số âm khi tổng tiền tố âm.`,
    tests: [
      { orderIndex: 1, inputData: '5 5\n4 5 0 -2 -3\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 3\n1 2 3 6\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 1\n-7 4 9\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 5\n1 1 1 1\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 2\n-1 -1 -1 -1\n', expectedOutput: '4', isSample: false, weight: 1 },
    ],
  },
];
