import type { SeedProblem } from './seedCatalog';

export const ARRAY1D_PROBLEMS: SeedProblem[] = [
  {
    id: 'ARR01',
    themisCode: 'ARR01',
    title: 'Bài 01: Đếm và tính tổng các phần tử dương trong mảng',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng một chiều gồm N số nguyên a₁, a₂, ..., aₙ. Hãy đếm số lượng phần tử dương (lớn hơn 0) và tính tổng tất cả các phần tử dương đó.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ cách nhau bởi dấu cách (hoặc tệp ARR01.INP).',
    outputFormat: 'Ghi hai số nguyên cách nhau một dấu cách: số lượng phần tử dương và tổng các phần tử dương.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6\n-3 5 0 8 -1 2',
    sampleOutput: '3 15',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = 0
    total = 0
    for x in data[1 : n + 1]:
        if x > 0:
            cnt += 1
            total += x
    print(cnt, total)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    int cnt = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x > 0) {
            cnt++;
            total += x;
        }
    }
    cout << cnt << " " << total << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Duyệt tuần tự qua toàn bộ N phần tử của mảng. Mỗi khi gặp phần tử x > 0, tăng biến đếm cnt thêm 1 và cộng x vào biến tổng total.

2. Các bước thực hiện
- Bước 1: Đọc N và dãy N số nguyên.
- Bước 2: Khởi tạo cnt = 0 và total = 0 (kiểu long long trong C++).
- Bước 3: Duyệt từng phần tử x: nếu x > 0 thì cnt += 1 và total += x.
- Bước 4: In cnt và total.

3. Minh họa trên ví dụ
- Dãy: [-3, 5, 0, 8, -1, 2].
- Các phần tử dương là 5, 8, 2 (số 0 KHÔNG phải số dương) → có 3 số và tổng là 5 + 8 + 2 = 15.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N) (hoặc O(1) nếu đọc đến đâu cộng đến đó).
- Lưu ý: Tổng có thể đạt 2×10⁵ × 10⁹ = 2×10¹⁴ nên C++ bắt buộc dùng long long; và số 0 không tính là số dương (x > 0, không phải x >= 0).`,
    tests: [
      { orderIndex: 1, inputData: '6\n-3 5 0 8 -1 2\n', expectedOutput: '3 15', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-5 -2 0 -9\n', expectedOutput: '0 0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n1000000000\n', expectedOutput: '1 1000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n1000000000 1000000000 1000000000 1000000000 1000000000\n', expectedOutput: '5 5000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n0 0 1 0 -1\n', expectedOutput: '1 1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR02',
    themisCode: 'ARR02',
    title: 'Bài 02: Tìm giá trị lớn nhất và vị trí xuất hiện đầu tiên',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ (đánh số vị trí từ 1 đến N). Hãy tìm giá trị lớn nhất trong mảng và vị trí xuất hiện đầu tiên (nhỏ nhất) của giá trị đó.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR02.INP).',
    outputFormat: 'Ghi hai số nguyên: giá trị lớn nhất và vị trí đầu tiên (tính từ 1) cách nhau một dấu cách.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; -10¹⁸ ≤ aᵢ ≤ 10¹⁸.',
    sampleInput: '6\n4 9 2 9 7 1',
    sampleOutput: '9 2',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    best = a[0]
    pos = 1
    for i in range(1, n):
        if a[i] > best:
            best = a[i]
            pos = i + 1
    print(best, pos)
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
    long long best = a[0];
    int pos = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] > best) {
            best = a[i];
            pos = i + 1;
        }
    }
    cout << best << " " << pos << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Khởi tạo giá trị lớn nhất best = a[0] và vị trí pos = 1 (tương ứng chỉ số 1-indexed của phần tử đầu tiên).
- Duyệt từ chỉ số i = 1 đến n - 1: chỉ cập nhật khi gặp a[i] > best (dấu lớn hơn ngặt, KHÔNG dùng >=) để đảm bảo luôn giữ được vị trí xuất hiện đầu tiên.

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a gồm N phần tử.
- Bước 2: Gán best = a[0], pos = 1.
- Bước 3: Lặp i từ 1 đến N - 1: nếu a[i] > best thì cập nhật best = a[i] và pos = i + 1.
- Bước 4: In ra best và pos.

3. Minh họa trên ví dụ
- Dãy: [4, 9, 2, 9, 7, 1].
- Khởi tạo best = 4, pos = 1.
- Tại i = 1 (giá trị 9 > 4): best = 9, pos = 2.
- Tại i = 3 (giá trị 9 không > 9): giữ nguyên pos = 2 → kết quả "9 2".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Không khởi tạo best = 0 vì mảng có thể gồm toàn số âm (ví dụ -10, -5, -8).`,
    tests: [
      { orderIndex: 1, inputData: '6\n4 9 2 9 7 1\n', expectedOutput: '9 2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-10 -3 -7 -3\n', expectedOutput: '-3 2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n-1000000000000000000\n', expectedOutput: '-1000000000000000000 1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n5 5 5 5 5\n', expectedOutput: '5 1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n1 2 3 4 5\n', expectedOutput: '5 5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR03',
    themisCode: 'ARR03',
    title: 'Bài 03: Tìm giá trị lớn thứ hai phân biệt trong mảng',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm giá trị lớn thứ hai phân biệt (tức là giá trị lớn nhất trong các phần tử nhỏ hơn hẳn giá trị lớn nhất của mảng).\n\nNếu không tồn tại (tất cả phần tử trong mảng đều bằng nhau hoặc N = 1), hãy ghi NO.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR03.INP).',
    outputFormat: 'Ghi giá trị lớn thứ hai phân biệt, hoặc NO nếu không tồn tại.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10¹⁸.',
    sampleInput: '6\n5 9 3 9 7 2',
    sampleOutput: '7',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    max1 = None
    max2 = None
    for x in a:
        if max1 is None or x > max1:
            if max1 is not None:
                max2 = max1
            max1 = x
        elif x < max1 and (max2 is None or x > max2):
            max2 = x
    print("NO" if max2 is None else max2)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    bool has1 = false, has2 = false;
    long long max1 = 0, max2 = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (!has1 || x > max1) {
            if (has1) {
                max2 = max1;
                has2 = true;
            }
            max1 = x;
            has1 = true;
        } else if (x < max1 && (!has2 || x > max2)) {
            max2 = x;
            has2 = true;
        }
    }
    if (!has2) cout << "NO\\n";
    else cout << max2 << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Duyệt mảng đúng một lần trong O(N), duy trì đồng thời 2 biến: max1 (lớn nhất) và max2 (lớn thứ hai phân biệt), kèm cờ đánh dấu đã có giá trị hay chưa để xử lý an toàn cả mảng toàn số âm tới -10¹⁸.
