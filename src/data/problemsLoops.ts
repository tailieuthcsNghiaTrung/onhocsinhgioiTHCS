import type { SeedProblem } from './seedCatalog';

export const LOOP_PROBLEMS: SeedProblem[] = [
  {
    id: 'LOOP01',
    themisCode: 'LOOP01',
    title: 'Bài 01: Tính tổng các số lẻ từ 1 đến N',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên dương N. Hãy tính tổng tất cả các số nguyên dương lẻ không vượt quá N:\nS = 1 + 3 + 5 + ... (các số lẻ ≤ N).',
    inputFormat: 'Một số nguyên dương N (hoặc tệp LOOP01.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng S tìm được.',
    constraintsText: 'Subtask 1 (60%): 1 ≤ N ≤ 10⁶.\nSubtask 2 (40%): 1 ≤ N ≤ 10⁹.',
    sampleInput: '7',
    sampleOutput: '16',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    k = (n + 1) // 2
    print(k * k)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    long long k = (n + 1) / 2;
    cout << k * k << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Với N nhỏ (≤ 10⁶), ta có thể dùng vòng lặp for bước nhảy 2: for i in range(1, n + 1, 2) để cộng dồn.
- Tuy nhiên với N lên tới 10⁹, vòng lặp O(N) sẽ quá thời gian (TLE). Nhận xét: số lượng số lẻ từ 1 đến N là k = (N + 1) // 2, và tổng k số lẻ đầu tiên luôn bằng chính xác k²!

2. Các bước thực hiện
- Bước 1: Đọc số nguyên dương N (kiểu long long trong C++).
- Bước 2: Tính số lượng số lẻ k = (N + 1) / 2 (chia nguyên).
- Bước 3: In ra k * k.

3. Minh họa trên ví dụ
- Với N = 7: các số lẻ là 1, 3, 5, 7 (có k = (7+1)//2 = 4 số).
- Tổng S = 1 + 3 + 5 + 7 = 16 = 4².

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1), đạt điểm tuyệt đối cho cả Subtask 2.
- Lưu ý: Với N = 10⁹, k = 5×10⁸ nên k² = 2.5×10¹⁷ — bắt buộc dùng kiểu long long trong C++.`,
    tests: [
      { orderIndex: 1, inputData: '7\n', expectedOutput: '16', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '10\n', expectedOutput: '25', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000\n', expectedOutput: '250000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000\n', expectedOutput: '250000000000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP02',
    themisCode: 'LOOP02',
    title: 'Bài 02: Tính giai thừa N!',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm N. Hãy tính giai thừa N! = 1 × 2 × 3 × ... × N (quy ước 0! = 1).',
    inputFormat: 'Một số nguyên không âm N (hoặc tệp LOOP02.INP).',
    outputFormat: 'Một số nguyên duy nhất là giá trị của N!.',
    constraintsText: '0 ≤ N ≤ 20.',
    sampleInput: '5',
    sampleOutput: '120',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    ans = 1
    for i in range(2, n + 1):
        ans *= i
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long ans = 1;
    for (int i = 2; i <= n; i++) {
        ans *= i;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sử dụng biến tích lũy ans khởi tạo bằng 1 (đồng thời xử lý tự nhiên trường hợp đặc biệt 0! = 1 và 1! = 1).
- Dùng vòng lặp for chạy i từ 2 đến N, mỗi bước nhân dồn ans *= i.

2. Các bước thực hiện
- Bước 1: Đọc N.
- Bước 2: Khởi tạo ans = 1 (kiểu long long trong C++).
- Bước 3: Lặp i từ 2 đến N: ans = ans * i.
- Bước 4: In ra ans.

3. Minh họa trên ví dụ
- Với N = 5: ans = 1 → ×2 = 2 → ×3 = 6 → ×4 = 24 → ×5 = 120.
- Với N = 0: vòng lặp không chạy → in ra 1.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: 13! đã vượt quá giới hạn kiểu int 32-bit, còn 20! = 2.432.902.008.176.640.000 vừa nằm trong kiểu long long 64-bit.`,
    tests: [
      { orderIndex: 1, inputData: '5\n', expectedOutput: '120', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '12\n', expectedOutput: '479001600', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '20\n', expectedOutput: '2432902008176640000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP03',
    themisCode: 'LOOP03',
    title: 'Bài 03: Đếm số chữ số và tính tổng các chữ số của N',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một số nguyên không âm N. Hãy dùng vòng lặp while để đếm xem N có bao nhiêu chữ số và tính tổng tất cả các chữ số của N.',
    inputFormat: 'Một số nguyên không âm N (hoặc tệp LOOP03.INP).',
    outputFormat: 'Ghi hai số nguyên cách nhau một dấu cách: số lượng chữ số và tổng các chữ số của N.',
    constraintsText: '0 ≤ N ≤ 10¹⁸.',
    sampleInput: '2026',
    sampleOutput: '4 10',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    if n == 0:
        print(1, 0)
    else:
        cnt = 0
        total = 0
        while n > 0:
            total += n % 10
            cnt += 1
            n //= 10
        print(cnt, total)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    if (n == 0) {
        cout << "1 0\\n";
        return 0;
    }
    int cnt = 0;
    long long total = 0;
    while (n > 0) {
        total += n % 10;
        cnt++;
        n /= 10;
    }
    cout << cnt << " " << total << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kỹ thuật tách chữ số kinh điển bằng vòng lặp while n > 0: ở mỗi bước, chữ số hàng đơn vị là n % 10; sau khi xử lý xong thì bỏ chữ số cuối bằng phép chia nguyên n //= 10 (hoặc n /= 10).
- Xử lý riêng trường hợp biên N = 0 có đúng 1 chữ số và tổng bằng 0.

2. Các bước thực hiện
- Bước 1: Đọc N. Nếu N == 0 in ngay "1 0".
- Bước 2: Khởi tạo cnt = 0, total = 0.
- Bước 3: Khi N > 0: cộng N % 10 vào total, tăng cnt lên 1, rồi gán N = N // 10.
- Bước 4: In cnt và total.

3. Minh họa trên ví dụ
- N = 2026:
  + Lượt 1: dư 6 → total = 6, cnt = 1, N = 202
  + Lượt 2: dư 2 → total = 8, cnt = 2, N = 20
  + Lượt 3: dư 0 → total = 8, cnt = 3, N = 2
  + Lượt 4: dư 2 → total = 10, cnt = 4, N = 0 → Dừng, in "4 10".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log₁₀ N) (tối đa 19 bước với N ≤ 10¹⁸), bộ nhớ O(1).
- Lưu ý: Nếu quên xét riêng N = 0, vòng while n > 0 sẽ không chạy lần nào và in nhầm "0 0" thay vì "1 0".`,
    tests: [
      { orderIndex: 1, inputData: '2026\n', expectedOutput: '4 10', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '1 0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '9\n', expectedOutput: '1 9', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000000000000000000\n', expectedOutput: '19 1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '9876543210\n', expectedOutput: '10 45', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP04',
    themisCode: 'LOOP04',
    title: 'Bài 04: Đảo ngược số và kiểm tra số đối xứng',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên dương N. Hãy tìm số đảo ngược của N (bỏ các chữ số 0 vô nghĩa ở đầu) và kiểm tra xem N có phải là số đối xứng (đọc xuôi và đọc ngược giống nhau) hay không.',
    inputFormat: 'Một số nguyên dương N (hoặc tệp LOOP04.INP).',
    outputFormat: 'Ghi số đảo ngược của N và từ YES (nếu đối xứng) hoặc NO (nếu không đối xứng), cách nhau một dấu cách.',
    constraintsText: '1 ≤ N ≤ 10¹⁷.',
    sampleInput: '12321',
    sampleOutput: '12321 YES',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    orig = n
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    print(rev, "YES" if rev == orig else "NO")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    long long orig = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + n % 10;
        n /= 10;
    }
    cout << rev << " " << (rev == orig ? "YES" : "NO") << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Lưu lại giá trị ban đầu orig = n trước khi tách chữ số (vì vòng while sẽ làm biến n giảm về 0).
- Xây dựng số đảo ngược rev bằng công thức rev = rev * 10 + (n % 10) trong vòng lặp while n > 0.
- Cuối cùng so sánh rev == orig để biết N có đối xứng hay không.

2. Các bước thực hiện
- Bước 1: Đọc N, lưu orig = N, khởi tạo rev = 0.
- Bước 2: Khi N > 0: gán rev = rev * 10 + N % 10, rồi N = N // 10.
- Bước 3: In rev cùng với "YES" nếu rev == orig, ngược lại "NO".

3. Minh họa trên ví dụ
- N = 12321 → sau vòng while thu được rev = 12321 == orig → "12321 YES".
- N = 1200 → rev = 21 ≠ 1200 → "21 NO" (các chữ số 0 ở đầu tự động được loại bỏ).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log₁₀ N), bộ nhớ O(1).
- Lưu ý: Rất nhiều bạn quên lưu biến orig = n nên cuối vòng lặp so sánh rev == n (lúc này n đã bằng 0!) dẫn đến sai kết quả.`,
    tests: [
      { orderIndex: 1, inputData: '12321\n', expectedOutput: '12321 YES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1200\n', expectedOutput: '21 NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '7\n', expectedOutput: '7 YES', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '123456\n', expectedOutput: '654321 NO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1234567887654321\n', expectedOutput: '1234567887654321 YES', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP05',
    themisCode: 'LOOP05',
    title: 'Bài 05: Tìm chữ số lớn nhất và số lần xuất hiện của nó',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một số nguyên dương N. Hãy tìm chữ số lớn nhất xuất hiện trong N và đếm xem chữ số lớn nhất đó xuất hiện bao nhiêu lần trong N.',
    inputFormat: 'Một số nguyên dương N (hoặc tệp LOOP05.INP).',
    outputFormat: 'Ghi hai số nguyên cách nhau một dấu cách: chữ số lớn nhất và số lần xuất hiện của nó.',
    constraintsText: '1 ≤ N ≤ 10¹⁸.',
    sampleInput: '495929',
    sampleOutput: '9 3',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    best = -1
    cnt = 0
    while n > 0:
        d = n % 10
        if d > best:
            best = d
            cnt = 1
        elif d == best:
            cnt += 1
        n //= 10
    print(best, cnt)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    int best = -1, cnt = 0;
    while (n > 0) {
        int d = n % 10;
        if (d > best) {
            best = d;
            cnt = 1;
        } else if (d == best) {
            cnt++;
        }
        n /= 10;
    }
    cout << best << " " << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Chỉ cần duyệt qua các chữ số của N đúng một lần duy nhất bằng vòng while.
- Duy trì hai biến: best (chữ số lớn nhất đã thấy) và cnt (số lần xuất hiện của best). Khi gặp chữ số d > best thì cập nhật kỷ lục mới (best = d, đặt lại cnt = 1); nếu d == best thì tăng cnt thêm 1.

2. Các bước thực hiện
- Bước 1: Đọc N, khởi tạo best = -1, cnt = 0.
- Bước 2: Trong khi N > 0, lấy d = N % 10.
- Bước 3: Nếu d > best đặt best = d, cnt = 1; ngược lại nếu d == best tăng cnt += 1.
- Bước 4: Chia nguyên N cho 10 và lặp tiếp, sau cùng in best và cnt.

3. Minh họa trên ví dụ
- N = 495929: tách lần lượt 9 (best=9, cnt=1) → 2 → 9 (cnt=2) → 5 → 9 (cnt=3) → 4.
- Kết quả: 9 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log₁₀ N), bộ nhớ O(1).
- Lưu ý: Khi tìm thấy giá trị lớn hơn mới (d > best), nhất định phải đặt lại cnt = 1 (không được giữ cnt cũ).`,
    tests: [
      { orderIndex: 1, inputData: '495929\n', expectedOutput: '9 3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1000\n', expectedOutput: '1 1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '77777\n', expectedOutput: '7 5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '812345678\n', expectedOutput: '8 2', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '909090909090909090\n', expectedOutput: '9 9', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP06',
    themisCode: 'LOOP06',
    title: 'Bài 06: Tìm ƯCLN và BCNN bằng thuật toán Euclid',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên dương a và b. Hãy tìm Ước chung lớn nhất (ƯCLN) và Bội chung nhỏ nhất (BCNN) của a và b.',
    inputFormat: 'Một dòng chứa hai số nguyên dương a, b (hoặc tệp LOOP06.INP).',
    outputFormat: 'Ghi hai số nguyên là ƯCLN(a, b) và BCNN(a, b) cách nhau một dấu cách.',
    constraintsText: '1 ≤ a, b ≤ 10⁹ (chú ý chống tràn số 64-bit khi tính BCNN).',
    sampleInput: '18 24',
    sampleOutput: '6 72',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    a, b = int(data[0]), int(data[1])
    x, y = a, b
    while y != 0:
        x, y = y, x % y
    gcd = x
    lcm = (a // gcd) * b
    print(gcd, lcm)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    long long x = a, y = b;
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    long long gcd = x;
    long long lcm = (a / gcd) * b;
    cout << gcd << " " << lcm << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Thuật toán Euclid sử dụng tính chất ƯCLN(x, y) = ƯCLN(y, x mod y) cho tới khi y = 0 thì x chính là ƯCLN.
- Sau khi có ƯCLN, áp dụng hệ thức BCNN(a, b) = (a / ƯCLN) × b.

2. Các bước thực hiện
- Bước 1: Đọc a, b và sao chép x = a, y = b để giữ nguyên giá trị a, b tính BCNN.
- Bước 2: Lặp while y != 0: cập nhật (x, y) = (y, x % y).
- Bước 3: Gán gcd = x và lcm = (a / gcd) * b rồi in kết quả.

3. Minh họa trên ví dụ
- a = 18, b = 24:
  (18, 24) → (24, 18) → (18, 6) → (6, 0) → gcd = 6.
  lcm = (18 / 6) × 24 = 3 × 24 = 72.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log min(a, b)) (chỉ vài chục bước ngay cả với 10⁹), bộ nhớ O(1).
- Lưu ý: Luôn viết (a / gcd) * b thay vì (a * b) / gcd để tránh tràn số khi a, b lớn.`,
    tests: [
      { orderIndex: 1, inputData: '18 24\n', expectedOutput: '6 72', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '13 17\n', expectedOutput: '1 221', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '100 100\n', expectedOutput: '100 100', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000000000 999999999\n', expectedOutput: '1 999999999000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '48 18\n', expectedOutput: '6 144', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP07',
    themisCode: 'LOOP07',
    title: 'Bài 07: Đếm các số nguyên tố trong đoạn [A, B]',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên dương A và B (A ≤ B). Hãy đếm số lượng các số nguyên tố nằm trong đoạn [A, B].\n\n(Số nguyên tố là số nguyên lớn hơn 1, chỉ có đúng hai ước dương là 1 và chính nó).',
    inputFormat: 'Một dòng chứa hai số nguyên dương A và B (hoặc tệp LOOP07.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng số nguyên tố trong đoạn [A, B].',
    constraintsText: '1 ≤ A ≤ B ≤ 2 × 10⁵.',
    sampleInput: '1 10',
    sampleOutput: '4',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    a, b = int(data[0]), int(data[1])
    if b < 2:
        print(0)
    else:
        is_prime = bytearray(b + 1)
        is_prime[2:] = b"\\x01" * (b - 1)
        p = 2
        while p * p <= b:
            if is_prime[p]:
                is_prime[p * p : b + 1 : p] = b"\\x00" * ((b - p * p) // p + 1)
            p += 1
        lo = max(2, a)
        print(sum(is_prime[lo : b + 1]))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    if (!(cin >> a >> b)) return 0;
    if (b < 2) {
        cout << 0 << "\\n";
        return 0;
    }
    vector<bool> isPrime(b + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int p = 2; p * p <= b; p++) {
        if (isPrime[p]) {
            for (int m = p * p; m <= b; m += p) {
                isPrime[m] = false;
            }
        }
    }
    int cnt = 0;
    for (int x = max(2, a); x <= b; x++) {
        if (isPrime[x]) cnt++;
    }
    cout << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Có hai cách giải:
  + Cách 1 (vòng lặp O((B-A)√B)): kiểm tra từng số x trong [A, B] bằng vòng lặp tới √x (đủ chạy với B ≤ 10⁵ nhưng Python sẽ khá sát giờ nếu B = 2×10⁵).
  + Cách 2 (Sàng Eratosthenes O(B log log B)): dùng hai vòng lặp lồng nhau gạch bỏ bội số của các số nguyên tố từ 2 đến √B, vừa cực nhanh vừa rất ngắn gọn.

2. Các bước thực hiện
- Bước 1: Đọc A, B. Nếu B < 2 in ngay 0.
- Bước 2: Tạo mảng đánh dấu isPrime kích thước B + 1, ban đầu gán True từ 2 đến B.
- Bước 3: Lặp p từ 2 khi p * p ≤ B: nếu isPrime[p] đúng thì đánh dấu các bội p², p² + p, ... đến B là False.
- Bước 4: Đếm số phần tử True trong đoạn [max(2, A), B] và in ra.

3. Minh họa trên ví dụ
- Với A = 1, B = 10: sàng tìm ra các số nguyên tố là 2, 3, 5, 7 → tổng cộng 4 số.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(B log log B), bộ nhớ O(B).
- Lưu ý: Số 1 KHÔNG phải là số nguyên tố! Nhớ đặt lo = max(2, A) hoặc đánh dấu isPrime[1] = false.`,
    tests: [
      { orderIndex: 1, inputData: '1 10\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1 1\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2 2\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '10 50\n', expectedOutput: '11', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 200000\n', expectedOutput: '17984', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP08',
    themisCode: 'LOOP08',
    title: 'Bài 08: Số Fibonacci thứ N chia lấy dư cho 10⁹ + 7',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Dãy Fibonacci được định nghĩa: F(1) = 1, F(2) = 1 và F(i) = F(i - 1) + F(i - 2) với mọi i ≥ 3.\n\nCho số nguyên dương N, hãy tính số dư của F(N) khi chia cho 10⁹ + 7 (1000000007).',
    inputFormat: 'Một số nguyên dương N (hoặc tệp LOOP08.INP).',
    outputFormat: 'Một số nguyên duy nhất là F(N) mod (10⁹ + 7).',
    constraintsText: '1 ≤ N ≤ 10⁵.',
    sampleInput: '10',
    sampleOutput: '55',
    solutionPython: `import sys

MOD = 1000000007
data = sys.stdin.read().split()
if data:
    n = int(data[0])
    if n <= 2:
        print(1)
    else:
        a, b = 1, 1
        for _ in range(3, n + 1):
            a, b = b, (a + b) % MOD
        print(b)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007LL;
    int n;
    if (!(cin >> n)) return 0;
    if (n <= 2) {
        cout << 1 << "\\n";
        return 0;
    }
    long long a = 1, b = 1;
    for (int i = 3; i <= n; i++) {
        long long c = (a + b) % MOD;
        a = b;
        b = c;
    }
    cout << b << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Không dùng hàm đệ quy F(n-1) + F(n-2) vì độ phức tạp là O(2^N) (quá thời gian ngay từ N = 45).
- Dùng vòng lặp for với đúng hai biến trạng thái a = F(i-2) và b = F(i-1), mỗi bước tính c = (a + b) % MOD rồi trượt a = b, b = c.

2. Các bước thực hiện
- Bước 1: Đọc N. Nếu N ≤ 2 in ngay 1.
- Bước 2: Khởi tạo a = 1, b = 1 và hằng số MOD = 1000000007.
- Bước 3: Lặp i từ 3 đến N: tính c = (a + b) % MOD, gán a = b, b = c.
- Bước 4: In ra b.

3. Minh họa trên ví dụ
- Với N = 10, dãy là: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 → F(10) = 55.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Phải lấy dư % MOD NGAY BÊN TRONG vòng lặp ở mỗi bước cộng; nếu tính xong F(10⁵) mới chia dư thì C++ tràn số còn Python bị chậm do số nguyên có hàng chục nghìn chữ số.`,
    tests: [
      { orderIndex: 1, inputData: '10\n', expectedOutput: '55', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '50\n', expectedOutput: '586268941', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000\n', expectedOutput: '517691607', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '100000\n', expectedOutput: '911435502', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP09',
    themisCode: 'LOOP09',
    title: 'Bài 09: Phân tích N ra thừa số nguyên tố',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên dương N (N ≥ 2). Hãy phân tích N thành tích các thừa số nguyên tố và in tất cả các thừa số nguyên tố đó theo thứ tự không giảm (nếu một thừa số lặp k lần thì in k lần).',
    inputFormat: 'Một số nguyên dương N (hoặc tệp LOOP09.INP).',
    outputFormat: 'Các thừa số nguyên tố của N theo thứ tự không giảm, cách nhau một dấu cách.',
    constraintsText: '2 ≤ N ≤ 10¹².',
    sampleInput: '60',
    sampleOutput: '2 2 3 5',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    res = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            res.append(str(d))
            n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        res.append(str(n))
    print(" ".join(res))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    vector<long long> res;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        while (n % d == 0) {
            res.push_back(d);
            n /= d;
        }
    }
    if (n > 1) res.push_back(n);
    for (size_t i = 0; i < res.size(); i++) {
        if (i) cout << " ";
        cout << res[i];
    }
    cout << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Thử chia N cho các ước d từ 2 tăng dần (sau số 2 chỉ cần thử các số lẻ 3, 5, 7, ...) với điều kiện d * d ≤ N.
- Mỗi khi N chia hết cho d, dùng vòng while n % d == 0 để chia triệt để mọi lũy thừa của d. Nhờ chia hết các ước nhỏ trước, mọi d chia hết N đều chắc chắn là số nguyên tố!
- Sau vòng lặp, nếu phần dư N > 1 thì phần còn lại đó chính là thừa số nguyên tố lớn hơn √N ban đầu.

2. Các bước thực hiện
- Bước 1: Đọc N (kiểu long long trong C++ vì N ≤ 10¹²).
- Bước 2: Lặp d từ 2 khi d * d ≤ N (bước nhảy 1 từ 2→3, sau đó nhảy 2).
- Bước 3: Bên trong, trong khi N % d == 0 thì ghi nhận d và gán N //= d.
- Bước 4: Sau vòng lặp, nếu N > 1 thì thêm N vào danh sách kết quả rồi in ra.

3. Minh họa trên ví dụ
- N = 60:
  + d = 2: 60 → 30 → 15 (ghi nhận 2, 2).
  + d = 3: 15 → 5 (ghi nhận 3).
  + d = 5: 5*5 = 25 > 5 nên dừng vòng lặp. Phần còn lại N = 5 > 1 → ghi nhận 5.
  + Kết quả: 2 2 3 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(√N) (tối đa ~5×10⁵ bước lẻ cho N = 10¹²), bộ nhớ O(log N).
- Lưu ý: Không bao giờ quên bước kiểm tra "if (n > 1)" sau vòng lặp — nếu N là số nguyên tố lớn (như 999999999989), bước này sẽ cho ra chính nó.`,
    tests: [
      { orderIndex: 1, inputData: '60\n', expectedOutput: '2 2 3 5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2\n', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1024\n', expectedOutput: '2 2 2 2 2 2 2 2 2 2', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '999999999989\n', expectedOutput: '999999999989', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000000\n', expectedOutput: '2 2 2 2 2 2 2 2 2 2 2 2 5 5 5 5 5 5 5 5 5 5 5 5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LOOP10',
    themisCode: 'LOOP10',
    title: 'Bài 10: Đếm số chữ số 0 tận cùng của N!',
    topicId: 'vong-lap-for-while',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm N. Hãy cho biết khi viết giá trị của N! trong hệ thập phân thì có bao nhiêu chữ số 0 liên tiếp ở tận cùng bên phải.\n\nVí dụ: 10! = 3628800 có 2 chữ số 0 tận cùng.',
    inputFormat: 'Một số nguyên không âm N (hoặc tệp LOOP10.INP).',
    outputFormat: 'Một số nguyên duy nhất là số chữ số 0 tận cùng của N!.',
    constraintsText: '0 ≤ N ≤ 10¹⁸.',
    sampleInput: '25',
    sampleOutput: '6',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    ans = 0
    while n >= 5:
        n //= 5
        ans += n
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    long long ans = 0;
    while (n >= 5) {
        n /= 5;
        ans += n;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Mỗi chữ số 0 tận cùng được tạo ra bởi một cặp thừa số (2 × 5) trong phân tích thừa số nguyên tố của N!.
- Vì trong N! số lượng thừa số 2 luôn lớn hơn nhiều so với số lượng thừa số 5, nên số chữ số 0 tận cùng chính bằng số mũ của 5 trong N! (công thức Legendre):
  ans = ⌊N/5⌋ + ⌊N/25⌋ + ⌊N/125⌋ + ...
- Thay vì nhân lũy thừa 5 (dễ bị tràn số 64-bit khi 5^k > 10¹⁸), ta chia dần N cho 5 bằng vòng lặp while n >= 5 và cộng dồn!

2. Các bước thực hiện
- Bước 1: Đọc N (kiểu long long trong C++).
- Bước 2: Khởi tạo ans = 0.
- Bước 3: Lặp khi N ≥ 5: gán N = N // 5, rồi ans += N.
- Bước 4: In ra ans.

3. Minh họa trên ví dụ
- N = 25:
  + Lượt 1: N = 25 // 5 = 5 → ans = 5 (các bội của 5: 5, 10, 15, 20, 25).
  + Lượt 2: N = 5 // 5 = 1 → ans = 5 + 1 = 6 (số 25 đóng góp thêm 1 thừa số 5 nữa).
  + N = 1 < 5 → Dừng, kết quả 6.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log₅ N) (chỉ 25 vòng lặp cho N = 10¹⁸!), bộ nhớ O(1).
- Lưu ý: Tuyệt đối không tính N! trực tiếp rồi đếm số 0 vì 100! đã quá lớn; đồng thời chia N cho 5 an toàn hơn việc nhân biến p *= 5 (tránh tràn long long).`,
    tests: [
      { orderIndex: 1, inputData: '25\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '10\n', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '100\n', expectedOutput: '24', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000000000000\n', expectedOutput: '249999999999999995', isSample: false, weight: 1 },
    ],
  },
];
