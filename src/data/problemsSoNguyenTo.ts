import type { SeedProblem } from './seedCatalog';

export const SO_NGUYEN_TO_PROBLEMS: SeedProblem[] = [
  {
    id: 'SNT01',
    themisCode: 'SNT01',
    title: 'Bài 01: Kiểm tra số nguyên tố (N ≤ 10¹²)',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một số nguyên N (có thể âm, bằng 0, 1 hoặc lên tới 10¹²). Hãy kiểm tra xem N có phải là số nguyên tố hay không.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên N (hoặc tệp SNT01.INP).',
    outputFormat: 'Ghi YES nếu N là số nguyên tố, ngược lại ghi NO.',
    constraintsText: '-10¹² ≤ N ≤ 10¹².',
    sampleInput: '999999999989',
    sampleOutput: 'YES',
    solutionPython: `import sys

def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

data = sys.stdin.read().split()
if data:
    print("YES" if is_prime(int(data[0])) else "NO")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    cout << (isPrime(n) ? "YES" : "NO") << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Mọi hợp số N đều có ít nhất một ước nguyên tố ≤ √N.
- Mọi số nguyên tố > 3 đều có dạng 6k ± 1 nên bước nhảy i += 6 giúp tăng tốc gấp 3 lần so với duyệt lẻ thông thường.

2. Các bước thực hiện
- Bước 1: Loại ngay n < 2 (NO), n == 2 hoặc 3 (YES), chia hết cho 2 hoặc 3 (NO).
- Bước 2: Duyệt i = 5, 11, 17, ... với i * i <= n kiểm tra chia hết cho i và i + 2.

3. Minh họa trên ví dụ
- 999999999989 là số nguyên tố lớn nhất nhỏ hơn 10¹² → kết quả YES.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(√N / 3), Bộ nhớ: O(1).
- Lưu ý: Số âm, 0 và 1 đều KHÔNG phải số nguyên tố.`,
    tests: [
      { orderIndex: 1, inputData: '999999999989\n', expectedOutput: 'YES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2\n', expectedOutput: 'YES', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '-7\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '999999999997\n', expectedOutput: 'NO', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT02',
    themisCode: 'SNT02',
    title: 'Bài 02: Đếm số nguyên tố không vượt quá N (Sàng Eratosthenes)',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm N (0 ≤ N ≤ 2 × 10⁶). Hãy sử dụng Sàng Eratosthenes để đếm xem có bao nhiêu số nguyên tố nhỏ hơn hoặc bằng N.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên N (hoặc tệp SNT02.INP).',
    outputFormat: 'Một số nguyên là số lượng số nguyên tố ≤ N.',
    constraintsText: '0 ≤ N ≤ 2 × 10⁶.',
    sampleInput: '100',
    sampleOutput: '25',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    if n < 2:
        print(0)
    else:
        is_p = bytearray(b"\\x01") * (n + 1)
        is_p[0] = is_p[1] = 0
        for i in range(2, int(n ** 0.5) + 1):
            if is_p[i]:
                is_p[i * i : n + 1 : i] = bytearray(len(range(i * i, n + 1, i)))
        print(sum(is_p))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    if (n < 2) {
        cout << 0 << '\\n';
        return 0;
    }
    vector<bool> isP(n + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++) {
        if (isP[i]) {
            for (int j = i * i; j <= n; j += i) isP[j] = false;
        }
    }
    int cnt = 0;
    for (int i = 2; i <= n; i++) if (isP[i]) cnt++;
    cout << cnt << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sàng Eratosthenes: ban đầu coi mọi số từ 2..N đều là nguyên tố; mỗi khi gặp số i chưa bị gạch, gạch tất cả bội của i từ i² đến N.

2. Các bước thực hiện
- Bước 1: Xử lý n < 2 → in 0.
- Bước 2: Sàng từ i = 2 đến √N rồi đếm số phần tử còn lại bằng 1 / true.

3. Minh họa trên ví dụ
- Từ 1 đến 100 có đúng 25 số nguyên tố.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log log N), Bộ nhớ: O(N).
- Lưu ý Python: Dùng bytearray + slice assignment nhanh gấp ~15 lần so với vòng for lồng nhau.`,
    tests: [
      { orderIndex: 1, inputData: '100\n', expectedOutput: '25', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '10000\n', expectedOutput: '1229', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000\n', expectedOutput: '78498', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT03',
    themisCode: 'SNT03',
    title: 'Bài 03: Tìm số nguyên tố nhỏ nhất lớn hơn hoặc bằng N',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên N (1 ≤ N ≤ 10¹²). Hãy tìm số nguyên tố NHỎ NHẤT mà lớn hơn hoặc bằng N.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên N (hoặc tệp SNT03.INP).',
    outputFormat: 'Một số nguyên là số nguyên tố nhỏ nhất ≥ N.',
    constraintsText: '1 ≤ N ≤ 10¹².',
    sampleInput: '24',
    sampleOutput: '29',
    solutionPython: `import sys

def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    if n <= 2:
        print(2)
    else:
        if n % 2 == 0:
            n += 1
        while not is_prime(n):
            n += 2
        print(n)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    if (n <= 2) {
        cout << 2 << '\\n';
        return 0;
    }
    if (n % 2 == 0) n++;
    while (!isPrime(n)) n += 2;
    cout << n << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Khoảng cách giữa hai số nguyên tố liên tiếp ở tầm 10¹² tối đa chỉ vài trăm đơn vị.
- Vì vậy chỉ cần tăng dần N (chỉ thử số lẻ từ 3 trở đi) và kiểm tra nguyên tố O(√N) cho đến khi gặp số đầu tiên thỏa mãn.

2. Các bước thực hiện
- Bước 1: Nếu N ≤ 2 in 2 ngay.
- Bước 2: Nếu N chẵn thì tăng N lên 1; sau đó lặp while (!isPrime(N)) N += 2.

3. Minh họa trên ví dụ
- N = 24 → thử 25 (chia hết 5), 27 (chia hết 3), 29 (nguyên tố!) → in 29.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(gap × √N) chạy rất nhanh dưới 0.05s ngay cả với N = 10¹².`,
    tests: [
      { orderIndex: 1, inputData: '24\n', expectedOutput: '29', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2\n', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '999999999990\n', expectedOutput: '1000000000039', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '17\n', expectedOutput: '17', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT04',
    themisCode: 'SNT04',
    title: 'Bài 04: Phân tích thừa số nguyên tố dạng lũy thừa',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên dương N (2 ≤ N ≤ 10¹²). Hãy phân tích N thành tích các thừa số nguyên tố tăng dần theo định dạng p₁^e₁*p₂^e₂*... (nếu số mũ eᵢ = 1 thì chỉ ghi pᵢ, không ghi "^1").',
    inputFormat: 'Một dòng duy nhất chứa số nguyên N (hoặc tệp SNT04.INP).',
    outputFormat: 'Một dòng duy nhất ghi biểu thức phân tích thừa số nguyên tố của N.',
    constraintsText: '2 ≤ N ≤ 10¹².',
    sampleInput: '360',
    sampleOutput: '2^3*3^2*5',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    parts = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            cnt = 0
            while n % d == 0:
                n //= d
                cnt += 1
            parts.append(f"{d}^{cnt}" if cnt > 1 else str(d))
        d += 1 if d == 2 else 2
    if n > 1:
        parts.append(str(n))
    print("*".join(parts))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    vector<string> parts;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        if (n % d == 0) {
            int cnt = 0;
            while (n % d == 0) {
                n /= d;
                cnt++;
            }
            if (cnt > 1) parts.push_back(to_string(d) + "^" + to_string(cnt));
            else parts.push_back(to_string(d));
        }
    }
    if (n > 1) parts.push_back(to_string(n));
    for (size_t i = 0; i < parts.size(); i++) {
        if (i > 0) cout << '*';
        cout << parts[i];
    }
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Duyệt ước d = 2 rồi các số lẻ 3, 5, 7, ... với d * d <= n.
- Mỗi khi n chia hết cho d, chia liên tiếp để đếm số mũ cnt (đảm bảo d luôn là số nguyên tố vì các ước nhỏ hơn đã bị chia hết).
- Kết thúc vòng lặp, nếu n > 1 thì phần dư n chính là một thừa số nguyên tố có mũ 1.

2. Các bước thực hiện
- Bước 1: Duyệt d và gom từng chuỗi "d^cnt" (nếu cnt > 1) hoặc "d" vào danh sách parts.
- Bước 2: Nếu n > 1 thêm n vào parts, rồi nối bằng dấu '*'.

3. Minh họa trên ví dụ
- 360 = 2³ × 3² × 5 → in "2^3*3^2*5".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(√N), Bộ nhớ: O(log N).
- Lưu ý: Quên kiểm tra if (n > 1) ở cuối là lỗi hay gặp nhất khi N là số nguyên tố hoặc chứa 1 ước nguyên tố > √N.`,
    tests: [
      { orderIndex: 1, inputData: '360\n', expectedOutput: '2^3*3^2*5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '999999999989\n', expectedOutput: '999999999989', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '64\n', expectedOutput: '2^6', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000000000000\n', expectedOutput: '2^12*5^12', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '210\n', expectedOutput: '2*3*5*7', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT05',
    themisCode: 'SNT05',
    title: 'Bài 05: Q truy vấn tổng các số nguyên tố trong đoạn [L, R]',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho Q truy vấn. Mỗi truy vấn gồm hai số nguyên L và R (1 ≤ L ≤ R ≤ 10⁶). Hãy tính tổng tất cả các số nguyên tố nằm trong đoạn [L, R].',
    inputFormat:
      'Dòng 1: số nguyên dương Q.\nQ dòng tiếp theo: mỗi dòng hai số L, R (hoặc tệp SNT05.INP).',
    outputFormat: 'Gồm Q dòng, mỗi dòng là tổng các số nguyên tố trong đoạn [L, R].',
    constraintsText: '1 ≤ Q ≤ 2 × 10⁵; 1 ≤ L ≤ R ≤ 10⁶.',
    sampleInput: '3\n1 10\n10 20\n14 16',
    sampleOutput: '17\n60\n0',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    q = data[0]
    queries = []
    max_r = 2
    idx = 1
    for _ in range(q):
        l, r = data[idx], data[idx + 1]
        idx += 2
        queries.append((l, r))
        if r > max_r:
            max_r = r

    is_p = bytearray(b"\\x01") * (max_r + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, int(max_r ** 0.5) + 1):
        if is_p[i]:
            is_p[i * i : max_r + 1 : i] = bytearray(len(range(i * i, max_r + 1, i)))

    pref = [0] * (max_r + 1)
    s = 0
    for i in range(2, max_r + 1):
        if is_p[i]:
            s += i
        pref[i] = s

    print("\\n".join(str(pref[r] - pref[l - 1]) for l, r in queries))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    if (!(cin >> q)) return 0;
    vector<pair<int, int>> queries(q);
    int maxR = 2;
    for (int i = 0; i < q; i++) {
        cin >> queries[i].first >> queries[i].second;
        maxR = max(maxR, queries[i].second);
    }
    vector<bool> isP(maxR + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= maxR; i++) {
        if (isP[i]) {
            for (int j = i * i; j <= maxR; j += i) isP[j] = false;
        }
    }
    vector<long long> pref(maxR + 1, 0);
    for (int i = 1; i <= maxR; i++) {
        pref[i] = pref[i - 1] + (isP[i] ? i : 0);
    }
    for (auto [l, r] : queries) {
        cout << pref[r] - pref[l - 1] << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kết hợp Sàng Eratosthenes + Mảng cộng dồn: tìm maxR lớn nhất trong các truy vấn, sàng nguyên tố đến maxR rồi xây mảng pref[i] là tổng các số nguyên tố ≤ i.
- Mỗi truy vấn [L, R] trả lời tức thì: pref[R] - pref[L - 1] trong O(1).

2. Các bước thực hiện
- Bước 1: Đọc toàn bộ Q truy vấn và xác định maxR.
- Bước 2: Sàng nguyên tố đến maxR, dựng mảng pref[0..maxR].
- Bước 3: In pref[R] - pref[L - 1] cho từng truy vấn.

3. Minh họa trên ví dụ
- [1, 10]: 2 + 3 + 5 + 7 = 17; [10, 20]: 11 + 13 + 17 + 19 = 60; [14, 16]: 0.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(maxR log log maxR + Q), Bộ nhớ: O(maxR).
- Lưu ý: Tổng các số nguyên tố ≤ 10⁶ đạt ~3.75×10¹⁰ (vượt int) → C++ dùng long long cho pref.`,
    tests: [
      { orderIndex: 1, inputData: '3\n1 10\n10 20\n14 16\n', expectedOutput: '17\n60\n0', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2\n1 1\n2 2\n', expectedOutput: '0\n2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2\n1 100\n50 100\n', expectedOutput: '1060\n732', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n1 1000\n', expectedOutput: '76127', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '2\n100 110\n90 96\n', expectedOutput: '420\n0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT06',
    themisCode: 'SNT06',
    title: 'Bài 06: Đếm cặp số nguyên tố sinh đôi không vượt quá N',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Hai số nguyên tố (p, p + 2) được gọi là một cặp số nguyên tố sinh đôi (ví dụ: (3, 5), (5, 7), (11, 13)...). Cho số nguyên dương N (1 ≤ N ≤ 2 × 10⁶), hãy đếm số lượng cặp số nguyên tố sinh đôi (p, p + 2) sao cho p + 2 ≤ N.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên dương N (hoặc tệp SNT06.INP).',
    outputFormat: 'Một số nguyên là số cặp nguyên tố sinh đôi thỏa mãn.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁶.',
    sampleInput: '20',
    sampleOutput: '4',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    if n < 5:
        print(0)
    else:
        is_p = bytearray(b"\\x01") * (n + 1)
        is_p[0] = is_p[1] = 0
        for i in range(2, int(n ** 0.5) + 1):
            if is_p[i]:
                is_p[i * i : n + 1 : i] = bytearray(len(range(i * i, n + 1, i)))
        ans = 0
        for p in range(3, n - 1, 2):
            if is_p[p] and is_p[p + 2]:
                ans += 1
        print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    if (n < 5) {
        cout << 0 << '\\n';
        return 0;
    }
    vector<bool> isP(n + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++) {
        if (isP[i]) {
            for (int j = i * i; j <= n; j += i) isP[j] = false;
        }
    }
    int ans = 0;
    for (int p = 3; p + 2 <= n; p += 2) {
        if (isP[p] && isP[p + 2]) ans++;
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sàng Eratosthenes đến N, sau đó duyệt các số lẻ p từ 3 đến N - 2 và đếm số lần cả isP[p] và isP[p + 2] cùng đúng.

2. Các bước thực hiện
- Bước 1: Nếu N < 5 thì in 0 (cặp sinh đôi nhỏ nhất là (3, 5)).
- Bước 2: Sàng nguyên tố đến N rồi duyệt p = 3, 5, 7, ... ≤ N - 2.

3. Minh họa trên ví dụ
- Với N = 20 có 4 cặp: (3, 5), (5, 7), (11, 13), (17, 19).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log log N), Bộ nhớ: O(N).
- Lưu ý: Số 2 không có cặp sinh đôi vì 2 + 2 = 4 là hợp số nên chỉ cần duyệt p lẻ từ 3.`,
    tests: [
      { orderIndex: 1, inputData: '20\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '100\n', expectedOutput: '8', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '10000\n', expectedOutput: '205', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT07',
    themisCode: 'SNT07',
    title: 'Bài 07: Phân tích Goldbach (Tách số chẵn thành tổng 2 số nguyên tố)',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Theo giả thuyết Goldbach, mọi số nguyên chẵn N ≥ 4 đều viết được dưới dạng tổng hai số nguyên tố p + q (p ≤ q). Cho số chẵn N (4 ≤ N ≤ 2 × 10⁶), hãy tìm số cách tách (p ≤ q) và cặp (p, q) có p NHỎ NHẤT.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên chẵn N (hoặc tệp SNT07.INP).',
    outputFormat: 'Dòng 1: số cách tách thành tổng p + q (p ≤ q).\nDòng 2: hai số p và q sao cho p nhỏ nhất.',
    constraintsText: '4 ≤ N ≤ 2 × 10⁶; N là số chẵn.',
    sampleInput: '20',
    sampleOutput: '2\n3 17',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    is_p = bytearray(b"\\x01") * (n + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, int(n ** 0.5) + 1):
        if is_p[i]:
            is_p[i * i : n + 1 : i] = bytearray(len(range(i * i, n + 1, i)))
    cnt = 0
    first_p = -1
    for p in range(2, n // 2 + 1):
        if is_p[p] and is_p[n - p]:
            cnt += 1
            if first_p == -1:
                first_p = p
    print(cnt)
    print(first_p, n - first_p)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<bool> isP(n + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++) {
        if (isP[i]) {
            for (int j = i * i; j <= n; j += i) isP[j] = false;
        }
    }
    int cnt = 0, firstP = -1;
    for (int p = 2; p <= n / 2; p++) {
        if (isP[p] && isP[n - p]) {
            cnt++;
            if (firstP == -1) firstP = p;
        }
    }
    cout << cnt << '\\n';
    cout << firstP << ' ' << n - firstP << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sàng Eratosthenes đến N.
- Duyệt p từ 2 đến N / 2: nếu cả p và (N - p) đều là số nguyên tố thì tăng biến đếm; cặp đầu tiên gặp chính là cặp có p nhỏ nhất.

2. Các bước thực hiện
- Bước 1: Sàng nguyên tố đến N.
- Bước 2: Duyệt p = 2..N/2 kiểm tra isP[p] && isP[N - p].

3. Minh họa trên ví dụ
- N = 20 có 2 cách: 3 + 17 và 7 + 13; cặp có p nhỏ nhất là 3 17.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log log N), Bộ nhớ: O(N).
- Lưu ý: Duyệt đến p <= N / 2 (có dấu =) để không bỏ sót trường hợp N = 4 (2 + 2) hoặc N = 10 (5 + 5).`,
    tests: [
      { orderIndex: 1, inputData: '20\n', expectedOutput: '2\n3 17', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n', expectedOutput: '1\n2 2', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '10\n', expectedOutput: '2\n3 7', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '100\n', expectedOutput: '6\n3 97', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000\n', expectedOutput: '28\n3 997', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT08',
    themisCode: 'SNT08',
    title: 'Bài 08: Đếm số ước nguyên tố phân biệt cho Q số (Sàng SPF)',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho Q số nguyên dương x₁, x₂, ..., x_Q (1 ≤ xᵢ ≤ 10⁶). Với mỗi số xᵢ, hãy đếm số lượng ước nguyên tố PHÂN BIỆT của nó (ví dụ 12 = 2² × 3 có 2 ước nguyên tố phân biệt là 2 và 3; số 1 có 0 ước nguyên tố).',
    inputFormat: 'Dòng 1: số nguyên dương Q.\nDòng 2: Q số nguyên dương x₁, ..., x_Q (hoặc tệp SNT08.INP).',
    outputFormat: 'Một dòng chứa Q số nguyên là số ước nguyên tố phân biệt tương ứng.',
    constraintsText: '1 ≤ Q ≤ 2 × 10⁵; 1 ≤ xᵢ ≤ 10⁶.',
    sampleInput: '5\n1 12 30 17 100',
    sampleOutput: '0 2 3 1 2',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    q = data[0]
    xs = data[1 : 1 + q]
    max_x = max(xs) if xs else 1
    cnt = [0] * (max_x + 1)
    for i in range(2, max_x + 1):
        if cnt[i] == 0:
            for j in range(i, max_x + 1, i):
                cnt[j] += 1
    print(" ".join(str(cnt[x]) for x in xs))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    if (!(cin >> q)) return 0;
    vector<int> xs(q);
    int maxX = 1;
    for (int i = 0; i < q; i++) {
        cin >> xs[i];
        maxX = max(maxX, xs[i]);
    }
    vector<int> cnt(maxX + 1, 0);
    for (int i = 2; i <= maxX; i++) {
        if (cnt[i] == 0) {
            for (int j = i; j <= maxX; j += i) cnt[j]++;
        }
    }
    for (int i = 0; i < q; i++) {
        if (i > 0) cout << ' ';
        cout << cnt[xs[i]];
    }
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Biến thể cực gọn của Sàng Eratosthenes: khởi tạo cnt[1..maxX] = 0.
- Khi duyệt i từ 2 đến maxX, nếu cnt[i] == 0 thì i chắc chắn là số nguyên tố → cộng thêm 1 cho mọi bội j = i, 2i, 3i, ... của i!
- Sau sàng, cnt[x] chính là số ước nguyên tố phân biệt của x, trả lời mỗi truy vấn trong O(1).

2. Các bước thực hiện
- Bước 1: Tìm giá trị lớn nhất maxX trong Q số.
- Bước 2: Chạy sàng đếm ước nguyên tố phân biệt đến maxX rồi in cnt[x] cho từng số.

3. Minh họa trên ví dụ
- 1 → 0; 12 (2,3) → 2; 30 (2,3,5) → 3; 17 (17) → 1; 100 (2,5) → 2.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(maxX log log maxX + Q), Bộ nhớ: O(maxX).
- Lưu ý: Khác với sàng thường, ở đây phải duyệt i từ 2 đến maxX (không dừng ở √maxX) và cộng bội bắt đầu từ j = i.`,
    tests: [
      { orderIndex: 1, inputData: '5\n1 12 30 17 100\n', expectedOutput: '0 2 3 1 2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n2 4 8 16\n', expectedOutput: '1 1 1 1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n210 2310 30030\n', expectedOutput: '4 5 6', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3\n999983 1000000 510510\n', expectedOutput: '1 2 7', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '2\n6 36\n', expectedOutput: '2 2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT09',
    themisCode: 'SNT09',
    title: 'Bài 09: Đếm số T-Prime (số có đúng 3 ước nguyên dương)',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một số nguyên dương được gọi là T-Prime nếu nó có ĐÚNG 3 ước nguyên dương phân biệt (ví dụ: 4 có 3 ước là 1, 2, 4; 9 có 3 ước là 1, 3, 9).\n\nCho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ (aᵢ ≤ 10¹²). Hãy đếm xem trong mảng có bao nhiêu số T-Prime.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp SNT09.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng số T-Prime trong mảng.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10¹².',
    sampleInput: '5\n4 5 6 9 25',
    sampleOutput: '3',
    solutionPython: `import math
import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : 1 + n]
    max_r = math.isqrt(max(a)) if a else 1
    is_p = bytearray(b"\\x01") * (max_r + 1)
    is_p[0] = 0
    if max_r >= 1:
        is_p[1] = 0
    for i in range(2, int(max_r ** 0.5) + 1):
        if is_p[i]:
            is_p[i * i : max_r + 1 : i] = bytearray(len(range(i * i, max_r + 1, i)))
    ans = 0
    for x in a:
        r = math.isqrt(x)
        if r * r == x and is_p[r]:
            ans += 1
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
    long long maxA = 1;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        maxA = max(maxA, a[i]);
    }
    int maxR = (int)sqrt((long double)maxA) + 1;
    vector<bool> isP(maxR + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= maxR; i++) {
        if (isP[i]) {
            for (int j = i * i; j <= maxR; j += i) isP[j] = false;
        }
    }
    int ans = 0;
    for (long long x : a) {
        long long r = (long long)llround(sqrt((long double)x));
        while (r * r > x) r--;
        while ((r + 1) * (r + 1) <= x) r++;
        if (r * r == x && r <= maxR && isP[r]) ans++;
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nhận xét toán học quan trọng: Một số nguyên dương có đúng 3 ước nguyên dương khi và chỉ khi nó là BÌNH PHƯƠNG CỦA MỘT SỐ NGUYÊN TỐ (p², có 3 ước là 1, p, p²).
- Vì aᵢ ≤ 10¹² nên p = √aᵢ ≤ 10⁶ → chỉ cần sàng Eratosthenes một lần đến 10⁶!

2. Các bước thực hiện
- Bước 1: Tìm maxR = ⌊√max(a)⌋ và sàng Eratosthenes đến maxR.
- Bước 2: Với mỗi x, tính căn nguyên chính xác r = ⌊√x⌋; kiểm tra r * r == x và isP[r] == true.

3. Minh họa trên ví dụ
- Trong [4, 5, 6, 9, 25] có 4 = 2², 9 = 3², 25 = 5² là T-Prime → 3 số.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(M log log M + N) với M = √max(a) ≤ 10⁶.
- Lưu ý: Số 1 = 1² chỉ có 1 ước (không phải T-Prime) và 16 = 4² có 5 ước (vì 4 không nguyên tố).`,
    tests: [
      { orderIndex: 1, inputData: '5\n4 5 6 9 25\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n1 16 36 100\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n49 121 169\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2\n999966000289 1000000000000\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n2 3 4 9 49\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SNT10',
    themisCode: 'SNT10',
    title: 'Bài 10: Đếm số nguyên tố trên đoạn [L, R] lớn (Sàng phân đoạn)',
    topicId: 'chuyen-de-so-nguyen-to',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên dương L và R (1 ≤ L ≤ R ≤ 10¹² và R - L ≤ 10⁶). Hãy sử dụng kỹ thuật Sàng trên đoạn (Segmented Sieve) để đếm số lượng số nguyên tố nằm trong đoạn [L, R].',
    inputFormat: 'Một dòng chứa hai số nguyên dương L và R (hoặc tệp SNT10.INP).',
    outputFormat: 'Một số nguyên là số lượng số nguyên tố trong đoạn [L, R].',
    constraintsText: '1 ≤ L ≤ R ≤ 10¹²; 0 ≤ R - L ≤ 10⁶.',
    sampleInput: '10 30',
    sampleOutput: '6',
    solutionPython: `import math
import sys

data = list(map(int, sys.stdin.read().split()))
if len(data) >= 2:
    l, r = data[0], data[1]
    limit = math.isqrt(r)
    small = bytearray(b"\\x01") * (limit + 1)
    small[0] = 0
    if limit >= 1:
        small[1] = 0
    for i in range(2, math.isqrt(limit) + 1):
        if small[i]:
            small[i * i : limit + 1 : i] = bytearray(len(range(i * i, limit + 1, i)))

    size = r - l + 1
    seg = bytearray(b"\\x01") * size
    if l == 1:
        seg[0] = 0
    for p in range(2, limit + 1):
        if small[p]:
            start = max(p * p, ((l + p - 1) // p) * p)
            if start <= r:
                first_idx = start - l
                seg[first_idx : size : p] = bytearray(len(range(first_idx, size, p)))
    print(sum(seg))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long l, r;
    if (!(cin >> l >> r)) return 0;
    long long limit = (long long)sqrt((long double)r);
    while ((limit + 1) * (limit + 1) <= r) limit++;

    vector<bool> small(limit + 1, true);
    small[0] = false;
    if (limit >= 1) small[1] = false;
    for (long long i = 2; i * i <= limit; i++) {
        if (small[i]) {
            for (long long j = i * i; j <= limit; j += i) small[j] = false;
        }
    }

    int size = (int)(r - l + 1);
    vector<bool> seg(size, true);
    if (l == 1) seg[0] = false;
    for (long long p = 2; p <= limit; p++) {
        if (small[p]) {
            long long start = max(p * p, ((l + p - 1) / p) * p);
            for (long long j = start; j <= r; j += p) {
                seg[(int)(j - l)] = false;
            }
        }
    }
    int ans = 0;
    for (bool ok : seg) if (ok) ans++;
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vì R ≤ 10¹² nên không thể mở mảng sàng kích thước R. Tuy nhiên mọi hợp số ≤ R đều có ước nguyên tố ≤ √R ≤ 10⁶!
- Bước 1: Sàng các số nguyên tố nhỏ p ≤ √R.
- Bước 2: Dùng mảng seg[0 .. R - L] đại diện cho các số từ L đến R. Với mỗi nguyên tố p ≤ √R, gạch các bội của p nằm trong [L, R] bắt đầu từ max(p², ⌈L / p⌉ × p).

2. Các bước thực hiện
- Bước 1: Sàng nhỏ đến limit = ⌊√R⌋.
- Bước 2: Tạo mảng seg độ dài R - L + 1; nếu L == 1 gán seg[0] = false.
- Bước 3: Gạch bội từng số nguyên tố p bằng chỉ số (j - L) rồi đếm số ô còn true.

3. Minh họa trên ví dụ
- [10, 30] có 6 số nguyên tố: 11, 13, 17, 19, 23, 29.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(√R log log √R + (R - L + 1) log log R), Bộ nhớ: O(√R + (R - L)).
- Lưu ý: Quên xử lý L == 1 (đánh dấu số 1 không nguyên tố) hoặc quên max(p * p, ...) khi p nằm trong [L, R] sẽ làm gạch nhầm chính số nguyên tố p!`,
    tests: [
      { orderIndex: 1, inputData: '10 30\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1 10\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 1\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '999999999900 1000000000000\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '100000 101000\n', expectedOutput: '81', isSample: false, weight: 1 },
    ],
  },
];
