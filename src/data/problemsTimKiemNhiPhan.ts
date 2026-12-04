import type { SeedProblem } from './seedCatalog';

export const TIM_KIEM_NHI_PHAN_PROBLEMS: SeedProblem[] = [
  {
    id: 'TKNP01',
    themisCode: 'TKNP01',
    title: 'Bài 01: Kiểm tra tồn tại X trong mảng (Q truy vấn)',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và Q truy vấn. Mỗi truy vấn cho một số nguyên X, hãy kiểm tra xem X có xuất hiện trong mảng hay không bằng Tìm kiếm nhị phân.',
    inputFormat:
      'Dòng 1: N và Q.\nDòng 2: N số nguyên a₁, ..., aₙ.\nDòng 3: Q số nguyên cần tìm (hoặc tệp TKNP01.INP).',
    outputFormat: 'Gồm Q dòng, mỗi dòng ghi YES nếu X có trong mảng, ngược lại ghi NO.',
    constraintsText: '1 ≤ N, Q ≤ 2 × 10⁵; |aᵢ|, |X| ≤ 10⁹.',
    sampleInput: '5 3\n9 2 7 4 1\n4 6 9',
    sampleOutput: 'YES\nNO\nYES',
    solutionPython: `import sys
from bisect import bisect_left

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    out = []
    for x in data[2 + n : 2 + n + q]:
        pos = bisect_left(a, x)
        out.append("YES" if pos < n and a[pos] == x else "NO")
    print("\\n".join(out))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    while (q--) {
        long long x;
        cin >> x;
        cout << (binary_search(a.begin(), a.end(), x) ? "YES" : "NO") << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sắp xếp mảng tăng dần O(N log N), sau đó mỗi truy vấn dùng tìm kiếm nhị phân O(log N) để kiểm tra sự tồn tại của X.

2. Các bước thực hiện
- Bước 1: Đọc mảng và sắp xếp tăng dần.
- Bước 2: Với mỗi X, gọi bisect_left (Python) hoặc binary_search (C++) để trả lời YES/NO.

3. Minh họa trên ví dụ
- Sau sort: [1, 2, 4, 7, 9] → 4 (YES), 6 (NO), 9 (YES).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O((N + Q) log N), Bộ nhớ: O(N).
- Lưu ý: Khi dùng bisect_left trong Python, phải kiểm tra pos < n trước khi so sánh a[pos] == x.`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n9 2 7 4 1\n4 6 9\n', expectedOutput: 'YES\nNO\nYES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3 3\n-5 0 5\n-5 5 1\n', expectedOutput: 'YES\nYES\nNO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 2\n42\n42 41\n', expectedOutput: 'YES\nNO', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 2\n3 3 3 3\n3 2\n', expectedOutput: 'YES\nNO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 4\n10 20 30 40 50\n5 10 50 55\n', expectedOutput: 'NO\nYES\nYES\nNO', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP02',
    themisCode: 'TKNP02',
    title: 'Bài 02: Tìm vị trí đầu tiên và cuối cùng của X',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên đã sắp xếp KHÔNG GIẢM (đánh số từ 1 đến N) và một số nguyên X. Hãy tìm vị trí xuất hiện ĐẦU TIÊN và CUỐI CÙNG của X trong mảng. Nếu X không có trong mảng, in "-1 -1".',
    inputFormat: 'Dòng 1: N và X.\nDòng 2: N số nguyên không giảm a₁, ..., aₙ (hoặc tệp TKNP02.INP).',
    outputFormat: 'Hai số nguyên: vị trí đầu tiên và cuối cùng của X (1-indexed), hoặc "-1 -1".',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ|, |X| ≤ 10⁹.',
    sampleInput: '7 4\n1 2 4 4 4 7 9',
    sampleOutput: '3 5',
    solutionPython: `import sys
from bisect import bisect_left, bisect_right

data = list(map(int, sys.stdin.read().split()))
if data:
    n, x = data[0], data[1]
    a = data[2 : 2 + n]
    l = bisect_left(a, x)
    r = bisect_right(a, x) - 1
    if l < n and a[l] == x:
        print(l + 1, r + 1)
    else:
        print(-1, -1)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    if (!(cin >> n >> x)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = lower_bound(a.begin(), a.end(), x) - a.begin();
    int r = upper_bound(a.begin(), a.end(), x) - a.begin() - 1;
    if (l < n && a[l] == x) cout << l + 1 << ' ' << r + 1 << '\\n';
    else cout << -1 << ' ' << -1 << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vị trí đầu tiên ≥ X chính là lower_bound / bisect_left.
- Vị trí đầu tiên > X là upper_bound / bisect_right → lùi 1 bước được vị trí cuối cùng của X.

2. Các bước thực hiện
- Bước 1: Tính l = lower_bound(X), r = upper_bound(X) - 1.
- Bước 2: Nếu l < N và a[l] == X thì in (l + 1) và (r + 1), ngược lại in -1 -1.

3. Minh họa trên ví dụ
- a = [1, 2, 4, 4, 4, 7, 9], X = 4: l = 2, r = 4 → theo chỉ số 1-indexed là 3 và 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(log N) cho bước tìm kiếm, Bộ nhớ: O(N).
- Lưu ý: Đề yêu cầu đánh số từ 1 nên cần cộng 1 cho cả l và r.`,
    tests: [
      { orderIndex: 1, inputData: '7 4\n1 2 4 4 4 7 9\n', expectedOutput: '3 5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 6\n1 2 3 7 8\n', expectedOutput: '-1 -1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 2\n2 2 2 2 2\n', expectedOutput: '1 5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 9\n1 3 5 9\n', expectedOutput: '4 4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 0\n1 2 3\n', expectedOutput: '-1 -1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP03',
    themisCode: 'TKNP03',
    title: 'Bài 03: Đếm số phần tử có giá trị trong đoạn [L, R]',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và Q truy vấn. Mỗi truy vấn gồm hai số L, R (L ≤ R). Hãy đếm xem trong mảng có bao nhiêu phần tử aᵢ thỏa mãn L ≤ aᵢ ≤ R.',
    inputFormat:
      'Dòng 1: N và Q.\nDòng 2: N số nguyên a₁, ..., aₙ.\nQ dòng tiếp theo: mỗi dòng hai số L, R (hoặc tệp TKNP03.INP).',
    outputFormat: 'Gồm Q dòng, mỗi dòng là số phần tử nằm trong đoạn giá trị [L, R].',
    constraintsText: '1 ≤ N, Q ≤ 2 × 10⁵; |aᵢ|, |L|, |R| ≤ 10⁹.',
    sampleInput: '6 3\n10 1 10 3 4 7\n1 4\n3 10\n5 6',
    sampleOutput: '3\n5\n0',
    solutionPython: `import sys
from bisect import bisect_left, bisect_right

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    idx = 2 + n
    out = []
    for _ in range(q):
        l, r = data[idx], data[idx + 1]
        idx += 2
        out.append(str(bisect_right(a, r) - bisect_left(a, l)))
    print("\\n".join(out))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    while (q--) {
        long long l, r;
        cin >> l >> r;
        cout << upper_bound(a.begin(), a.end(), r) - lower_bound(a.begin(), a.end(), l) << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sau khi sắp xếp mảng tăng dần, mọi phần tử thỏa L ≤ a[i] ≤ R nằm liên tiếp nhau từ vị trí lower_bound(L) đến ngay trước vị trí upper_bound(R).
- Số lượng phần tử bằng đúng upper_bound(R) - lower_bound(L).

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng a tăng dần.
- Bước 2: Với mỗi truy vấn (L, R), in upper_bound(R) - lower_bound(L).

3. Minh họa trên ví dụ
- Sau sort: [1, 3, 4, 7, 10, 10]. Với [3, 10]: lower_bound(3) = 1, upper_bound(10) = 6 → 6 - 1 = 5 phần tử.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O((N + Q) log N), Bộ nhớ: O(N).`,
    tests: [
      { orderIndex: 1, inputData: '6 3\n10 1 10 3 4 7\n1 4\n3 10\n5 6\n', expectedOutput: '3\n5\n0', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 2\n-5 -2 0 2 5\n-3 3\n-5 5\n', expectedOutput: '3\n5', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 2\n5 5 5 5\n5 5\n6 10\n', expectedOutput: '4\n0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 2\n1 100 1000\n1 1000\n2 99\n', expectedOutput: '3\n0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 2\n7\n7 7\n8 9\n', expectedOutput: '1\n0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP04',
    themisCode: 'TKNP04',
    title: 'Bài 04: Tính căn bậc hai nguyên chính xác của N ≤ 10¹⁸',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm N (có thể lên tới 10¹⁸). Hãy tìm số nguyên không âm X LỚN NHẤT sao cho X² ≤ N bằng Tìm kiếm nhị phân (không bị sai số dấu phẩy động của hàm sqrt()).',
    inputFormat: 'Một dòng duy nhất chứa số nguyên N (hoặc tệp TKNP04.INP).',
    outputFormat: 'Một số nguyên là ⌊√N⌋.',
    constraintsText: '0 ≤ N ≤ 10¹⁸.',
    sampleInput: '26',
    sampleOutput: '5',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    lo, hi = 0, 10**9
    ans = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n:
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
    long long n;
    if (!(cin >> n)) return 0;
    long long lo = 0, hi = 1000000000LL, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) {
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
    solutionExplanation: `1. Ý tưởng thuật toán
- Hàm sqrt() trên kiểu double chỉ chính xác ~15–16 chữ số nên với N ≈ 10¹⁸ (18 chữ số) có thể làm tròn sai 1 đơn vị.
- Dùng tìm kiếm nhị phân trên [0, 10⁹] kiểm tra chính xác điều kiện nguyên mid * mid <= N.

2. Các bước thực hiện
- Bước 1: Đặt lo = 0, hi = 10⁹ (vì (10⁹)² = 10¹⁸ nên mid * mid không bao giờ tràn long long!).
- Bước 2: Nếu mid * mid ≤ N thì lưu ans = mid và tăng lo = mid + 1; ngược lại giảm hi = mid - 1.

3. Minh họa trên ví dụ
- N = 26: 5² = 25 ≤ 26 và 6² = 36 > 26 → kết quả 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(log(10⁹)) ≈ 30 bước, Bộ nhớ: O(1).
- Lưu ý: Chọn hi = 10⁹ thay vì hi = N giúp phép nhân mid * mid luôn ≤ 10¹⁸, an toàn tuyệt đối với long long.`,
    tests: [
      { orderIndex: 1, inputData: '26\n', expectedOutput: '5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '999999999999999999\n', expectedOutput: '999999999', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000000000000\n', expectedOutput: '1000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP05',
    themisCode: 'TKNP05',
    title: 'Bài 05: Tìm giá trị nhỏ nhất lớn hơn hoặc bằng X',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và Q truy vấn. Với mỗi truy vấn X, hãy tìm giá trị NHỎ NHẤT trong mảng mà lớn hơn hoặc bằng X. Nếu không có phần tử nào ≥ X, in "NONE".',
    inputFormat:
      'Dòng 1: N và Q.\nDòng 2: N số nguyên a₁, ..., aₙ.\nDòng 3: Q số nguyên X (hoặc tệp TKNP05.INP).',
    outputFormat: 'Gồm Q dòng, mỗi dòng là giá trị nhỏ nhất ≥ X hoặc "NONE".',
    constraintsText: '1 ≤ N, Q ≤ 2 × 10⁵; |aᵢ|, |X| ≤ 10⁹.',
    sampleInput: '5 4\n8 2 5 12 5\n5 6 1 15',
    sampleOutput: '5\n8\n2\nNONE',
    solutionPython: `import sys
from bisect import bisect_left

data = list(map(int, sys.stdin.read().split()))
if data:
    n, q = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    out = []
    for x in data[2 + n : 2 + n + q]:
        pos = bisect_left(a, x)
        out.append(str(a[pos]) if pos < n else "NONE")
    print("\\n".join(out))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    if (!(cin >> n >> q)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    while (q--) {
        long long x;
        cin >> x;
        auto it = lower_bound(a.begin(), a.end(), x);
        if (it == a.end()) cout << "NONE\\n";
        else cout << *it << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sau khi sắp xếp tăng dần, giá trị nhỏ nhất ≥ X chính là phần tử tại vị trí lower_bound(X).

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng a tăng dần.
- Bước 2: Với mỗi X, gọi lower_bound / bisect_left; nếu vượt cuối mảng thì in NONE, ngược lại in giá trị tìm được.

3. Minh họa trên ví dụ
- Sau sort: [2, 5, 5, 8, 12] → 5→5, 6→8, 1→2, 15→NONE.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O((N + Q) log N), Bộ nhớ: O(N).`,
    tests: [
      { orderIndex: 1, inputData: '5 4\n8 2 5 12 5\n5 6 1 15\n', expectedOutput: '5\n8\n2\nNONE', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3 3\n-10 0 10\n-11 -10 11\n', expectedOutput: '-10\n-10\nNONE', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 2\n7\n7 8\n', expectedOutput: '7\nNONE', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 2\n4 4 4 4\n4 5\n', expectedOutput: '4\nNONE', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 3\n100 50 20 80\n21 80 101\n', expectedOutput: '50\n80\nNONE', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP06',
    themisCode: 'TKNP06',
    title: 'Bài 06: Cắt dây lấy ít nhất K đoạn dài bằng nhau',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Có N sợi dây với độ dài nguyên dương a₁, a₂, ..., aₙ. Cần cắt các sợi dây này để thu được ÍT NHẤT K đoạn dây có độ dài nguyên bằng nhau L (không được nối các sợi dây với nhau).\n\nHãy tìm độ dài nguyên L LỚN NHẤT có thể (nếu không thể cắt được K đoạn có độ dài ≥ 1, in 0).',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp TKNP06.INP).',
    outputFormat: 'Một số nguyên là độ dài L lớn nhất tìm được.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ K ≤ 10⁹; 1 ≤ aᵢ ≤ 10⁹.',
    sampleInput: '4 11\n802 743 457 539',
    sampleOutput: '200',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    lo, hi = 1, max(a)
    ans = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        pieces = 0
        for x in a:
            pieces += x // mid
            if pieces >= k:
                break
        if pieces >= k:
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
    long long k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    long long hi = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        hi = max(hi, a[i]);
    }
    long long lo = 1, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long pieces = 0;
        for (long long x : a) {
            pieces += x / mid;
            if (pieces >= k) break;
        }
        if (pieces >= k) {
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
    solutionExplanation: `1. Ý tưởng thuật toán
- Tìm kiếm nhị phân trên đáp án L ∈ [1, max(a)]: nếu cắt độ dài L được ≥ K đoạn thì mọi độ dài nhỏ hơn L đều thỏa mãn.
- Số đoạn cắt được từ sợi dây dài a[i] với độ dài L là ⌊a[i] / L⌋.

2. Các bước thực hiện
- Bước 1: Đặt lo = 1, hi = max(a), ans = 0.
- Bước 2: Tính mid = (lo + hi) / 2 và tổng số đoạn pieces = Σ(a[i] / mid). Nếu pieces ≥ K thì ans = mid, lo = mid + 1; ngược lại hi = mid - 1.

3. Minh họa trên ví dụ
- Với L = 200: 802//200 + 743//200 + 457//200 + 539//200 = 4 + 3 + 2 + 2 = 11 ≥ 11 → tối ưu là 200.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log(max A)), Bộ nhớ: O(N).
- Lưu ý: Khởi tạo lo = 1 (tránh chia cho 0 khi mid = 0!) và ans = 0 cho trường hợp không đủ cắt K đoạn dài 1.`,
    tests: [
      { orderIndex: 1, inputData: '4 11\n802 743 457 539\n', expectedOutput: '200', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3 100\n10 20 30\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 3\n10 10 10\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2 5\n100 1\n', expectedOutput: '20', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 4\n7 7 7\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP07',
    themisCode: 'TKNP07',
    title: 'Bài 07: Thời gian ít nhất để N máy sản xuất K sản phẩm',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một nhà máy có N máy hoạt động song song. Máy thứ i cần tᵢ giây để làm xong 1 sản phẩm. Cần sản xuất tổng cộng ít nhất K sản phẩm.\n\nHãy tìm thời gian T (giây) NHỎ NHẤT để hoàn thành ít nhất K sản phẩm.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên dương t₁, ..., tₙ (hoặc tệp TKNP07.INP).',
    outputFormat: 'Một số nguyên là thời gian nhỏ nhất cần thiết.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ K, tᵢ ≤ 10⁹.',
    sampleInput: '3 7\n3 2 5',
    sampleOutput: '8',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    t = data[2 : 2 + n]
    lo = 1
    hi = min(t) * k
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        total = 0
        for x in t:
            total += mid // x
            if total >= k:
                break
        if total >= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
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
    vector<long long> t(n);
    long long minT = LLONG_MAX;
    for (int i = 0; i < n; i++) {
        cin >> t[i];
        minT = min(minT, t[i]);
    }
    long long lo = 1, hi = minT * k, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long total = 0;
        for (long long x : t) {
            total += mid / x;
            if (total >= k) break;
        }
        if (total >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Trong T giây, máy thứ i sản xuất được ⌊T / t[i]⌋ sản phẩm → tổng sản lượng tăng đơn điệu theo T.
- Tìm kiếm nhị phân giá trị T nhỏ nhất trong đoạn [1, min(t) × K] sao cho Σ(T / t[i]) ≥ K.

2. Các bước thực hiện
- Bước 1: Chọn hi = min(t) * K (chỉ riêng máy nhanh nhất chạy cũng đủ xong trong thời gian này, và ≤ 10¹⁸ không tràn long long).
- Bước 2: Trong vòng lặp kiểm tra check(mid), dừng ngay khi total >= K để tránh tràn số.

3. Minh họa trên ví dụ
- t = [3, 2, 5], K = 7: tại T = 8 → 8//3 + 8//2 + 8//5 = 2 + 4 + 1 = 7 ≥ 7 (nhỏ nhất).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log(min(t) × K)), Bộ nhớ: O(N).
- Lưu ý: Chọn hi = min(t) * K thay vì max(t) * K vừa chặt hơn vừa tránh tràn số!`,
    tests: [
      { orderIndex: 1, inputData: '3 7\n3 2 5\n', expectedOutput: '8', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2 5\n2 3\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1 1000000000\n1000000000\n', expectedOutput: '1000000000000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 10\n1 1 1 1\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 1\n10 5 8\n', expectedOutput: '5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP08',
    themisCode: 'TKNP08',
    title: 'Bài 08: Xếp K con bò vào N chuồng xa nhau nhất',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Trên một đường thẳng có N chuồng bò tại các tọa độ x₁, x₂, ..., xₙ. Cần xếp K con bò vào K chuồng khác nhau (2 ≤ K ≤ N) sao cho khoảng cách NHỎ NHẤT giữa hai con bò bất kỳ là LỚN NHẤT có thể.\n\nHãy tìm khoảng cách lớn nhất đó.',
    inputFormat: 'Dòng 1: hai số nguyên N và K.\nDòng 2: N tọa độ nguyên x₁, ..., xₙ (hoặc tệp TKNP08.INP).',
    outputFormat: 'Một số nguyên là khoảng cách nhỏ nhất lớn nhất có thể.',
    constraintsText: '2 ≤ K ≤ N ≤ 2 × 10⁵; 0 ≤ xᵢ ≤ 10⁹.',
    sampleInput: '5 3\n1 2 8 4 9',
    sampleOutput: '3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    x = sorted(data[2 : 2 + n])
    lo, hi = 0, x[-1] - x[0]
    ans = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        cnt = 1
        last = x[0]
        for pos in x[1:]:
            if pos - last >= mid:
                cnt += 1
                last = pos
                if cnt >= k:
                    break
        if cnt >= k:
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
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> x(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    sort(x.begin(), x.end());
    long long lo = 0, hi = x.back() - x.front(), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int cnt = 1;
        long long last = x[0];
        for (int i = 1; i < n; i++) {
            if (x[i] - last >= mid) {
                cnt++;
                last = x[i];
                if (cnt >= k) break;
            }
        }
        if (cnt >= k) {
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
    solutionExplanation: `1. Ý tưởng thuật toán
- Đây là bài toán "Aggressive Cows" kinh điển kết hợp Tìm kiếm nhị phân trên đáp án + Tham lam.
- Kiểm tra khoảng cách D: sắp xếp tọa độ tăng dần, luôn đặt con bò đầu tiên ở chuồng x[0], các con tiếp theo đặt vào chuồng gần nhất cách con trước ≥ D. Nếu xếp được ≥ K con thì D hợp lệ.

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng tọa độ x tăng dần.
- Bước 2: Tìm kiếm nhị phân D trên [0, x[N-1] - x[0]] để tìm D lớn nhất thỏa mãn check(D).

3. Minh họa trên ví dụ
- Sau sort: [1, 2, 4, 8, 9], K = 3 → xếp ở các chuồng 1, 4, 8 (hoặc 1, 4, 9) cho khoảng cách nhỏ nhất = 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N + N log(max X)), Bộ nhớ: O(N).
- Lưu ý: Có thể có hai chuồng trùng tọa độ nên cận dưới lo bắt đầu từ 0.`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n1 2 8 4 9\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 2\n1 5 10 20\n', expectedOutput: '19', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 4\n0 3 6 10\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 3\n5 5 10\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 4\n1 3 5 7 9 11\n', expectedOutput: '2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP09',
    themisCode: 'TKNP09',
    title: 'Bài 09: Chia mảng thành K đoạn có tổng lớn nhất nhỏ nhất',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên dương K (1 ≤ K ≤ N). Cần chia mảng thành tối đa K đoạn con liên tiếp sao cho TỔNG LỚN NHẤT trong các đoạn là NHỎ NHẤT có thể.\n\nHãy in ra giá trị tổng lớn nhất nhỏ nhất đó.',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp TKNP09.INP).',
    outputFormat: 'Một số nguyên duy nhất là đáp án tối ưu.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10⁹.',
    sampleInput: '5 3\n2 4 7 3 5',
    sampleOutput: '8',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    lo, hi = max(a), sum(a)
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        parts = 1
        cur = 0
        for x in a:
            if cur + x > mid:
                parts += 1
                cur = x
            else:
                cur += x
        if parts <= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        lo = max(lo, a[i]);
        hi += a[i];
    }
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int parts = 1;
        long long cur = 0;
        for (long long x : a) {
            if (cur + x > mid) {
                parts++;
                cur = x;
            } else {
                cur += x;
            }
        }
        if (parts <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Bài toán "Min của Max" là dấu hiệu kinh điển của Tìm kiếm nhị phân trên đáp án!
- Với giới hạn tổng mỗi đoạn là M (M ≥ max(a)), dùng tham lam gom càng nhiều phần tử liên tiếp vào đoạn hiện tại càng tốt; khi cộng thêm a[i] vượt M thì cắt sang đoạn mới. Nếu số đoạn ≤ K thì M đạt yêu cầu.

2. Các bước thực hiện
- Bước 1: Đặt lo = max(a), hi = sum(a).
- Bước 2: Tìm kiếm nhị phân giá trị M nhỏ nhất sao cho số đoạn cắt được ≤ K.

3. Minh họa trên ví dụ
- a = [2, 4, 7, 3, 5], K = 3 → chia thành [2, 4] (6), [7] (7), [3, 5] (8) → tổng lớn nhất = 8.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log(sum A)), Bộ nhớ: O(N).
- Lưu ý: Cận dưới lo PHẢI bằng max(a) để mọi phần tử đơn lẻ đều không vượt mid.`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n2 4 7 3 5\n', expectedOutput: '8', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 1\n1 2 3 4 5\n', expectedOutput: '15', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5\n1 2 3 4 5\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 2\n7 2 5 10 8\n', expectedOutput: '18', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 3\n1 4 4 2 3 5\n', expectedOutput: '8', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'TKNP10',
    themisCode: 'TKNP10',
    title: 'Bài 10: Số nguyên dương thứ K chia hết cho A hoặc B',
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho ba số nguyên dương A, B và K. Xét dãy tăng dần tất cả các số nguyên dương chia hết cho A HOẶC chia hết cho B. Hãy tìm phần tử thứ K của dãy này.',
    inputFormat: 'Một dòng chứa ba số nguyên dương A, B, K (hoặc tệp TKNP10.INP).',
    outputFormat: 'Một số nguyên là số thứ K chia hết cho A hoặc B.',
    constraintsText: '1 ≤ A, B ≤ 10⁹; 1 ≤ K ≤ 10⁹ (đảm bảo đáp án ≤ 10¹⁸).',
    sampleInput: '2 3 5',
    sampleOutput: '8',
    solutionPython: `import math
import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    a, b, k = data[0], data[1], data[2]
    lcm_ab = a // math.gcd(a, b) * b
    lo, hi = 1, min(a, b) * k
    ans = hi
    while lo <= hi:
        mid = (lo + hi) // 2
        cnt = mid // a + mid // b - mid // lcm_ab
        if cnt >= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, k;
    if (!(cin >> a >> b >> k)) return 0;
    long long g = gcd(a, b);
    __int128 lcm128 = (__int128)(a / g) * b;
    long long lo = 1, hi = min(a, b) * k, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = mid / a + mid / b - (long long)(mid / lcm128);
        if (cnt >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Theo nguyên lý bù trừ, số lượng số nguyên dương ≤ X chia hết cho A hoặc B bằng:
  f(X) = ⌊X / A⌋ + ⌊X / B⌋ - ⌊X / BCNN(A, B)⌋.
- Vì f(X) tăng đơn điệu theo X nên ta tìm kiếm nhị phân số X nhỏ nhất thỏa f(X) ≥ K.

2. Các bước thực hiện
- Bước 1: Tính BCNN(A, B) = (A / UCLN(A, B)) × B.
- Bước 2: Tìm kiếm nhị phân trên [1, min(A, B) × K] tìm X nhỏ nhất có f(X) ≥ K.

3. Minh họa trên ví dụ
- A = 2, B = 3, K = 5: các số là 2, 3, 4, 6, 8 → số thứ 5 là 8. Kiểm tra f(8) = 4 + 2 - 1 = 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(log(min(A, B) × K)) ≈ 60 bước, Bộ nhớ: O(1).
- Lưu ý C++: BCNN(A, B) có thể tới 10¹⁸ (gần tràn long long) nên dùng __int128 hoặc kiểm tra lcm > mid thì trừ 0.`,
    tests: [
      { orderIndex: 1, inputData: '2 3 5\n', expectedOutput: '8', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 6 4\n', expectedOutput: '12', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5 10\n', expectedOutput: '50', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 5 100\n', expectedOutput: '215', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000 999999999 1000000000\n', expectedOutput: '500000000000000000', isSample: false, weight: 1 },
    ],
  },
];
