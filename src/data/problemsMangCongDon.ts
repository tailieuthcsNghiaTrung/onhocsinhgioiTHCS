import type { SeedProblem } from './seedCatalog';

export const MANG_CONG_DON_PROBLEMS: SeedProblem[] = [
  {
    id: 'MCD01',
    themisCode: 'MCD01',
    title: 'Bài 01: Truy vấn tổng đoạn [L, R]',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và Q truy vấn. Mỗi truy vấn gồm hai số nguyên L, R (1 ≤ L ≤ R ≤ N). Hãy tính tổng các phần tử từ vị trí L đến vị trí R.',
    inputFormat:
      'Dòng 1: hai số nguyên dương N và Q.\nDòng 2: N số nguyên a₁, ..., aₙ.\nQ dòng tiếp theo: mỗi dòng hai số L, R (hoặc tệp MCD01.INP).',
    outputFormat: 'Gồm Q dòng, dòng thứ i ghi tổng đoạn [L, R] của truy vấn thứ i.',
    constraintsText: '1 ≤ N, Q ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5 3\n2 -1 4 3 5\n1 3\n2 5\n4 4',
    sampleOutput: '5\n11\n3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    p = [0] * (n + 1)
    for i in range(1, n + 1):
        p[i] = p[i - 1] + data[1 + i]
    out = []
    idx = 2 + n
    for _ in range(q):
        l, r = data[idx], data[idx + 1]
        idx += 2
        out.append(str(p[r] - p[l - 1]))
    print("\\n".join(out))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        p[i] = p[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << p[r] - p[l - 1] << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Xây dựng mảng cộng dồn P[0..N] với P[0] = 0 và P[i] = P[i - 1] + a[i].
- Khi đó tổng đoạn [L, R] bằng đúng P[R] - P[L - 1] trong O(1).

2. Các bước thực hiện
- Bước 1: Đọc N, Q và vừa đọc a[i] vừa tính P[i] = P[i - 1] + a[i].
- Bước 2: Với mỗi truy vấn (L, R), in ra P[R] - P[L - 1].

3. Minh họa trên ví dụ
- a = [2, -1, 4, 3, 5] → P = [0, 2, 1, 5, 8, 13].
- [1, 3] = P[3] - P[0] = 5; [2, 5] = P[5] - P[1] = 11; [4, 4] = P[4] - P[3] = 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N + Q), Bộ nhớ: O(N).
- Lưu ý: Tổng có thể đạt 2×10¹⁴ nên C++ bắt buộc dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n2 -1 4 3 5\n1 3\n2 5\n4 4\n', expectedOutput: '5\n11\n3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 2\n-5 -5 -5 -5\n1 4\n2 3\n', expectedOutput: '-20\n-10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 1\n1000000000\n1 1\n', expectedOutput: '1000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '6 3\n1 2 3 4 5 6\n1 6\n3 5\n2 2\n', expectedOutput: '21\n12\n2', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 2\n1000000000 1000000000 1000000000\n1 3\n2 3\n', expectedOutput: '3000000000\n2000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD02',
    themisCode: 'MCD02',
    title: 'Bài 02: Đếm số chẵn trong đoạn [L, R]',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và Q truy vấn. Mỗi truy vấn cho hai chỉ số L, R (1 ≤ L ≤ R ≤ N). Hãy đếm xem trong đoạn từ vị trí L đến vị trí R có bao nhiêu số chẵn.',
    inputFormat:
      'Dòng 1: N và Q.\nDòng 2: N số nguyên a₁, ..., aₙ.\nQ dòng sau: mỗi dòng hai số L, R (hoặc tệp MCD02.INP).',
    outputFormat: 'Gồm Q dòng, mỗi dòng là số lượng số chẵn trong đoạn [L, R].',
    constraintsText: '1 ≤ N, Q ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6 3\n3 4 7 2 8 1\n1 4\n2 5\n1 1',
    sampleOutput: '2\n3\n0',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    p = [0] * (n + 1)
    for i in range(1, n + 1):
        p[i] = p[i - 1] + (1 if data[1 + i] % 2 == 0 else 0)
    out = []
    idx = 2 + n
    for _ in range(q):
        l, r = data[idx], data[idx + 1]
        idx += 2
        out.append(str(p[r] - p[l - 1]))
    print("\\n".join(out))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<int> p(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        p[i] = p[i - 1] + (x % 2 == 0 ? 1 : 0);
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << p[r] - p[l - 1] << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Biến bài toán đếm điều kiện thành tổng trên mảng nhị phân: đặt b[i] = 1 nếu a[i] chẵn, ngược lại b[i] = 0.
- Dùng mảng cộng dồn P[i] lưu số lượng số chẵn từ vị trí 1 đến i.

2. Các bước thực hiện
- Bước 1: Tính P[i] = P[i - 1] + (a[i] % 2 == 0 ? 1 : 0).
- Bước 2: Mỗi truy vấn [L, R] trả lời ngay P[R] - P[L - 1].

3. Minh họa trên ví dụ
- a = [3, 4, 7, 2, 8, 1] → mảng đánh dấu chẵn [0, 1, 0, 1, 1, 0] → P = [0, 0, 1, 1, 2, 3, 3].
- Đoạn [2, 5]: P[5] - P[1] = 3 - 0 = 3 (gồm 4, 2, 8).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N + Q), Bộ nhớ: O(N).
- Lưu ý: Số âm chẵn (như -4) trong C++ có (-4) % 2 == 0 nên kiểm tra x % 2 == 0 hoàn toàn đúng cho cả số âm.`,
    tests: [
      { orderIndex: 1, inputData: '6 3\n3 4 7 2 8 1\n1 4\n2 5\n1 1\n', expectedOutput: '2\n3\n0', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 2\n-4 -3 0 2 -6\n1 5\n2 4\n', expectedOutput: '4\n2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 2\n1 3 5 7\n1 4\n2 3\n', expectedOutput: '0\n0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 2\n2 4 6 8\n1 4\n2 3\n', expectedOutput: '4\n2', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 1\n0\n1 1\n', expectedOutput: '1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD03',
    themisCode: 'MCD03',
    title: 'Bài 03: Tìm vị trí cân bằng của mảng',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Vị trí i (1 ≤ i ≤ N) được gọi là vị trí cân bằng nếu tổng các phần tử đứng TRƯỚC i bằng tổng các phần tử đứng SAU i (tổng rỗng bằng 0).\n\nHãy tìm vị trí cân bằng NHỎ NHẤT. Nếu không tồn tại, in -1.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp MCD03.INP).',
    outputFormat: 'Một số nguyên là vị trí cân bằng nhỏ nhất (tính từ 1), hoặc -1.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6\n1 7 3 6 5 6',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    total = sum(a)
    left = 0
    ans = -1
    for i, x in enumerate(a, 1):
        if left == total - left - x:
            ans = i
            break
        left += x
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long left = 0;
    int ans = -1;
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) {
            ans = i + 1;
            break;
        }
        left += a[i];
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Gọi total là tổng toàn bộ mảng và left là tổng tiền tố trước vị trí i.
- Khi đó tổng phần đứng sau i chính bằng right = total - left - a[i].

2. Các bước thực hiện
- Bước 1: Tính tổng toàn mảng total.
- Bước 2: Duyệt i từ 1 đến N, kiểm tra nếu left == total - left - a[i] thì ghi nhận i và dừng ngay.
- Bước 3: Cộng dồn left += a[i].

3. Minh họa trên ví dụ
- a = [1, 7, 3, 6, 5, 6], total = 28.
- Tại i = 4 (a[4] = 6): left = 1 + 7 + 3 = 11; right = 28 - 11 - 6 = 11 → cân bằng!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Có thể cân bằng ngay tại i = 1 (khi tổng a[2..N] = 0) hoặc i = N.`,
    tests: [
      { orderIndex: 1, inputData: '6\n1 7 3 6 5 6\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3\n1 2 3\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n2 1 -1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n0 0 0 0 0\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4\n5 -5 10 0\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD04',
    themisCode: 'MCD04',
    title: 'Bài 04: Đoạn con độ dài K có tổng lớn nhất',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên dương K (1 ≤ K ≤ N). Hãy tìm tổng lớn nhất của một đoạn con gồm đúng K phần tử liên tiếp.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp MCD04.INP).',
    outputFormat: 'Một số nguyên là tổng lớn nhất của đoạn con độ dài K.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6 3\n2 -1 5 1 -2 4',
    sampleOutput: '6',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    p = [0] * (n + 1)
    for i in range(1, n + 1):
        p[i] = p[i - 1] + data[1 + i]
    best = p[k] - p[0]
    for i in range(k + 1, n + 1):
        val = p[i] - p[i - k]
        if val > best:
            best = val
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        p[i] = p[i - 1] + x;
    }
    long long best = p[k] - p[0];
    for (int i = k + 1; i <= n; i++) {
        best = max(best, p[i] - p[i - k]);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tổng đoạn độ dài K kết thúc tại vị trí i (i ≥ K) là P[i] - P[i - K].
- Duyệt i từ K đến N để tìm giá trị P[i] - P[i - K] lớn nhất.

2. Các bước thực hiện
- Bước 1: Tính mảng cộng dồn P[0..N].
- Bước 2: Khởi tạo best = P[K] - P[0], duyệt i = K + 1 .. N cập nhật best = max(best, P[i] - P[i - K]).

3. Minh họa trên ví dụ
- a = [2, -1, 5, 1, -2, 4], K = 3 → P = [0, 2, 1, 6, 7, 5, 9].
- Các đoạn độ dài 3: 6 - 0 = 6, 7 - 2 = 5, 5 - 1 = 4, 9 - 6 = 3 → lớn nhất là 6.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Không khởi tạo best = 0 vì toàn mảng có thể âm; hãy khởi tạo best = P[K] - P[0].`,
    tests: [
      { orderIndex: 1, inputData: '6 3\n2 -1 5 1 -2 4\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 2\n-5 -2 -8 -1 -3\n', expectedOutput: '-4', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 4\n1 2 3 4\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 1\n-10 7 3 9 2\n', expectedOutput: '9', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 2\n10 -3 4 8 -2 9\n', expectedOutput: '12', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD05',
    themisCode: 'MCD05',
    title: 'Bài 05: Cắt mảng thành 2 phần có độ chênh lệch nhỏ nhất',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ (N ≥ 2). Ta chọn một vị trí cắt i (1 ≤ i ≤ N - 1) để chia mảng thành hai phần khác rỗng: phần trái a₁..aᵢ và phần phải aᵢ₊₁..aₙ.\n\nHãy tìm giá trị nhỏ nhất của |Tổng trái - Tổng phải|.',
    inputFormat: 'Dòng 1: số nguyên N (N ≥ 2).\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp MCD05.INP).',
    outputFormat: 'Một số nguyên là độ chênh lệch nhỏ nhất có thể.',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5\n3 1 2 4 3',
    sampleOutput: '1',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    total = sum(a)
    left = a[0]
    best = abs(2 * left - total)
    for i in range(1, n - 1):
        left += a[i]
        diff = abs(2 * left - total)
        if diff < best:
            best = diff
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
    long long total = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        total += a[i];
    }
    long long left = a[0];
    long long best = llabs(2 * left - total);
    for (int i = 1; i < n - 1; i++) {
        left += a[i];
        best = min(best, llabs(2 * left - total));
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tổng phần trái là left = P[i], tổng phần phải là total - left.
- Hiệu giữa hai phần là |left - (total - left)| = |2 × left - total|.

2. Các bước thực hiện
- Bước 1: Tính tổng toàn mảng total.
- Bước 2: Duyệt vị trí cắt i từ 1 đến N - 1, cập nhật left và min của |2 × left - total|.

3. Minh họa trên ví dụ
- a = [3, 1, 2, 4, 3], total = 13.
- Cắt tại i = 3: left = 6, right = 7 → |6 - 7| = 1 (nhỏ nhất).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Cả hai phần phải khác rỗng nên i chỉ chạy từ 1 đến N - 1; C++ dùng llabs() cho long long.`,
    tests: [
      { orderIndex: 1, inputData: '5\n3 1 2 4 3\n', expectedOutput: '1', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2\n-10 10\n', expectedOutput: '20', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n5 5 5 5\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3\n-3 -2 -5\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n100 1 1 1 1\n', expectedOutput: '96', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD06',
    themisCode: 'MCD06',
    title: 'Bài 06: Cập nhật hàng loạt đoạn bằng Mảng hiệu',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng N số nguyên ban đầu đều bằng 0 (đánh số 1..N). Thực hiện Q thao tác, mỗi thao tác gồm ba số L, R, V: cộng thêm giá trị V vào tất cả các phần tử từ vị trí L đến vị trí R.\n\nSau khi thực hiện xong Q thao tác, hãy in ra N phần tử của mảng.',
    inputFormat:
      'Dòng 1: hai số nguyên dương N và Q.\nQ dòng sau: mỗi dòng ba số nguyên L, R, V (hoặc tệp MCD06.INP).',
    outputFormat: 'Một dòng chứa N số nguyên sau khi hoàn thành Q thao tác, cách nhau một dấu cách.',
    constraintsText: '1 ≤ N, Q ≤ 2 × 10⁵; 1 ≤ L ≤ R ≤ N; |V| ≤ 10⁹.',
    sampleInput: '5 3\n1 3 2\n2 5 3\n3 4 -1',
    sampleOutput: '2 5 4 2 3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    diff = [0] * (n + 2)
    idx = 2
    for _ in range(q):
        l, r, v = data[idx], data[idx + 1], data[idx + 2]
        idx += 3
        diff[l] += v
        diff[r + 1] -= v
    res = []
    cur = 0
    for i in range(1, n + 1):
        cur += diff[i]
        res.append(str(cur))
    print(" ".join(res))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> diff(n + 2, 0);
    while (q--) {
        int l, r;
        long long v;
        cin >> l >> r >> v;
        diff[l] += v;
        diff[r + 1] -= v;
    }
    long long cur = 0;
    for (int i = 1; i <= n; i++) {
        cur += diff[i];
        if (i > 1) cout << ' ';
        cout << cur;
    }
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kỹ thuật Mảng hiệu (Difference Array) là phép toán ngược của mảng cộng dồn.
- Để cộng V vào đoạn [L, R] mà không cần duyệt vòng lặp, ta chỉ cập nhật 2 điểm biên: diff[L] += V và diff[R + 1] -= V.

2. Các bước thực hiện
- Bước 1: Tạo mảng diff[0..N+1] toàn 0.
- Bước 2: Với mỗi thao tác (L, R, V), thực hiện diff[L] += V; diff[R + 1] -= V.
- Bước 3: Cộng dồn mảng diff từ 1 đến N để thu được mảng kết quả cuối cùng.

3. Minh họa trên ví dụ
- Sau 3 thao tác: diff = [0, +2, +3, -1, -2, +1, -3].
- Cộng dồn: 2, 5, 4, 2, 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N + Q), Bộ nhớ: O(N).
- Lưu ý: Cấp phát mảng diff kích thước N + 2 để R = N không gây truy cập ngoài biên diff[N + 1].`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n1 3 2\n2 5 3\n3 4 -1\n', expectedOutput: '2 5 4 2 3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 2\n1 4 10\n2 3 -10\n', expectedOutput: '10 0 0 10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 1\n2 2 1000000000\n', expectedOutput: '0 1000000000 0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 2\n1 5 5\n1 5 5\n', expectedOutput: '10 10 10 10 10', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 3\n1 1 -3\n4 4 7\n2 3 2\n', expectedOutput: '-3 2 2 7', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD07',
    themisCode: 'MCD07',
    title: 'Bài 07: Đếm số đoạn con có tổng chia hết cho K',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên dương K. Hãy đếm số lượng đoạn con liên tiếp khác rỗng [L, R] (1 ≤ L ≤ R ≤ N) có tổng các phần tử chia hết cho K.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp MCD07.INP).',
    outputFormat: 'Một số nguyên duy nhất là số đoạn con có tổng chia hết cho K.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ K ≤ 10⁶; |aᵢ| ≤ 10⁹.',
    sampleInput: '5 3\n1 2 3 -1 1',
    sampleOutput: '6',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    cnt = [0] * k
    cnt[0] = 1
    pref = 0
    ans = 0
    for i in range(2, 2 + n):
        pref = (pref + data[i]) % k
        ans += cnt[pref]
        cnt[pref] += 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> cnt(k, 0);
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pref = ((pref + x) % k + k) % k;
        ans += cnt[pref];
        cnt[pref]++;
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tổng đoạn [L, R] là P[R] - P[L - 1]. Đoạn này chia hết cho K khi và chỉ khi P[R] và P[L - 1] có cùng số dư khi chia cho K.
- Dùng mảng đếm cnt[r] lưu số lần số dư r đã xuất hiện trong các tổng tiền tố trước đó (khởi tạo cnt[0] = 1 ứng với P[0] = 0).

2. Các bước thực hiện
- Bước 1: Khởi tạo cnt[0..K-1] = 0, đặt cnt[0] = 1, pref = 0, ans = 0.
- Bước 2: Với mỗi phần tử x: tính số dư dương r = ((pref + x) % K + K) % K, cộng ans += cnt[r], rồi tăng cnt[r] += 1.

3. Minh họa trên ví dụ
- a = [1, 2, 3, -1, 1], K = 3 → P = [0, 1, 3, 6, 5, 6] → P mod 3 = [0, 1, 0, 0, 2, 0].
- Số dư 0 xuất hiện 4 lần → tạo thành C(4, 2) = 6 đoạn con có tổng chia hết cho 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N + K), Bộ nhớ: O(K).
- Lưu ý C++: Khi x âm, phép % có thể trả số âm nên phải chuẩn hóa ((pref + x) % k + k) % k.`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n1 2 3 -1 1\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 5\n5 5 5 5\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 2\n1 1 1 1\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 4\n1 2 3\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 4\n-2 -2 4 -4 0\n', expectedOutput: '10', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD08',
    themisCode: 'MCD08',
    title: 'Bài 08: Đoạn con độ dài ít nhất K có tổng lớn nhất',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ (có thể chứa số âm) và số nguyên dương K (1 ≤ K ≤ N). Hãy tìm tổng lớn nhất của một đoạn con liên tiếp có độ dài ÍT NHẤT bằng K.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp MCD08.INP).',
    outputFormat: 'Một số nguyên là tổng lớn nhất của đoạn con độ dài ≥ K.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6 3\n-2 4 -1 3 -5 6',
    sampleOutput: '7',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    p = [0] * (n + 1)
    for i in range(1, n + 1):
        p[i] = p[i - 1] + data[1 + i]
    min_pref = p[0]
    best = p[k] - min_pref
    for i in range(k + 1, n + 1):
        if p[i - k] < min_pref:
            min_pref = p[i - k]
        val = p[i] - min_pref
        if val > best:
            best = val
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        p[i] = p[i - 1] + x;
    }
    long long minPref = p[0];
    long long best = p[k] - minPref;
    for (int i = k + 1; i <= n; i++) {
        minPref = min(minPref, p[i - k]);
        best = max(best, p[i] - minPref);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Một đoạn kết thúc tại i có độ dài ≥ K tương ứng với P[i] - P[j] với 0 ≤ j ≤ i - K.
- Để P[i] - P[j] lớn nhất với i cố định, ta chỉ cần chọn P[j] NHỎ NHẤT trong các chỉ số j ≤ i - K.

2. Các bước thực hiện
- Bước 1: Tính mảng cộng dồn P[0..N].
- Bước 2: Duy trì biến minPref = min(P[0..i - K]) khi duyệt i từ K đến N.
- Bước 3: Tại mỗi bước, cập nhật best = max(best, P[i] - minPref).

3. Minh họa trên ví dụ
- a = [-2, 4, -1, 3, -5, 6], K = 3 → P = [0, -2, 2, 1, 4, -1, 5].
- Tại i = 6: minPref = min(P[0..3]) = -2 → P[6] - (-2) = 7 (đoạn [4, -1, 3, -5, 6]).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Khởi tạo best = P[K] - P[0] để xử lý chính xác trường hợp mảng toàn số âm.`,
    tests: [
      { orderIndex: 1, inputData: '6 3\n-2 4 -1 3 -5 6\n', expectedOutput: '7', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 2\n-1 -2 -3 -4 -5\n', expectedOutput: '-3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 3\n1 2 3 4 5\n', expectedOutput: '15', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '6 4\n5 -10 4 4 4 4\n', expectedOutput: '16', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 1\n-3 5 -1 2\n', expectedOutput: '6', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD09',
    themisCode: 'MCD09',
    title: 'Bài 09: Truy vấn tổng hình chữ nhật trên bảng số 2D',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho bảng số kích thước M hàng × N cột (đánh số từ 1) và Q truy vấn. Mỗi truy vấn gồm bốn số nguyên r₁, c₁, r₂, c₂ (1 ≤ r₁ ≤ r₂ ≤ M; 1 ≤ c₁ ≤ c₂ ≤ N). Hãy tính tổng tất cả các phần tử nằm trong hình chữ nhật con có góc trên trái (r₁, c₁) và góc dưới phải (r₂, c₂).',
    inputFormat:
      'Dòng 1: ba số nguyên dương M, N, Q.\nM dòng sau: mỗi dòng N số nguyên của bảng.\nQ dòng tiếp theo: mỗi dòng bốn số r₁, c₁, r₂, c₂ (hoặc tệp MCD09.INP).',
    outputFormat: 'Gồm Q dòng, mỗi dòng là tổng hình chữ nhật con tương ứng.',
    constraintsText: '1 ≤ M, N ≤ 1000; 1 ≤ Q ≤ 2 × 10⁵; |aᵢⱼ| ≤ 10⁶.',
    sampleInput: '3 3 2\n1 2 3\n4 5 6\n7 8 9\n1 1 2 2\n2 2 3 3',
    sampleOutput: '12\n28',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    m, n, q = data[0], data[1], data[2]
    p = [[0] * (n + 1) for _ in range(m + 1)]
    idx = 3
    for i in range(1, m + 1):
        row_p = p[i]
        prev_p = p[i - 1]
        row_sum = 0
        for j in range(1, n + 1):
            row_sum += data[idx]
            idx += 1
            row_p[j] = prev_p[j] + row_sum
    out = []
    for _ in range(q):
        r1, c1, r2, c2 = data[idx], data[idx + 1], data[idx + 2], data[idx + 3]
        idx += 4
        ans = p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1]
        out.append(str(ans))
    print("\\n".join(out))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, q;
    if (!(cin >> m >> n >> q)) return 0;
    vector<vector<long long>> p(m + 1, vector<long long>(n + 1, 0));
    for (int i = 1; i <= m; i++) {
        long long rowSum = 0;
        for (int j = 1; j <= n; j++) {
            long long x;
            cin >> x;
            rowSum += x;
            p[i][j] = p[i - 1][j] + rowSum;
        }
    }
    while (q--) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        cout << p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1] << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Xây dựng mảng cộng dồn 2 chiều P[i][j] là tổng các ô trong hình chữ nhật (1,1) → (i,j).
- Áp dụng công thức bù trừ: tổng (r1, c1) → (r2, c2) bằng P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1].

2. Các bước thực hiện
- Bước 1: Duyệt từng hàng i = 1..M, duy trì tổng hàng rowSum rồi gán P[i][j] = P[i-1][j] + rowSum.
- Bước 2: Trả lời từng truy vấn bằng công thức bù trừ trong O(1).

3. Minh họa trên ví dụ
- Hình chữ nhật (2, 2) → (3, 3) chứa {5, 6, 8, 9}: tổng = 45 - 6 - 12 + 1 = 28.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(M×N + Q), Bộ nhớ: O(M×N).
- Lưu ý: Tổng bảng 1000×1000×10⁶ lên tới 10¹² → C++ dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '3 3 2\n1 2 3\n4 5 6\n7 8 9\n1 1 2 2\n2 2 3 3\n', expectedOutput: '12\n28', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2 4 2\n-1 2 -3 4\n5 -6 7 -8\n1 1 2 4\n1 2 2 3\n', expectedOutput: '0\n0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 1 1\n42\n1 1 1 1\n', expectedOutput: '42', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2 2 3\n10 20\n30 40\n1 1 1 2\n2 1 2 2\n1 2 2 2\n', expectedOutput: '30\n70\n60', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 2 2\n1 1\n1 1\n1 1\n1 1 3 2\n2 1 3 1\n', expectedOutput: '6\n2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'MCD10',
    themisCode: 'MCD10',
    title: 'Bài 10: Hình vuông K × K có tổng lớn nhất',
    topicId: 'chuyen-de-mang-cong-don',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho bảng số kích thước M hàng × N cột và số nguyên dương K (1 ≤ K ≤ min(M, N)). Hãy tìm tổng lớn nhất của một hình vuông con kích thước K × K nằm hoàn toàn trong bảng.',
    inputFormat: 'Dòng 1: ba số nguyên dương M, N, K.\nM dòng sau: mỗi dòng N số nguyên (hoặc tệp MCD10.INP).',
    outputFormat: 'Một số nguyên là tổng lớn nhất của hình vuông con K × K.',
    constraintsText: '1 ≤ K ≤ min(M, N) ≤ 1000; |aᵢⱼ| ≤ 10⁶.',
    sampleInput: '3 4 2\n1 2 -1 4\n-3 5 2 1\n4 1 3 -2',
    sampleOutput: '11',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    m, n, k = data[0], data[1], data[2]
    p = [[0] * (n + 1) for _ in range(m + 1)]
    idx = 3
    for i in range(1, m + 1):
        row_p = p[i]
        prev_p = p[i - 1]
        row_sum = 0
        for j in range(1, n + 1):
            row_sum += data[idx]
            idx += 1
            row_p[j] = prev_p[j] + row_sum
    best = None
    for i in range(k, m + 1):
        pi = p[i]
        pik = p[i - k]
        for j in range(k, n + 1):
            val = pi[j] - pik[j] - pi[j - k] + pik[j - k]
            if best is None or val > best:
                best = val
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, k;
    if (!(cin >> m >> n >> k)) return 0;
    vector<vector<long long>> p(m + 1, vector<long long>(n + 1, 0));
    for (int i = 1; i <= m; i++) {
        long long rowSum = 0;
        for (int j = 1; j <= n; j++) {
            long long x;
            cin >> x;
            rowSum += x;
            p[i][j] = p[i - 1][j] + rowSum;
        }
    }
    long long best = LLONG_MIN;
    for (int i = k; i <= m; i++) {
        for (int j = k; j <= n; j++) {
            long long val = p[i][j] - p[i - k][j] - p[i][j - k] + p[i - k][j - k];
            if (val > best) best = val;
        }
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Xây dựng mảng cộng dồn 2 chiều P trong O(M×N).
- Mỗi hình vuông K × K có góc dưới phải tại (i, j) (i ≥ K, j ≥ K) có tổng tính trong O(1): P[i][j] - P[i-K][j] - P[i][j-K] + P[i-K][j-K].

2. Các bước thực hiện
- Bước 1: Tính mảng cộng dồn 2 chiều P.
- Bước 2: Duyệt mọi góc dưới phải (i, j) từ (K, K) đến (M, N) và lấy giá trị lớn nhất.

3. Minh họa trên ví dụ
- Hình vuông 2×2 góc dưới phải (3, 3) gồm {5, 2, 1, 3} có tổng = 11 (lớn nhất).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(M×N), Bộ nhớ: O(M×N).
- Lưu ý: Khởi tạo best = LLONG_MIN (C++) hoặc None (Python) để tránh sai khi toàn bảng chứa số âm.`,
    tests: [
      { orderIndex: 1, inputData: '3 4 2\n1 2 -1 4\n-3 5 2 1\n4 1 3 -2\n', expectedOutput: '11', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2 2 2\n-5 -2\n-3 -4\n', expectedOutput: '-14', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 3 1\n-10 -2 -5\n-8 -1 -9\n-7 -3 -4\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 3 3\n1 2 3\n4 5 6\n7 8 9\n', expectedOutput: '45', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 4 2\n1 1 1 1\n1 5 5 1\n1 5 5 1\n1 1 1 1\n', expectedOutput: '20', isSample: false, weight: 1 },
    ],
  },
];
