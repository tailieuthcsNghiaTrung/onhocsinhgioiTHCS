import type { SeedProblem } from './seedCatalog';

export const HAI_CON_TRO_PROBLEMS: SeedProblem[] = [
  {
    id: 'HCT01',
    themisCode: 'HCT01',
    title: 'Bài 01: Trộn hai dãy không giảm thành một dãy không giảm',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai dãy số nguyên đã được sắp xếp KHÔNG GIẢM: dãy A gồm N phần tử và dãy B gồm M phần tử. Hãy dùng kỹ thuật hai con trỏ trộn hai dãy này thành một dãy duy nhất không giảm gồm N + M phần tử trong O(N + M).',
    inputFormat:
      'Dòng 1: hai số nguyên dương N và M.\nDòng 2: N số nguyên không giảm của dãy A.\nDòng 3: M số nguyên không giảm của dãy B (hoặc tệp HCT01.INP).',
    outputFormat: 'Một dòng chứa N + M số nguyên đã trộn theo thứ tự không giảm.',
    constraintsText: '1 ≤ N, M ≤ 2 × 10⁵; |aᵢ|, |bⱼ| ≤ 10⁹.',
    sampleInput: '4 3\n1 3 5 8\n2 3 7',
    sampleOutput: '1 2 3 3 5 7 8',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, m = data[0], data[1]
    a = data[2 : 2 + n]
    b = data[2 + n : 2 + n + m]
    i = j = 0
    res = []
    while i < n and j < m:
        if a[i] <= b[j]:
            res.append(str(a[i]))
            i += 1
        else:
            res.append(str(b[j]))
            j += 1
    while i < n:
        res.append(str(a[i]))
        i += 1
    while j < m:
        res.append(str(b[j]))
        j += 1
    print(" ".join(res))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    int i = 0, j = 0;
    bool first = true;
    auto put = [&](long long x) {
        if (!first) cout << ' ';
        first = false;
        cout << x;
    };
    while (i < n && j < m) {
        if (a[i] <= b[j]) put(a[i++]);
        else put(b[j++]);
    }
    while (i < n) put(a[i++]);
    while (j < m) put(b[j++]);
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Đặt hai con trỏ i = 0 (trên A) và j = 0 (trên B).
- Mỗi bước so sánh a[i] và b[j], lấy phần tử nhỏ hơn đưa vào kết quả rồi dịch con trỏ tương ứng sang phải.

2. Các bước thực hiện
- Bước 1: Lặp khi i < N và j < M: chọn min(a[i], b[j]) và tăng i hoặc j.
- Bước 2: Đưa nốt các phần tử còn thừa của dãy A hoặc dãy B vào cuối kết quả.

3. Minh họa trên ví dụ
- A = [1, 3, 5, 8], B = [2, 3, 7] → trộn từng bước thu được [1, 2, 3, 3, 5, 7, 8].

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N + M) — nhanh hơn cách ghép lại rồi gọi sort O((N+M)log(N+M)).`,
    tests: [
      { orderIndex: 1, inputData: '4 3\n1 3 5 8\n2 3 7\n', expectedOutput: '1 2 3 3 5 7 8', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3 3\n1 2 3\n4 5 6\n', expectedOutput: '1 2 3 4 5 6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2 4\n-5 10\n-10 -5 0 20\n', expectedOutput: '-10 -5 -5 0 10 20', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1 1\n5\n5\n', expectedOutput: '5 5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 2\n10 20 30\n1 2\n', expectedOutput: '1 2 10 20 30', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT02',
    themisCode: 'HCT02',
    title: 'Bài 02: Kiểm tra tồn tại cặp số có tổng bằng K',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên K. Hãy kiểm tra xem có tồn tại hai chỉ số phân biệt i ≠ j sao cho aᵢ + aⱼ = K hay không.',
    inputFormat: 'Dòng 1: hai số nguyên N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp HCT02.INP).',
    outputFormat: 'Ghi YES nếu tồn tại cặp thỏa mãn, ngược lại ghi NO.',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; |aᵢ|, |K| ≤ 10⁹.',
    sampleInput: '5 9\n7 2 11 15 4',
    sampleOutput: 'YES',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    l, r = 0, n - 1
    ok = False
    while l < r:
        s = a[l] + a[r]
        if s == k:
            ok = True
            break
        elif s < k:
            l += 1
        else:
            r -= 1
    print("YES" if ok else "NO")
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
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    bool ok = false;
    while (l < r) {
        long long s = a[l] + a[r];
        if (s == k) { ok = true; break; }
        else if (s < k) l++;
        else r--;
    }
    cout << (ok ? "YES" : "NO") << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sắp xếp mảng tăng dần rồi đặt hai con trỏ đối đầu l = 0, r = N - 1.
- So sánh s = a[l] + a[r] với K: nếu nhỏ hơn tăng l, lớn hơn giảm r, bằng K thì trả lời YES ngay.

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng a tăng dần.
- Bước 2: Lặp while (l < r) điều chỉnh l hoặc r theo tổng a[l] + a[r].

3. Minh họa trên ví dụ
- Sau sắp xếp: [2, 4, 7, 11, 15], K = 9: 2+15=17>9 → 2+11=13>9 → 2+7=9 == 9 → YES.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N), Bộ nhớ: O(N).
- Lưu ý: Dùng điều kiện l < r (nghiêm ngặt) để đảm bảo hai chỉ số khác nhau.`,
    tests: [
      { orderIndex: 1, inputData: '5 9\n7 2 11 15 4\n', expectedOutput: 'YES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 10\n1 2 3 5\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 10\n5 1 2 5\n', expectedOutput: 'YES', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 -3\n-5 2 8 -1 0\n', expectedOutput: 'YES', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '2 2000000000\n1000000000 1000000000\n', expectedOutput: 'YES', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT03',
    themisCode: 'HCT03',
    title: 'Bài 03: Đếm số phần tử nhỏ hơn trong hai mảng tăng dần',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai mảng số nguyên đã sắp xếp không giảm: mảng A gồm N phần tử và mảng B gồm M phần tử. Với mỗi phần tử bⱼ của mảng B, hãy đếm xem trong mảng A có bao nhiêu phần tử NHỎ HƠN NGHIÊM NGẶT bⱼ.',
    inputFormat: 'Dòng 1: N và M.\nDòng 2: N số không giảm của A.\nDòng 3: M số không giảm của B (hoặc tệp HCT03.INP).',
    outputFormat: 'Một dòng chứa M số nguyên là kết quả tương ứng cho từng phần tử của B.',
    constraintsText: '1 ≤ N, M ≤ 2 × 10⁵; |aᵢ|, |bⱼ| ≤ 10⁹.',
    sampleInput: '5 4\n1 3 5 7 9\n0 3 6 10',
    sampleOutput: '0 1 3 5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, m = data[0], data[1]
    a = data[2 : 2 + n]
    b = data[2 + n : 2 + n + m]
    i = 0
    res = []
    for x in b:
        while i < n and a[i] < x:
            i += 1
        res.append(str(i))
    print(" ".join(res))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    int i = 0;
    for (int j = 0; j < m; j++) {
        while (i < n && a[i] < b[j]) i++;
        if (j > 0) cout << ' ';
        cout << i;
    }
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vì B cũng không giảm nên khi b[j] tăng lên, số lượng phần tử a[i] < b[j] chỉ tăng chứ không giảm.
- Do đó con trỏ i chỉ cần chạy một lượt từ 0 đến N mà không bao giờ phải đặt lại về 0.

2. Các bước thực hiện
- Bước 1: Khởi tạo i = 0.
- Bước 2: Duyệt từng phần tử x của B: tăng i khi i < N và a[i] < x, rồi ghi nhận i.

3. Minh họa trên ví dụ
- A = [1, 3, 5, 7, 9], B = [0, 3, 6, 10] → kết quả lần lượt: 0, 1 (chỉ có 1), 3 (1,3,5), 5 (tất cả).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N + M), Bộ nhớ: O(N + M).`,
    tests: [
      { orderIndex: 1, inputData: '5 4\n1 3 5 7 9\n0 3 6 10\n', expectedOutput: '0 1 3 5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 3\n2 2 2 2\n1 2 3\n', expectedOutput: '0 0 4', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 3\n-5 0 5\n-5 0 5\n', expectedOutput: '0 1 2', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1 2\n10\n5 15\n', expectedOutput: '0 1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 2\n1 4 4 9\n4 5\n', expectedOutput: '1 3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT04',
    themisCode: 'HCT04',
    title: 'Bài 04: Tìm giao phân biệt của hai dãy số',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai dãy số nguyên A (gồm N phần tử) và B (gồm M phần tử). Hãy liệt kê tất cả các giá trị PHÂN BIỆT xuất hiện ở CẢ HAI dãy theo thứ tự tăng dần. Nếu hai dãy không có phần tử chung nào, in -1.',
    inputFormat: 'Dòng 1: N và M.\nDòng 2: N số nguyên của A.\nDòng 3: M số nguyên của B (hoặc tệp HCT04.INP).',
    outputFormat: 'Một dòng ghi các phần tử chung phân biệt tăng dần, hoặc -1 nếu rỗng.',
    constraintsText: '1 ≤ N, M ≤ 2 × 10⁵; |aᵢ|, |bⱼ| ≤ 10⁹.',
    sampleInput: '6 5\n4 2 2 7 1 5\n5 2 8 2 4',
    sampleOutput: '2 4 5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, m = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    b = sorted(data[2 + n : 2 + n + m])
    i = j = 0
    res = []
    while i < n and j < m:
        if a[i] < b[j]:
            i += 1
        elif a[i] > b[j]:
            j += 1
        else:
            if not res or res[-1] != a[i]:
                res.append(a[i])
            i += 1
            j += 1
    print(" ".join(map(str, res)) if res else -1)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    int i = 0, j = 0;
    vector<long long> res;
    while (i < n && j < m) {
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else {
            if (res.empty() || res.back() != a[i]) res.push_back(a[i]);
            i++;
            j++;
        }
    }
    if (res.empty()) cout << -1 << '\\n';
    else {
        for (size_t k = 0; k < res.size(); k++) {
            if (k > 0) cout << ' ';
            cout << res[k];
        }
        cout << '\\n';
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sắp xếp cả hai mảng tăng dần rồi duyệt song song bằng hai con trỏ i, j.
- Khi a[i] == b[j], ghi nhận phần tử chung (kiểm tra khác phần tử cuối của res để tránh lặp).

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng A và B tăng dần.
- Bước 2: Lặp while (i < N && j < M): tăng con trỏ có giá trị nhỏ hơn; nếu bằng nhau thì thêm vào res nếu chưa trùng và tăng cả hai.

3. Minh họa trên ví dụ
- A sau sort: [1, 2, 2, 4, 5, 7], B sau sort: [2, 2, 4, 5, 8] → giao phân biệt: 2, 4, 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N + M log M), Bộ nhớ: O(N + M).`,
    tests: [
      { orderIndex: 1, inputData: '6 5\n4 2 2 7 1 5\n5 2 8 2 4\n', expectedOutput: '2 4 5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3 3\n1 3 5\n2 4 6\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 4\n-3 -3 0 5\n0 -3 -3 -3\n', expectedOutput: '-3 0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1 1\n9\n9\n', expectedOutput: '9', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 5\n5 4 3 2 1\n1 2 3 4 5\n', expectedOutput: '1 2 3 4 5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT05',
    themisCode: 'HCT05',
    title: 'Bài 05: Đếm số cặp phần tử có tổng không vượt quá S',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên S. Hãy đếm số lượng cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho aᵢ + aⱼ ≤ S.',
    inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp HCT05.INP).',
    outputFormat: 'Một số nguyên là số cặp thỏa mãn.',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; |aᵢ|, |S| ≤ 10⁹.',
    sampleInput: '5 8\n5 1 7 2 4',
    sampleOutput: '6',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, s = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    l, r = 0, n - 1
    ans = 0
    while l < r:
        if a[l] + a[r] <= s:
            ans += r - l
            l += 1
        else:
            r -= 1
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
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    long long ans = 0;
    while (l < r) {
        if (a[l] + a[r] <= s) {
            ans += (r - l);
            l++;
        } else {
            r--;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sắp xếp mảng tăng dần. Vì việc đếm cặp không phụ thuộc thứ tự chỉ số gốc nên sau khi sắp xếp ta dùng hai con trỏ đối đầu l = 0, r = N - 1.
- Nếu a[l] + a[r] ≤ S thì mọi j ∈ [l + 1 .. r] đều có a[l] + a[j] ≤ a[l] + a[r] ≤ S → cộng ngay (r - l) cặp rồi tăng l.

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng tăng dần.
- Bước 2: Lặp while (l < r): nếu a[l] + a[r] ≤ S thì ans += (r - l) và l++, ngược lại r--.

3. Minh họa trên ví dụ
- Sau sort: [1, 2, 4, 5, 7], S = 8: l=0, r=4 (+4 cặp); l=1, r=3 (+2 cặp) → tổng 6 cặp.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N), Bộ nhớ: O(N).
- Lưu ý: Số cặp tối đa ~2×10¹⁰ → C++ bắt buộc dùng long long cho ans.`,
    tests: [
      { orderIndex: 1, inputData: '5 8\n5 1 7 2 4\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 10\n2 2 2 2\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 3\n5 6 7 8\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 0\n-3 -1 0 2 4\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 5\n1 2 3\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT06',
    themisCode: 'HCT06',
    title: 'Bài 06: Cặp số có tổng gần với K nhất',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên K. Hãy tìm độ lệch NHỎ NHẤT giữa tổng của hai phần tử ở hai vị trí khác nhau với K, tức là giá trị nhỏ nhất của |aᵢ + aⱼ - K| (1 ≤ i < j ≤ N).',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp HCT06.INP).',
    outputFormat: 'Một số nguyên không âm là giá trị nhỏ nhất của |aᵢ + aⱼ - K|.',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; |aᵢ|, |K| ≤ 10⁹.',
    sampleInput: '5 10\n1 4 7 12 15',
    sampleOutput: '1',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    l, r = 0, n - 1
    best = abs(a[l] + a[r] - k)
    while l < r:
        s = a[l] + a[r]
        diff = abs(s - k)
        if diff < best:
            best = diff
        if s < k:
            l += 1
        elif s > k:
            r -= 1
        else:
            break
    print(best)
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
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    long long best = llabs(a[l] + a[r] - k);
    while (l < r) {
        long long s = a[l] + a[r];
        best = min(best, llabs(s - k));
        if (s < k) l++;
        else if (s > k) r--;
        else break;
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sắp xếp mảng tăng dần và đặt l = 0, r = N - 1.
- Tại mỗi bước cập nhật best = min(best, |a[l] + a[r] - K|). Nếu tổng < K thì phải tăng l để tiến gần K hơn; nếu tổng > K thì giảm r.

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng tăng dần.
- Bước 2: Khởi tạo best = |a[0] + a[N - 1] - K|, chạy hai con trỏ đối đầu cho tới khi l >= r hoặc tìm thấy độ lệch 0.

3. Minh họa trên ví dụ
- a = [1, 4, 7, 12, 15], K = 10 → cặp (4, 7) có tổng 11, lệch |11 - 10| = 1 (nhỏ nhất).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N), Bộ nhớ: O(N).
- Lưu ý: Dùng llabs() trên long long trong C++ để tránh tràn khi tính |a[l] + a[r] - K|.`,
    tests: [
      { orderIndex: 1, inputData: '5 10\n1 4 7 12 15\n', expectedOutput: '1', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 0\n-5 -2 3 8\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 10\n2 4 6 8\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2 100\n10 20\n', expectedOutput: '70', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 -10\n-8 -3 1 4 9\n', expectedOutput: '1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT07',
    themisCode: 'HCT07',
    title: 'Bài 07: Phát áo đồng phục cho học sinh',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Có N học sinh với cỡ áo mong muốn a₁, ..., aₙ và M chiếc áo đồng phục có sẵn cỡ b₁, ..., bₘ. Một học sinh cỡ aᵢ có thể mặc vừa chiếc áo cỡ bⱼ nếu |aᵢ - bⱼ| ≤ K. Mỗi chiếc áo chỉ phát cho tối đa 1 học sinh.\n\nHãy tìm số lượng học sinh NHIỀU NHẤT nhận được áo vừa cỡ.',
    inputFormat:
      'Dòng 1: ba số nguyên N, M, K.\nDòng 2: N số nguyên a₁, ..., aₙ.\nDòng 3: M số nguyên b₁, ..., bₘ (hoặc tệp HCT07.INP).',
    outputFormat: 'Một số nguyên là số học sinh tối đa nhận được áo.',
    constraintsText: '1 ≤ N, M ≤ 2 × 10⁵; 0 ≤ K ≤ 10⁹; 1 ≤ aᵢ, bⱼ ≤ 10⁹.',
    sampleInput: '4 3 5\n60 45 80 60\n30 60 75',
    sampleOutput: '2',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, m, k = data[0], data[1], data[2]
    a = sorted(data[3 : 3 + n])
    b = sorted(data[3 + n : 3 + n + m])
    i = j = ans = 0
    while i < n and j < m:
        if abs(a[i] - b[j]) <= k:
            ans += 1
            i += 1
            j += 1
        elif b[j] < a[i] - k:
            j += 1
        else:
            i += 1
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    if (!(cin >> n >> m >> k)) return 0;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    int i = 0, j = 0, ans = 0;
    while (i < n && j < m) {
        if (llabs(a[i] - b[j]) <= k) {
            ans++;
            i++;
            j++;
        } else if (b[j] < a[i] - k) {
            j++;
        } else {
            i++;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Chiến lược Tham lam + Hai con trỏ: sắp xếp cả hai mảng tăng dần.
- Xét học sinh nhỏ cỡ nhất i và áo nhỏ cỡ nhất j:
  + Nếu vừa (|a[i] - b[j]| ≤ K): phát ngay để dành áo lớn cho học sinh lớn hơn → i++, j++, ans++.
  + Nếu áo b[j] quá nhỏ (< a[i] - K): áo này không thể vừa bất kỳ học sinh nào phía sau → bỏ áo (j++).
  + Nếu áo b[j] quá lớn (> a[i] + K): học sinh a[i] không thể mặc vừa áo nào phía sau → bỏ học sinh (i++).

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng A và B tăng dần.
- Bước 2: Chạy vòng lặp hai con trỏ theo 3 trường hợp trên.

3. Minh họa trên ví dụ
- A = [45, 60, 60, 80], B = [30, 60, 75], K = 5 → ghép được (60, 60) và (80, 75) → 2 học sinh.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N + M log M), Bộ nhớ: O(N + M).`,
    tests: [
      { orderIndex: 1, inputData: '4 3 5\n60 45 80 60\n30 60 75\n', expectedOutput: '2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3 3 0\n10 20 30\n30 20 10\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 2 2\n10 20 30\n1 50\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 5 3\n10 12 14 16 18\n11 13 15 17 19\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 4 1\n5 5 5 5\n4 6 5 7\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT08',
    themisCode: 'HCT08',
    title: 'Bài 08: Chọn hai vách ngăn chứa được nhiều nước nhất',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho N cột thẳng đứng đặt tại các tọa độ 1, 2, ..., N có chiều cao lần lượt là h₁, h₂, ..., hₙ. Chọn hai cột i và j (1 ≤ i < j ≤ N) để tạo thành một bể nước có lượng nước chứa được là (j - i) × min(hᵢ, hⱼ).\n\nHãy tìm lượng nước lớn nhất có thể chứa được.',
    inputFormat: 'Dòng 1: số nguyên N (N ≥ 2).\nDòng 2: N số nguyên không âm h₁, ..., hₙ (hoặc tệp HCT08.INP).',
    outputFormat: 'Một số nguyên là diện tích chứa nước lớn nhất.',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; 0 ≤ hᵢ ≤ 10⁹.',
    sampleInput: '9\n1 8 6 2 5 4 8 3 7',
    sampleOutput: '49',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    h = data[1 : 1 + n]
    l, r = 0, n - 1
    best = 0
    while l < r:
        if h[l] < h[r]:
            area = h[l] * (r - l)
            l += 1
        else:
            area = h[r] * (r - l)
            r -= 1
        if area > best:
            best = area
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1;
    long long best = 0;
    while (l < r) {
        long long area = min(h[l], h[r]) * (r - l);
        if (area > best) best = area;
        if (h[l] < h[r]) l++;
        else r--;
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Bắt đầu từ hai vách ngoài cùng l = 0, r = N - 1 (chiều rộng lớn nhất).
- Diện tích bị giới hạn bởi vách THẤP hơn min(h[l], h[r]). Nếu giữ vách thấp và dịch vách cao vào trong, chiều rộng giảm mà chiều cao không thể tăng → chắc chắn không tốt hơn. Do đó ta luôn dịch vách THẤP hơn vào trong!

2. Các bước thực hiện
- Bước 1: Đặt l = 0, r = N - 1, best = 0.
- Bước 2: Lặp while (l < r): tính area = min(h[l], h[r]) * (r - l), cập nhật best; nếu h[l] < h[r] thì l++, ngược lại r--.

3. Minh họa trên ví dụ
- Chọn cột vị trí 2 (cao 8) và cột vị trí 9 (cao 7): rộng = 7, cao = 7 → diện tích 49.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Không sắp xếp mảng (vì cần giữ nguyên tọa độ i, j); C++ dùng long long cho area.`,
    tests: [
      { orderIndex: 1, inputData: '9\n1 8 6 2 5 4 8 3 7\n', expectedOutput: '49', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2\n1 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n4 3 2 1 4\n', expectedOutput: '16', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4\n0 5 5 0\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n1 2 100 100 1\n', expectedOutput: '100', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT09',
    themisCode: 'HCT09',
    title: 'Bài 09: Đếm số bộ ba tạo thành tam giác',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho N đoạn thẳng có độ dài nguyên dương a₁, a₂, ..., aₙ. Hãy đếm số bộ ba chỉ số (i, j, k) thỏa mãn 1 ≤ i < j < k ≤ N sao cho ba đoạn thẳng aᵢ, aⱼ, aₖ tạo thành ba cạnh của một tam giác không suy biến.',
    inputFormat: 'Dòng 1: số nguyên N (N ≥ 3).\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp HCT09.INP).',
    outputFormat: 'Một số nguyên là số bộ ba tạo thành tam giác.',
    constraintsText: '3 ≤ N ≤ 5000; 1 ≤ aᵢ ≤ 10⁹.',
    sampleInput: '4\n4 2 3 4',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = sorted(data[1 : 1 + n])
    ans = 0
    for k in range(n - 1, 1, -1):
        l, r = 0, k - 1
        ak = a[k]
        while l < r:
            if a[l] + a[r] > ak:
                ans += r - l
                r -= 1
            else:
                l += 1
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
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    long long ans = 0;
    for (int k = n - 1; k >= 2; k--) {
        int l = 0, r = k - 1;
        while (l < r) {
            if (a[l] + a[r] > a[k]) {
                ans += (r - l);
                r--;
            } else {
                l++;
            }
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Khi đã sắp xếp a[l] ≤ a[r] ≤ a[k], điều kiện tạo tam giác chỉ còn duy nhất: a[l] + a[r] > a[k].
- Cố định cạnh lớn nhất a[k], dùng hai con trỏ đối đầu l = 0, r = k - 1: nếu a[l] + a[r] > a[k] thì mọi vị trí từ l đến r - 1 ghép với r đều thỏa mãn → cộng (r - l) và giảm r.

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng tăng dần.
- Bước 2: Duyệt k từ N - 1 về 2; chạy hai con trỏ l = 0, r = k - 1 đếm nhanh số cặp có tổng > a[k].

3. Minh họa trên ví dụ
- Sau sort: [2, 3, 4, 4] → tất cả 4 bộ ba (2,3,4), (2,3,4), (2,4,4), (3,4,4) đều tạo thành tam giác.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N²) (hạ từ O(N³)), Bộ nhớ: O(N).
- Lưu ý: Với N = 5000, số bộ ba tối đa C(5000, 3) ≈ 2×10¹⁰ → bắt buộc dùng long long trong C++.`,
    tests: [
      { orderIndex: 1, inputData: '4\n4 2 3 4\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n2 2 3 4\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n1 2 3 6\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n5 5 5 5 5\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n3 4 5 6 7 8\n', expectedOutput: '17', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'HCT10',
    themisCode: 'HCT10',
    title: 'Bài 10: Đếm cặp tổng bằng K trên mảng có phần tử trùng nhau',
    topicId: 'chuyen-de-hai-con-tro',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ (có thể chứa nhiều phần tử giống hệt nhau) và số nguyên K. Hãy dùng kỹ thuật Hai con trỏ sau khi sắp xếp để đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho aᵢ + aⱼ = K.',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp HCT10.INP).',
    outputFormat: 'Một số nguyên duy nhất là số cặp thỏa mãn.',
    constraintsText: '2 ≤ N ≤ 2 × 10⁵; |aᵢ|, |K| ≤ 10⁹.',
    sampleInput: '6 6\n2 4 3 3 2 4',
    sampleOutput: '5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = sorted(data[2 : 2 + n])
    l, r = 0, n - 1
    ans = 0
    while l < r:
        s = a[l] + a[r]
        if s < k:
            l += 1
        elif s > k:
            r -= 1
        else:
            if a[l] == a[r]:
                m = r - l + 1
                ans += m * (m - 1) // 2
                break
            c1 = 1
            while l + 1 < r and a[l + 1] == a[l]:
                l += 1
                c1 += 1
            c2 = 1
            while r - 1 > l and a[r - 1] == a[r]:
                r -= 1
                c2 += 1
            ans += c1 * c2
            l += 1
            r -= 1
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
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    long long ans = 0;
    while (l < r) {
        long long s = a[l] + a[r];
        if (s < k) l++;
        else if (s > k) r--;
        else {
            if (a[l] == a[r]) {
                long long m = r - l + 1;
                ans += m * (m - 1) / 2;
                break;
            }
            long long c1 = 1, c2 = 1;
            while (l + 1 < r && a[l + 1] == a[l]) { l++; c1++; }
            while (r - 1 > l && a[r - 1] == a[r]) { r--; c2++; }
            ans += c1 * c2;
            l++;
            r--;
        }
    }
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Khi a[l] + a[r] == K trên mảng đã sắp xếp có phần tử trùng nhau, chia làm 2 trường hợp:
  + Nếu a[l] == a[r]: toàn bộ đoạn [l..r] có m = r - l + 1 số bằng K/2 → cộng C(m, 2) = m*(m-1)/2 rồi dừng.
  + Nếu a[l] < a[r]: đếm số lượng c1 phần tử bằng a[l] và c2 phần tử bằng a[r] → cộng c1 * c2 cặp rồi nhảy qua cả hai khối.

2. Các bước thực hiện
- Bước 1: Sắp xếp mảng tăng dần.
- Bước 2: Dùng hai con trỏ đối đầu xử lý khối trùng nhau như trên.

3. Minh họa trên ví dụ
- Sau sort: [2, 2, 3, 3, 4, 4], K = 6:
  + Khối (2, 4): 2 số 2 × 2 số 4 = 4 cặp.
  + Khối (3, 3): m = 2 → 2×1/2 = 1 cặp. Tổng = 5 cặp.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N log N), Bộ nhớ: O(N) — không bao giờ bị chống hash (hack unordered_map) như bảng băm!`,
    tests: [
      { orderIndex: 1, inputData: '6 6\n2 4 3 3 2 4\n', expectedOutput: '5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 10\n5 5 5 5 5\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '6 0\n-2 -2 0 0 2 2\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 100\n1 2 3 4\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '7 7\n1 1 1 6 6 3 4\n', expectedOutput: '7', isSample: false, weight: 1 },
    ],
  },
];