- Khi gặp x > max1: giá trị max1 cũ trở thành max2 mới, còn max1 = x.
- Khi gặp x < max1 và x > max2: cập nhật max2 = x. (Nếu x == max1 thì bỏ qua vì yêu cầu phân biệt!).

2. Các bước thực hiện
- Bước 1: Đọc N và lần lượt từng phần tử x.
- Bước 2: Cập nhật cặp (max1, max2) theo quy tắc trên.
- Bước 3: Sau vòng lặp, nếu chưa có max2 thì in NO, ngược lại in max2.

3. Minh họa trên ví dụ
- Dãy: [5, 9, 3, 9, 7, 2].
- x=5 → (5, _); x=9 → (9, 5); x=3 → (9, 5); x=9 (bằng max1, bỏ qua) → (9, 5); x=7 → (9, 7); x=2 → (9, 7).
- Kết quả: 7.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Nếu mảng có nhiều phần tử bằng giá trị lớn nhất (như 9, 9), phải bỏ qua nhánh x == max1 để không in nhầm 9.`,
    tests: [
      { orderIndex: 1, inputData: '6\n5 9 3 9 7 2\n', expectedOutput: '7', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n8 8 8 8\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n42\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4\n-10 -2 -5 -2\n', expectedOutput: '-5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3\n-1000000000000000000 1000000000000000000 0\n', expectedOutput: '0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR04',
    themisCode: 'ARR04',
    title: 'Bài 04: Kiểm tra mảng tăng ngặt',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một mảng gồm N số nguyên a₁, a₂, ..., aₙ được gọi là tăng ngặt nếu với mọi chỉ số i từ 1 đến N - 1 ta luôn có aᵢ < aᵢ₊₁.\n\nHãy kiểm tra xem mảng đã cho có phải là mảng tăng ngặt hay không.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR04.INP).',
    outputFormat: 'Ghi YES nếu mảng tăng ngặt, ngược lại ghi NO.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5\n-4 0 2 7 15',
    sampleOutput: 'YES',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    ok = True
    for i in range(1, n):
        if a[i] <= a[i - 1]:
            ok = False
            break
    print("YES" if ok else "NO")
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
    bool ok = true;
    for (int i = 1; i < n; i++) {
        if (a[i] <= a[i - 1]) {
            ok = false;
            break;
        }
    }
    cout << (ok ? "YES" : "NO") << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sử dụng kỹ thuật biến cờ (flag) ok = True.
- Duyệt mọi cặp phần tử kề nhau (a[i-1], a[i]): chỉ cần phát hiện một cặp vi phạm điều kiện tăng ngặt (tức là a[i] <= a[i-1]) thì gán ok = False và thoát vòng lặp ngay bằng break.

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a.
- Bước 2: Khởi tạo ok = True.
- Bước 3: Lặp i từ 1 đến N - 1: nếu a[i] <= a[i - 1] thì đặt ok = False và break.
- Bước 4: In YES nếu ok là True, ngược lại in NO.

3. Minh họa trên ví dụ
- Dãy [-4, 0, 2, 7, 15]: mọi cặp -4 < 0 < 2 < 7 < 15 đều thỏa mãn → YES.
- Dãy [1, 2, 2, 5]: tại vị trí (2, 2) có 2 <= 2 → vi phạm tăng ngặt → NO.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Chú ý sự khác nhau giữa "tăng ngặt" (a[i-1] < a[i]) và "không giảm" (a[i-1] <= a[i]). Mảng chỉ có 1 phần tử mặc định là YES.`,
    tests: [
      { orderIndex: 1, inputData: '5\n-4 0 2 7 15\n', expectedOutput: 'YES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n1 2 2 5\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n99\n', expectedOutput: 'YES', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n1 3 5 4 6\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4\n-1000000000 -5 0 1000000000\n', expectedOutput: 'YES', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR05',
    themisCode: 'ARR05',
    title: 'Bài 05: Đảo ngược một đoạn [L, R] trong mảng',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và hai vị trí L, R (1 ≤ L ≤ R ≤ N). Hãy đảo ngược thứ tự các phần tử nằm trong đoạn từ vị trí L đến vị trí R (giữ nguyên các phần tử bên ngoài) rồi in ra mảng sau khi biến đổi.',
    inputFormat: 'Dòng 1: ba số nguyên dương N, L, R.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR05.INP).',
    outputFormat: 'Ghi N số nguyên của mảng sau khi đảo đoạn [L, R], cách nhau bởi một dấu cách.',
    constraintsText: '1 ≤ L ≤ R ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '6 2 5\n10 20 30 40 50 60',
    sampleOutput: '10 50 40 30 20 60',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, l, r = data[0], data[1], data[2]
    a = data[3 : 3 + n]
    a[l - 1 : r] = a[l - 1 : r][::-1]
    print(" ".join(map(str, a)))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, l, r;
    if (!(cin >> n >> l >> r)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    reverse(a.begin() + (l - 1), a.begin() + r);
    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Để đảo đoạn từ chỉ số 0-indexed i = L - 1 đến j = R - 1, ta có thể dùng hai con trỏ i tăng dần, j giảm dần và hoán đổi a[i] với a[j] khi i < j.
- Cả Python (cắt lát a[l-1:r] = a[l-1:r][::-1]) và C++ (hàm chuẩn reverse(a.begin() + l - 1, a.begin() + r)) đều thực hiện thao tác này chỉ trong 1 dòng lệnh với độ phức tạp O(R - L + 1).

2. Các bước thực hiện
- Bước 1: Đọc N, L, R và mảng a có N phần tử.
- Bước 2: Chuyển vị trí 1-indexed sang nửa khoảng 0-indexed [L - 1, R).
- Bước 3: Đảo ngược đoạn tương ứng và in mảng kết quả.

3. Minh họa trên ví dụ
- Mảng [10, 20, 30, 40, 50, 60], L = 2, R = 5.
- Đoạn từ vị trí 2 đến 5 là [20, 30, 40, 50] → đảo thành [50, 40, 30, 20].
- Mảng kết quả: 10 50 40 30 20 60.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Cẩn thận ranh giới nửa khoảng: vị trí L là chỉ số L - 1, còn vị trí R là chỉ số R - 1 nên điểm dừng độc quyền là R (không phải R - 1).`,
    tests: [
      { orderIndex: 1, inputData: '6 2 5\n10 20 30 40 50 60\n', expectedOutput: '10 50 40 30 20 60', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 1 5\n1 2 3 4 5\n', expectedOutput: '5 4 3 2 1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 3 3\n7 8 9 10\n', expectedOutput: '7 8 9 10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 1 2\n-1 -2 3 4 5\n', expectedOutput: '-2 -1 3 4 5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 4 6\n1 2 3 4 5 6\n', expectedOutput: '1 2 3 6 5 4', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR06',
    themisCode: 'ARR06',
    title: 'Bài 06: Xoay phải mảng K vị trí (K tới 10⁹)',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên không âm K. Mỗi bước xoay phải 1 vị trí sẽ đưa phần tử cuối cùng lên đầu mảng và đẩy các phần tử còn lại dịch sang phải 1 ô.\n\nHãy in ra mảng sau khi thực hiện đúng K bước xoay phải.',
    inputFormat: 'Dòng 1: hai số nguyên N và K.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR06.INP).',
    outputFormat: 'Ghi N số nguyên của mảng sau K bước xoay phải, cách nhau một dấu cách.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 0 ≤ K ≤ 10⁹; |aᵢ| ≤ 10⁹.',
    sampleInput: '5 2\n1 2 3 4 5',
    sampleOutput: '4 5 1 2 3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    k %= n
    if k > 0:
        a = a[-k:] + a[:-k]
    print(" ".join(map(str, a)))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int shift = static_cast<int>(k % n);
    if (shift > 0) {
        rotate(a.begin(), a.begin() + (n - shift), a.end());
    }
    for (int i = 0; i < n; i++) {
        if (i) cout << " ";
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nếu mô phỏng xoay từng bước K lần sẽ tốn O(N × K) → chắc chắn quá thời gian (TLE) khi K = 10⁹.
- Nhận xét: xoay đủ N lần thì mảng quay về đúng trạng thái ban đầu! Do đó xoay K lần hoàn toàn tương đương với xoay k = K % N lần.
- Khi xoay phải k bước (0 < k < N), k phần tử cuối cùng sẽ lên đứng đầu, tiếp theo là N - k phần tử đầu mảng.

2. Các bước thực hiện
- Bước 1: Đọc N, K và mảng a.
- Bước 2: Rút gọn k = K % N.
- Bước 3: Nếu k > 0, ghép k phần tử cuối lên trước N - k phần tử đầu (Python dùng a[-k:] + a[:-k]; C++ dùng rotate(a.begin(), a.begin() + (n - k), a.end())).
- Bước 4: In mảng kết quả.

3. Minh họa trên ví dụ
- Mảng [1, 2, 3, 4, 5], N = 5, K = 2 → k = 2 % 5 = 2.
- 2 phần tử cuối [4, 5] đưa lên đầu + [1, 2, 3] → kết quả: 4 5 1 2 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Khi k == 0 (ví dụ K = 0 hoặc K chia hết cho N), trong Python tuyệt đối KHÔNG viết a[-0:] + a[:-0] vì a[0:] + a[:0] cho đúng nhưng dễ nhầm; kiểm tra "if k > 0:" là sạch và an toàn nhất.`,
    tests: [
      { orderIndex: 1, inputData: '5 2\n1 2 3 4 5\n', expectedOutput: '4 5 1 2 3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 0\n1 2 3 4 5\n', expectedOutput: '1 2 3 4 5', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 1000000000\n1 2 3 4 5\n', expectedOutput: '1 2 3 4 5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 1000000003\n10 20 30 40\n', expectedOutput: '20 30 40 10', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 999\n7\n', expectedOutput: '7', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR07',
    themisCode: 'ARR07',
    title: 'Bài 07: Loại bỏ phần tử trùng lặp giữ nguyên thứ tự',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy loại bỏ các phần tử xuất hiện lặp lại sao cho mỗi giá trị chỉ được giữ lại đúng một lần tại vị trí xuất hiện đầu tiên của nó.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR07.INP).',
    outputFormat: 'Dòng 1: số lượng phần tử phân biệt M.\nDòng 2: M số nguyên sau khi lọc trùng theo đúng thứ tự xuất hiện đầu tiên.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n4 2 4 5 2 1 5',
    sampleOutput: '4\n4 2 5 1',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    seen = set()
    res = []
    for x in a:
        if x not in seen:
            seen.add(x)
            res.append(str(x))
    print(len(res))
    print(" ".join(res))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    unordered_set<long long> seen;
    seen.reserve(n * 2);
    vector<long long> res;
    res.reserve(n);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (seen.insert(x).second) {
            res.push_back(x);
        }
    }
    cout << res.size() << "\\n";
    for (size_t i = 0; i < res.size(); i++) {
        if (i) cout << " ";
        cout << res[i];
    }
    cout << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nếu kiểm tra "x có trong mảng kết quả res chưa" bằng duyệt mảng res thì tốn O(N²) → TLE khi N = 2×10⁵.
- Ta dùng thêm một tập hợp bảng băm seen (set trong Python, unordered_set trong C++) để tra cứu sự tồn tại trong O(1). Mỗi khi gặp x chưa có trong seen thì đưa x vào cả seen lẫn mảng kết quả res.

2. Các bước thực hiện
- Bước 1: Đọc N và khởi tạo tập hợp rỗng seen cùng mảng kết quả res.
- Bước 2: Duyệt từng phần tử x của mảng đầu vào.
- Bước 3: Nếu x chưa có trong seen: thêm x vào seen và nối x vào cuối res.
- Bước 4: In độ dài res trên dòng 1 và các phần tử res trên dòng 2.

3. Minh họa trên ví dụ
- Dãy [4, 2, 4, 5, 2, 1, 5]:
  + 4 (mới) → res=[4]
  + 2 (mới) → res=[4, 2]
  + 4 (đã thấy, bỏ qua)
  + 5 (mới) → res=[4, 2, 5]
  + 2 (bỏ qua) → 1 (mới) → res=[4, 2, 5, 1] → 5 (bỏ qua).
- In 4 và "4 2 5 1".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian trung bình O(N), bộ nhớ O(N).
- Lưu ý: Không dùng hàm sort() + unique() vì sort sẽ phá vỡ thứ tự xuất hiện ban đầu của mảng.`,
    tests: [
      { orderIndex: 1, inputData: '7\n4 2 4 5 2 1 5\n', expectedOutput: '4\n4 2 5 1', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n9 9 9 9 9\n', expectedOutput: '1\n9', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n-10 0 10 -10\n', expectedOutput: '3\n-10 0 10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n5 4 3 2 1\n', expectedOutput: '5\n5 4 3 2 1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n1000000000 -1000000000 1000000000 0 0 -1000000000\n', expectedOutput: '3\n1000000000 -1000000000 0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR08',
    themisCode: 'ARR08',
    title: 'Bài 08: Đoạn con liên tiếp tăng ngặt dài nhất',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm độ dài của đoạn con gồm các phần tử đứng liên tiếp nhau dài nhất sao cho các phần tử trong đoạn đó tăng ngặt (phần tử đứng sau lớn hơn hẳn phần tử đứng ngay trước nó).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR08.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn con liên tiếp tăng ngặt dài nhất.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '8\n3 1 2 5 4 6 7 8',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cur = 1
    best = 1
    for i in range(1, n):
        if a[i] > a[i - 1]:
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
        if (a[i] > a[i - 1]) {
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
- Duyệt tuyến tính một lượt từ trái sang phải, dùng biến cur lưu độ dài đoạn tăng ngặt đang kết thúc tại vị trí hiện tại i, và biến best lưu độ dài kỷ lục.
- Nếu a[i] > a[i-1], ta nối dài được đoạn hiện tại (cur += 1) và cập nhật best. Ngược lại, đoạn bị ngắt nên bắt đầu đoạn mới từ chính a[i] (cur = 1).

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a.
- Bước 2: Khởi tạo cur = 1, best = 1 (vì mỗi phần tử đứng riêng đã tạo thành đoạn độ dài 1).
- Bước 3: Lặp i từ 1 đến N - 1: nếu a[i] > a[i - 1] tăng cur và cập nhật best = max(best, cur); ngược lại đặt cur = 1.
- Bước 4: In ra best.

3. Minh họa trên ví dụ
- Dãy [3, 1, 2, 5, 4, 6, 7, 8]:
  + Đoạn tăng 1: [3] (độ dài 1)
  + Đoạn tăng 2: [1, 2, 5] (độ dài 3)
  + Đoạn tăng 3: [4, 6, 7, 8] (độ dài 4) → kết quả lớn nhất là 4.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Khi đoạn tăng kéo dài đến tận phần tử cuối cùng của mảng, việc cập nhật best ngay bên trong nhánh a[i] > a[i-1] giúp không bao giờ bị sót đoạn cuối.`,
    tests: [
      { orderIndex: 1, inputData: '8\n3 1 2 5 4 6 7 8\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n5 4 3 2 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n2 2 2 2 2\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n10\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '7\n-5 -2 0 1 1 2 3\n', expectedOutput: '4', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR09',
    themisCode: 'ARR09',
    title: 'Bài 09: Truy vấn tổng đoạn [L, R] bằng mảng cộng dồn',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và Q truy vấn. Mỗi truy vấn gồm hai số nguyên L, R (1 ≤ L ≤ R ≤ N), yêu cầu tính tổng các phần tử a_L + a_{L+1} + ... + a_R.\n\nLưu ý: Với N, Q lên tới 10⁵, nếu mỗi truy vấn đều dùng vòng lặp cộng từ L đến R sẽ bị quá thời gian (TLE). Hãy sử dụng mảng cộng dồn (Prefix Sum).',
    inputFormat: 'Dòng 1: hai số nguyên dương N và Q.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ.\nQ dòng tiếp theo: mỗi dòng chứa hai số nguyên L và R (hoặc tệp ARR09.INP).',
    outputFormat: 'Gồm Q dòng, dòng thứ i ghi tổng đoạn [L, R] của truy vấn thứ i.',
    constraintsText: '1 ≤ N, Q ≤ 10⁵; |aᵢ| ≤ 10⁹; 1 ≤ L ≤ R ≤ N.',
    sampleInput: '5 3\n4 -1 5 2 3\n2 4\n1 5\n3 3',
    sampleOutput: '6\n13\n5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    pref = [0] * (n + 1)
    idx = 2
    for i in range(1, n + 1):
        pref[i] = pref[i - 1] + data[idx]
        idx += 1
    out = []
    for _ in range(q):
        l = data[idx]
        r = data[idx + 1]
        idx += 2
        out.append(str(pref[r] - pref[l - 1]))
    sys.stdout.write("\\n".join(out) + "\\n")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pref[i] = pref[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << (pref[r] - pref[l - 1]) << "\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Xây dựng mảng cộng dồn pref có N + 1 phần tử với pref[0] = 0 và pref[i] = a₁ + a₂ + ... + aᵢ = pref[i - 1] + aᵢ.
- Khi đó tổng đoạn [L, R] được tính ngay lập tức trong O(1) bằng công thức:
  S(L, R) = pref[R] − pref[L - 1].

2. Các bước thực hiện
- Bước 1: Đọc N, Q và khởi tạo mảng pref kích thước N + 1 (kiểu long long trong C++).
- Bước 2: Dùng 1 vòng lặp tính pref[i] = pref[i - 1] + aᵢ cho i = 1..N.
- Bước 3: Với mỗi truy vấn (L, R), in pref[R] - pref[L - 1].

3. Minh họa trên ví dụ
- Mảng a = [4, -1, 5, 2, 3] → pref = [0, 4, 3, 8, 10, 13].
- Truy vấn [2, 4]: pref[4] - pref[1] = 10 - 4 = 6.
- Truy vấn [1, 5]: pref[5] - pref[0] = 13 - 0 = 13.
- Truy vấn [3, 3]: pref[3] - pref[2] = 8 - 3 = 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N + Q), bộ nhớ O(N).
- Lưu ý: Dùng "\\n" (C++) và sys.stdout.write("\\n".join(out)) (Python) để in nhanh 10⁵ dòng, tránh gọi print() hoặc endl 10⁵ lần gây TLE.`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n4 -1 5 2 3\n2 4\n1 5\n3 3\n', expectedOutput: '6\n13\n5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 2\n-5 -10 -3 -2\n1 4\n2 3\n', expectedOutput: '-20\n-13', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 1\n1000000000\n1 1\n', expectedOutput: '1000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 2\n1000000000 1000000000 1000000000 1000000000 1000000000\n1 5\n2 4\n', expectedOutput: '5000000000\n3000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 4\n1 -1 1 -1 1 -1\n1 6\n1 5\n2 6\n3 4\n', expectedOutput: '0\n1\n-1\n0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ARR10',
    themisCode: 'ARR10',
    title: 'Bài 10: Tìm hiệu lớn nhất a[j] - a[i] với i < j',
    topicId: 'mang-1-chieu-list',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ (N ≥ 2). Hãy tìm giá trị lớn nhất có thể của hiệu aⱼ − aᵢ sao cho chỉ số i đứng trước chỉ số j (1 ≤ i < j ≤ N).\n\n(Chú ý: kết quả có thể là số âm nếu mảng giảm ngặt).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp ARR10.INP).',
    outputFormat: 'Một số nguyên duy nhất là giá trị lớn nhất của aⱼ − aᵢ (với i < j).',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; -10⁹ ≤ aᵢ ≤ 10⁹.',
    sampleInput: '6\n7 2 5 1 9 4',
    sampleOutput: '8',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    min_so_far = a[0]
    best = a[1] - a[0]
    for j in range(1, n):
        diff = a[j] - min_so_far
        if diff > best:
            best = diff
        if a[j] < min_so_far:
            min_so_far = a[j]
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
    long long minSoFar = a[0];
    long long best = a[1] - a[0];
    for (int j = 1; j < n; j++) {
        long long diff = a[j] - minSoFar;
        if (diff > best) best = diff;
        if (a[j] < minSoFar) minSoFar = a[j];
    }
    cout << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nếu dùng 2 vòng lặp lồng nhau thử mọi cặp (i, j) sẽ tốn O(N²) → TLE khi N = 2×10⁵.
- Cố định chỉ số đứng sau j: để hiệu a[j] − a[i] lớn nhất (với i < j), ta chỉ cần chọn a[i] nhỏ nhất trong tất cả các phần tử đứng TRƯỚC j!
- Do đó chỉ cần duyệt j từ 1 đến N - 1, luôn ghi nhớ giá trị nhỏ nhất bên trái là minSoFar, tính a[j] - minSoFar rồi mới cập nhật minSoFar = min(minSoFar, a[j]).

2. Các bước thực hiện
- Bước 1: Đọc N và mảng a (kiểu long long trong C++).
- Bước 2: Khởi tạo minSoFar = a[0] và best = a[1] - a[0].
- Bước 3: Lặp j từ 1 đến N - 1:
  + Cập nhật best = max(best, a[j] - minSoFar).
  + Sau đó cập nhật minSoFar = min(minSoFar, a[j]).
- Bước 4: In ra best.

3. Minh họa trên ví dụ
- Dãy [7, 2, 5, 1, 9, 4]:
  + j=1 (2): diff = 2-7 = -5, best = -5, minSoFar = 2
  + j=2 (5): diff = 5-2 = 3, best = 3, minSoFar = 2
  + j=3 (1): diff = 1-2 = -1, best = 3, minSoFar = 1
  + j=4 (9): diff = 9-1 = 8, best = 8, minSoFar = 1
  + j=5 (4): diff = 4-1 = 3, best = 8 → Kết quả: 8.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Phải tính diff = a[j] - minSoFar TRƯỚC khi cập nhật minSoFar bằng a[j], để đảm bảo chỉ số i luôn nhỏ hơn hẳn j (không cho phép i == j). Đồng thời khởi tạo best = a[1] - a[0] thay vì 0 để đúng cả khi dãy giảm dần (kết quả âm).`,
    tests: [
      { orderIndex: 1, inputData: '6\n7 2 5 1 9 4\n', expectedOutput: '8', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n10 7 5 1\n', expectedOutput: '-2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2\n-1000000000 1000000000\n', expectedOutput: '2000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n5 5 5 5 5\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n10 1 2 3 4\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
];
