import type { SeedProblem } from './seedCatalog';

export const LUA_BO_PROBLEMS: SeedProblem[] = [
  {
    id: 'LB01',
    themisCode: 'LB01',
    title: 'Bài 01: Đếm số giá trị phân biệt trong mảng',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên không âm a₁, a₂, ..., aₙ. Hãy đếm xem có bao nhiêu giá trị phân biệt xuất hiện trong mảng (tức là số chiếc chuồng có ít nhất một phần tử).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB01.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng giá trị phân biệt trong mảng.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n4 2 4 5 2 1 5',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    print(len(set(data[1 : n + 1])))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    unordered_set<long long> s;
    s.reserve(n * 2);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        s.insert(x);
    }
    cout << s.size() << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kỹ thuật "Lùa bò vào chuồng": mỗi giá trị x chỉ cần đánh dấu đã xuất hiện bằng một tập hợp bảng băm (set ở Python, unordered_set ở C++).
- Khi lùa xong toàn bộ N phần tử, số phần tử trong tập hợp chính là số giá trị phân biệt.

2. Các bước thực hiện
- Bước 1: Đọc N và lần lượt N số nguyên.
- Bước 2: Đưa từng số x vào tập hợp s (set / unordered_set).
- Bước 3: In kích thước của tập hợp s.

3. Minh họa trên ví dụ
- Dãy [4, 2, 4, 5, 2, 1, 5] sau khi lùa vào chuồng còn các chuồng có bò là {1, 2, 4, 5} → 4 giá trị phân biệt.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian trung bình O(N), bộ nhớ O(N).
- Lưu ý: Vì |aᵢ| ≤ 10⁹ nên không mở mảng đánh dấu cnt[10⁹] mà dùng set / unordered_set (có reserve(n * 2) ở C++ để chạy nhanh).`,
    tests: [
      { orderIndex: 1, inputData: '7\n4 2 4 5 2 1 5\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n9 9 9 9 9\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n-1000000000 0 1000000000 -1000000000\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n42\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n1 2 3 4 5 6\n', expectedOutput: '6', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB02',
    themisCode: 'LB02',
    title: 'Bài 02: Tìm giá trị xuất hiện nhiều lần nhất (Mode)',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm giá trị xuất hiện nhiều lần nhất trong mảng và số lần xuất hiện của nó.\n\nNếu có nhiều giá trị cùng có số lần xuất hiện lớn nhất, hãy chọn giá trị NHỎ NHẤT.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB02.INP).',
    outputFormat: 'Ghi hai số nguyên: giá trị xuất hiện nhiều nhất và số lần xuất hiện, cách nhau một dấu cách.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n5 2 5 2 3 2 5',
    sampleOutput: '2 3',
    solutionPython: `import sys
from collections import Counter

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = Counter(data[1 : n + 1])
    best_val, best_freq = None, -1
    for val, freq in cnt.items():
        if freq > best_freq or (freq == best_freq and val < best_val):
            best_val, best_freq = val, freq
    print(best_val, best_freq)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    unordered_map<long long, int> cnt;
    cnt.reserve(n * 2);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cnt[x]++;
    }
    long long bestVal = 0;
    int bestFreq = -1;
    for (const auto& kv : cnt) {
        if (kv.second > bestFreq || (kv.second == bestFreq && kv.first < bestVal)) {
            bestVal = kv.first;
            bestFreq = kv.second;
        }
    }
    cout << bestVal << " " << bestFreq << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Lùa toàn bộ N số vào bảng tần suất cnt[x] (Counter / unordered_map) trong O(N).
- Duyệt qua từng cặp (giá trị val, tần suất freq): cập nhật kết quả nếu freq > bestFreq, hoặc khi bằng tần suất (freq == bestFreq) nhưng val < bestVal.

2. Các bước thực hiện
- Bước 1: Đọc N và đếm tần suất từng phần tử vào bảng băm cnt.
- Bước 2: Khởi tạo bestFreq = -1.
- Bước 3: Duyệt tất cả các chuồng trong cnt, cập nhật (bestVal, bestFreq) theo tiêu chí ưu tiên tần suất lớn hơn, sau đó giá trị nhỏ hơn.
- Bước 4: In bestVal và bestFreq.

3. Minh họa trên ví dụ
- Dãy [5, 2, 5, 2, 3, 2, 5]: chuồng 5 có 3, chuồng 2 có 3, chuồng 3 có 1.
- Cùng tần suất lớn nhất là 3, chọn giá trị nhỏ hơn là 2 → in "2 3".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian trung bình O(N), bộ nhớ O(N).
- Lưu ý: Không bỏ quên điều kiện phụ "val < bestVal" khi freq == bestFreq (vì unordered_map không duyệt theo thứ tự tăng dần).`,
    tests: [
      { orderIndex: 1, inputData: '7\n5 2 5 2 3 2 5\n', expectedOutput: '2 3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n-10 -10 -5 -5 -5\n', expectedOutput: '-5 3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n9 7 5 3\n', expectedOutput: '3 1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n1000000000\n', expectedOutput: '1000000000 1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n0 0 -1 -1 1 1\n', expectedOutput: '-1 2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB03',
    themisCode: 'LB03',
    title: 'Bài 03: Liệt kê các phần tử xuất hiện đúng một lần',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm tất cả các giá trị xuất hiện ĐÚNG 1 lần trong mảng và in chúng theo thứ tự tăng dần.\n\nNếu không có giá trị nào xuất hiện đúng 1 lần, hãy ghi -1.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB03.INP).',
    outputFormat: 'Các giá trị xuất hiện đúng 1 lần theo thứ tự tăng dần cách nhau một dấu cách, hoặc -1 nếu không có.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n4 2 4 7 2 1 5',
    sampleOutput: '1 5 7',
    solutionPython: `import sys
from collections import Counter

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = Counter(data[1 : n + 1])
    ones = sorted(val for val, f in cnt.items() if f == 1)
    if not ones:
        print(-1)
    else:
        print(" ".join(map(str, ones)))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    unordered_map<long long, int> cnt;
    cnt.reserve(n * 2);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cnt[x]++;
    }
    vector<long long> ones;
    for (const auto& kv : cnt) {
        if (kv.second == 1) ones.push_back(kv.first);
    }
    if (ones.empty()) {
        cout << -1 << "\\n";
    } else {
        sort(ones.begin(), ones.end());
        for (size_t i = 0; i < ones.size(); i++) {
            if (i) cout << " ";
            cout << ones[i];
        }
        cout << "\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Lùa tất cả phần tử vào bảng tần suất cnt[x] trong O(N).
- Lọc ra các chuồng có đúng 1 phần tử (cnt[x] == 1), sắp xếp tăng dần rồi in ra (hoặc in -1 nếu danh sách rỗng).

2. Các bước thực hiện
- Bước 1: Đọc N và đếm tần suất từng số.
- Bước 2: Gom các số có tần suất bằng 1 vào mảng ones.
- Bước 3: Nếu ones rỗng in -1; ngược lại sắp xếp ones tăng dần và in cách nhau dấu cách.

3. Minh họa trên ví dụ
- Dãy [4, 2, 4, 7, 2, 1, 5]: các số 4 và 2 xuất hiện 2 lần; các số 7, 1, 5 xuất hiện 1 lần → sắp xếp thành "1 5 7".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N log N) do bước sắp xếp danh sách kết quả, bộ nhớ O(N).
- Lưu ý: Nhớ kiểm tra trường hợp rỗng để in -1 thay vì in một dòng trắng.`,
    tests: [
      { orderIndex: 1, inputData: '7\n4 2 4 7 2 1 5\n', expectedOutput: '1 5 7', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n3 3 5 5\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n-5 0 -5 10 -2\n', expectedOutput: '-2 0 10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n99\n', expectedOutput: '99', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n10 20 10 30 20 30\n', expectedOutput: '-1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB04',
    themisCode: 'LB04',
    title: 'Bài 04: Tìm số nguyên dương nhỏ nhất chưa xuất hiện (MEX ≥ 1)',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy tìm số nguyên dương nhỏ nhất (≥ 1) KHÔNG xuất hiện trong mảng.\n\nVí dụ: với mảng [3, 1, 4, 1, 2], số nguyên dương nhỏ nhất còn thiếu là 5.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB04.INP).',
    outputFormat: 'Một số nguyên dương duy nhất là số nhỏ nhất chưa xuất hiện trong mảng.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5\n3 1 -2 1 2',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    seen = [False] * (n + 2)
    for x in data[1 : n + 1]:
        if 1 <= x <= n + 1:
            seen[x] = True
    ans = 1
    while seen[ans]:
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
    vector<bool> seen(n + 2, false);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x >= 1 && x <= n + 1) {
            seen[x] = true;
        }
    }
    int ans = 1;
    while (seen[ans]) ans++;
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Áp dụng nguyên lý Dirichlet ("Lùa bò vào chuồng"): mảng chỉ có N phần tử, nên trong N + 1 chuồng đánh số từ 1 đến N + 1 CHẮC CHẮN tồn tại ít nhất một chuồng trống!
- Vì vậy đáp án luôn nằm trong đoạn [1, N + 1]. Mọi phần tử x ≤ 0 hoặc x > N + 1 đều không ảnh hưởng đến đáp án nên ta bỏ qua.

2. Các bước thực hiện
- Bước 1: Tạo mảng đánh dấu seen kích thước N + 2 (ban đầu đều False).
- Bước 2: Duyệt từng phần tử x: nếu 1 ≤ x ≤ N + 1 thì gán seen[x] = True.
- Bước 3: Duyệt ans từ 1 tăng dần, gặp chỉ số đầu tiên có seen[ans] == False thì in ra ngay.

3. Minh họa trên ví dụ
- N = 5, mảng [3, 1, -2, 1, 2].
- Chỉ đánh dấu các chuồng 1, 2, 3 (bỏ qua -2).
- Kiểm tra: seen[1]=T, seen[2]=T, seen[3]=T, seen[4]=F → đáp án là 4.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(N).
- Lưu ý: Phải cấp phát mảng kích thước N + 2 (tới chỉ số N + 1) để xử lý trường hợp mảng chứa đủ 1, 2, ..., N (khi đó đáp án là N + 1).`,
    tests: [
      { orderIndex: 1, inputData: '5\n3 1 -2 1 2\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n1 2 3 4\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n-5 0 100\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n5 4 3 2 1\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n1 1 1 2 4 1000000000\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB05',
    themisCode: 'LB05',
    title: 'Bài 05: Sắp xếp mảng bằng kỹ thuật đếm phân phối (Counting Sort)',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên không âm a₁, a₂, ..., aₙ với 0 ≤ aᵢ ≤ 10⁵. Hãy sắp xếp mảng theo thứ tự không giảm bằng kỹ thuật Lùa bò vào chuồng (Counting Sort) đạt độ phức tạp tuyến tính O(N + MAXV).',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên không âm a₁, a₂, ..., aₙ (hoặc tệp LB05.INP).',
    outputFormat: 'Ghi N số nguyên đã được sắp xếp không giảm, cách nhau một dấu cách.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 0 ≤ aᵢ ≤ 10⁵.',
    sampleInput: '6\n5 1 4 1 0 5',
    sampleOutput: '0 1 1 4 5 5',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    max_v = max(a)
    cnt = [0] * (max_v + 1)
    for x in a:
        cnt[x] += 1
    out = []
    for v in range(max_v + 1):
        if cnt[v]:
            out.extend([str(v)] * cnt[v])
    sys.stdout.write(" ".join(out) + "\\n")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    const int MAXV = 100000;
    vector<int> cnt(MAXV + 1, 0);
    int maxV = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;
        if (x > maxV) maxV = x;
    }
    bool first = true;
    for (int v = 0; v <= maxV; v++) {
        while (cnt[v]--) {
            if (!first) cout << " ";
            cout << v;
            first = false;
        }
    }
    cout << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- "Lùa bò vào chuồng rồi mở cửa thả ra theo thứ tự từ chuồng 0 đến chuồng lớn nhất":
  + Lùa mỗi số x vào chuồng cnt[x]++.
  + Duyệt các chuồng v từ 0 đến maxV: nếu chuồng v có cnt[v] con bò thì in giá trị v đúng cnt[v] lần.

2. Các bước thực hiện
- Bước 1: Đọc N và đếm số lượng từng giá trị vào mảng cnt[0..maxV].
- Bước 2: Duyệt v từ 0 đến maxV, in v lặp lại cnt[v] lần.

3. Minh họa trên ví dụ
- Dãy [5, 1, 4, 1, 0, 5] → cnt[0]=1, cnt[1]=2, cnt[4]=1, cnt[5]=2.
- Mở chuồng theo thứ tự 0 → 5 thu được: 0 1 1 4 5 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N + MAXV), nhanh hơn cả sắp xếp so sánh O(N log N) khi miền giá trị nhỏ!
- Lưu ý: Khi in tới 2×10⁵ phần tử, dùng " ".join(out) ở Python và "\\n" ở C++ để tránh chậm I/O.`,
    tests: [
      { orderIndex: 1, inputData: '6\n5 1 4 1 0 5\n', expectedOutput: '0 1 1 4 5 5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\n0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n100000 0 100000 50000 0\n', expectedOutput: '0 0 50000 100000 100000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4\n9 8 7 6\n', expectedOutput: '6 7 8 9', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5\n3 3 3 3 3\n', expectedOutput: '3 3 3 3 3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB06',
    themisCode: 'LB06',
    title: 'Bài 06: Đếm số cặp chỉ số có giá trị bằng nhau',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy đếm số lượng cặp chỉ số (i, j) thỏa mãn 1 ≤ i < j ≤ N và aᵢ = aⱼ.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB06.INP).',
    outputFormat: 'Một số nguyên duy nhất là số cặp chỉ số có giá trị bằng nhau.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹ (chú ý kết quả có thể vượt 32-bit int).',
    sampleInput: '6\n3 1 3 2 3 1',
    sampleOutput: '4',
    solutionPython: `import sys
from collections import Counter

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = Counter(data[1 : n + 1])
    ans = 0
    for c in cnt.values():
        ans += c * (c - 1) // 2
    print(ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    unordered_map<long long, long long> cnt;
    cnt.reserve(n * 2);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        cnt[x]++;
    }
    long long ans = 0;
    for (const auto& kv : cnt) {
        long long c = kv.second;
        ans += c * (c - 1) / 2;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Lùa các phần tử vào chuồng tần suất cnt[x].
- Nếu chuồng x chứa c phần tử giống nhau, số cách chọn ra 2 phần tử bất kỳ (i < j) trong chuồng đó là tổ hợp chập 2 của c: C(c, 2) = c × (c − 1) / 2.
- Cộng dồn c × (c − 1) / 2 trên tất cả các chuồng ta có ngay kết quả trong O(N).

2. Các bước thực hiện
- Bước 1: Đọc N và đếm tần suất từng giá trị bằng Counter / unordered_map.
- Bước 2: Khởi tạo ans = 0 (kiểu long long trong C++).
- Bước 3: Với mỗi tần suất c, cộng c * (c - 1) / 2 vào ans rồi in ra.

3. Minh họa trên ví dụ
- Dãy [3, 1, 3, 2, 3, 1] → cnt[3] = 3 (3 cặp), cnt[1] = 2 (1 cặp), cnt[2] = 1 (0 cặp).
- Tổng: 3 + 1 + 0 = 4 cặp.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian trung bình O(N), bộ nhớ O(N).
- Lưu ý: Khi N = 2×10⁵ và mọi số đều giống nhau, đáp án gần 2×10¹⁰ (tràn int 32-bit!), nên cả biến c và ans trong C++ đều phải là long long.`,
    tests: [
      { orderIndex: 1, inputData: '6\n3 1 3 2 3 1\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n1 2 3 4 5\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5\n7 7 7 7 7\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1\n10\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n-5 -5 0 0 1000000000 1000000000\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB07',
    themisCode: 'LB07',
    title: 'Bài 07: Kiểm tra hai xâu hoán vị (Anagram)',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai xâu ký tự S và T chỉ gồm các chữ cái tiếng Anh in thường (a..z). Hai xâu được gọi là hoán vị của nhau (Anagram) nếu có thể sắp xếp lại các ký tự của xâu S để thu được đúng xâu T.\n\nHãy kiểm tra xem S và T có phải là hoán vị của nhau hay không.',
    inputFormat: 'Dòng 1: xâu S.\nDòng 2: xâu T (hoặc tệp LB07.INP).',
    outputFormat: 'Ghi YES nếu S và T là hoán vị của nhau, ngược lại ghi NO.',
    constraintsText: '1 ≤ |S|, |T| ≤ 2 × 10⁵; các ký tự thuộc [a..z].',
    sampleInput: 'listen\nsilent',
    sampleOutput: 'YES',
    solutionPython: `import sys

lines = sys.stdin.read().split()
if len(lines) >= 2:
    s, t = lines[0], lines[1]
    if len(s) != len(t):
        print("NO")
    else:
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        for ch in t:
            cnt[ord(ch) - 97] -= 1
        print("YES" if all(c == 0 for c in cnt) else "NO")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    if (!(cin >> s >> t)) return 0;
    if (s.size() != t.size()) {
        cout << "NO\\n";
        return 0;
    }
    int cnt[26] = {};
    for (char c : s) cnt[c - 'a']++;
    for (char c : t) cnt[c - 'a']--;
    bool ok = true;
    for (int i = 0; i < 26; i++) {
        if (cnt[i] != 0) ok = false;
    }
    cout << (ok ? "YES" : "NO") << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sử dụng đúng 26 chiếc chuồng cnt[0..25] tương ứng 26 chữ cái từ 'a' đến 'z'.
- Mỗi ký tự ở xâu S ta tăng chuồng tương ứng (+1), mỗi ký tự ở xâu T ta giảm chuồng tương ứng (-1).
- Hai xâu là hoán vị của nhau khi và chỉ khi độ dài bằng nhau và sau cùng tất cả 26 chuồng đều về đúng 0!

2. Các bước thực hiện
- Bước 1: Đọc S và T. Nếu độ dài khác nhau in ngay NO.
- Bước 2: Khởi tạo mảng cnt gồm 26 số 0.
- Bước 3: Duyệt S tăng cnt[c - 'a'], duyệt T giảm cnt[c - 'a'].
- Bước 4: Kiểm tra mọi phần tử cnt[0..25] == 0 để in YES hoặc NO.

3. Minh họa trên ví dụ
- S = "listen", T = "silent": cả hai đều có 1 chữ e, i, l, n, s, t → sau khi cộng trừ, 26 chuồng đều bằng 0 → YES.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(|S| + 26) = O(N) (nhanh hơn cách sắp xếp xâu O(N log N)), bộ nhớ O(1).
- Lưu ý: Mã ASCII của 'a' là 97 (ord(ch) - 97 trong Python, c - 'a' trong C++).`,
    tests: [
      { orderIndex: 1, inputData: 'listen\nsilent\n', expectedOutput: 'YES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: 'hello\nworld\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: 'aab\nabb\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: 'abc\nabcd\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: 'tinhocthcs\nhoctinhtcs\n', expectedOutput: 'YES', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB08',
    themisCode: 'LB08',
    title: 'Bài 08: Đếm số cặp phần tử có tổng bằng S',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và một số nguyên S. Hãy đếm số cặp chỉ số (i, j) thỏa mãn 1 ≤ i < j ≤ N và aᵢ + aⱼ = S.',
    inputFormat: 'Dòng 1: hai số nguyên N và S.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB08.INP).',
    outputFormat: 'Một số nguyên duy nhất là số cặp chỉ số có tổng bằng S.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ|, |S| ≤ 10⁹.',
    sampleInput: '6 6\n1 5 7 -1 5 3',
    sampleOutput: '3',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, s = data[0], data[1]
    freq = {}
    ans = 0
    for x in data[2 : 2 + n]:
        ans += freq.get(s - x, 0)
        freq[x] = freq.get(x, 0) + 1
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
    unordered_map<long long, long long> freq;
    freq.reserve(n * 2);
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        auto it = freq.find(s - x);
        if (it != freq.end()) ans += it->second;
        freq[x]++;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Duyệt từng phần tử x = a[j] từ trái sang phải.
- Để có a[i] + a[j] == S (với i < j), ta cần tìm xem giá trị (S - x) đã đi vào chuồng bao nhiêu lần TRƯỚC vị trí j.
- Ta cộng freq[S - x] vào đáp án ans, SAU ĐÓ mới đưa x vào chuồng (freq[x] += 1). Cách làm này tự động đảm bảo i < j và xử lý hoàn hảo cả trường hợp x == S - x (tức 2x == S)!

2. Các bước thực hiện
- Bước 1: Đọc N, S và khởi tạo bảng băm rỗng freq, ans = 0.
- Bước 2: Với mỗi x trong mảng:
  + Cộng freq[S - x] vào ans.
  + Tăng freq[x] thêm 1.
- Bước 3: In ra ans.

3. Minh họa trên ví dụ
- S = 6, mảng [1, 5, 7, -1, 5, 3]:
  + x=1: cần 5 (0), lưu 1.
  + x=5: cần 1 (1 cặp: (1,5)), lưu 5.
  + x=7: cần -1 (0), lưu 7.
  + x=-1: cần 7 (1 cặp: (7,-1)), lưu -1.
  + x=5: cần 1 (1 cặp: (1,5)), lưu 5.
  + x=3: cần 3 (0), lưu 3. Tổng: 3 cặp.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian trung bình O(N), bộ nhớ O(N).
- Lưu ý: Phải cộng freq[S - x] TRƯỚC khi tăng freq[x], nếu làm ngược lại khi S = 6, x = 3 sẽ tự ghép 3 với chính nó.`,
    tests: [
      { orderIndex: 1, inputData: '6 6\n1 5 7 -1 5 3\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 6\n3 3 3 3\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 0\n-2 2 -2 2 0\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3 10\n1 2 3\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 0\n-1000000000 1000000000 -1000000000 1000000000\n', expectedOutput: '4', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB09',
    themisCode: 'LB09',
    title: 'Bài 09: Tìm phần tử đa số xuất hiện hơn N/2 lần',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Một giá trị x được gọi là "phần tử đa số" nếu số lần xuất hiện của x trong mảng LỚN HƠN HẲN N/2 (tức là số lần xuất hiện × 2 > N).\n\nHãy tìm phần tử đa số đó, hoặc ghi NO nếu không tồn tại.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB09.INP).',
    outputFormat: 'Ghi giá trị phần tử đa số nếu tồn tại, ngược lại ghi NO.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7\n2 4 2 2 5 2 3',
    sampleOutput: '2',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    a = data[1 : n + 1]
    cand = 0
    votes = 0
    for x in a:
        if votes == 0:
            cand = x
            votes = 1
        elif x == cand:
            votes += 1
        else:
            votes -= 1
    if a.count(cand) * 2 > n:
        print(cand)
    else:
        print("NO")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<long long> a(n);
    long long cand = 0;
    int votes = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        if (votes == 0) {
            cand = a[i];
            votes = 1;
        } else if (a[i] == cand) {
            votes++;
        } else {
            votes--;
        }
    }
    int freq = 0;
    for (long long x : a) {
        if (x == cand) freq++;
    }
    if (freq * 2 > n) cout << cand << "\\n";
    else cout << "NO\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Ngoài cách dùng bảng tần suất O(N) bộ nhớ, ta có thể dùng thuật toán bỏ phiếu Boyer-Moore cực gọn với bộ nhớ O(1) (hoặc đếm chuồng rồi kiểm tra c * 2 > N).
- Tư duy ghép đôi triệt tiêu: mỗi khi gặp hai số khác nhau, bỏ cả hai đi. Nếu tồn tại phần tử chiếm hơn một nửa số phần tử (> N/2), sau mọi phép triệt tiêu thì ứng viên còn trụ lại cuối cùng CHẮC CHẮN là phần tử đa số!
- Sau đó duyệt lại mảng đúng 1 lần để kiểm chứng xem ứng viên đó có thực sự xuất hiện > N/2 lần không.

2. Các bước thực hiện
- Bước 1: Duyệt mảng với biến cand và votes: nếu votes == 0 đặt cand = x, votes = 1; nếu x == cand tăng votes; ngược lại giảm votes.
- Bước 2: Đếm số lần xuất hiện thực sự freq của cand trong mảng.
- Bước 3: Nếu freq * 2 > N in cand, ngược lại in NO.

3. Minh họa trên ví dụ
- N = 7, dãy [2, 4, 2, 2, 5, 2, 3].
- Ứng viên còn lại là 2; kiểm tra lại thấy số 2 xuất hiện 4 lần (4 × 2 = 8 > 7) → in 2.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ phụ O(1).
- Lưu ý: Không bao giờ bỏ qua bước kiểm chứng lại tần suất (vì nếu mảng KHÔNG có phần tử đa số, cand vẫn nhận một giá trị bất kỳ). Chú ý điều kiện là LỚN HƠN HẲN (freq * 2 > N), nên xuất hiện đúng 2/4 lần vẫn là NO.`,
    tests: [
      { orderIndex: 1, inputData: '7\n2 4 2 2 5 2 3\n', expectedOutput: '2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n1 2 1 2\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n-99\n', expectedOutput: '-99', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n1 2 3 4 5\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6\n-7 -7 3 -7 -7 9\n', expectedOutput: '-7', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'LB10',
    themisCode: 'LB10',
    title: 'Bài 10: Đếm số cặp có tổng chia hết cho K (Lùa vào K chuồng số dư)',
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên dương K. Hãy đếm số cặp chỉ số (i, j) thỏa mãn 1 ≤ i < j ≤ N sao cho tổng (aᵢ + aⱼ) chia hết cho K.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và K.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp LB10.INP).',
    outputFormat: 'Một số nguyên duy nhất là số cặp có tổng chia hết cho K.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ K ≤ 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5 3\n1 2 3 4 5',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    rem = [0] * k
    ans = 0
    for x in data[2 : 2 + n]:
        r = x % k
        need = (k - r) % k
        ans += rem[need]
        rem[r] += 1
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
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        long long r = ((x % k) + k) % k;
        long long need = (k - r) % k;
        ans += rem[need];
        rem[r]++;
    }
    cout << ans << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tổng (a[i] + a[j]) chia hết cho K khi và chỉ khi tổng hai số dư của chúng khi chia cho K bằng 0 hoặc bằng K.
- Do đó ta chỉ cần tạo đúng K chiếc chuồng rem[0..K-1] để đếm số lượng phần tử đã gặp có số dư r khi chia cho K!
- Khi gặp phần tử mới có số dư r, số dư cần ghép cặp với nó là need = (K - r) % K (với r = 0 thì need = 0, còn r > 0 thì need = K - r).

2. Các bước thực hiện
- Bước 1: Đọc N, K và khởi tạo mảng rem gồm K số 0, ans = 0.
- Bước 2: Với từng số x trong mảng:
  + Tính số dư không âm r = ((x % K) + K) % K.
  + Tính need = (K - r) % K.
  + Cộng rem[need] vào ans, sau đó tăng rem[r] += 1.
- Bước 3: In ra ans.

3. Minh họa trên ví dụ
- K = 3, mảng [1, 2, 3, 4, 5] → các số dư mod 3 lần lượt là [1, 2, 0, 1, 2].
- Các cặp hợp lệ: (1,2), (2,4), (1,5), (4,5) → tổng cộng 4 cặp!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N + K), bộ nhớ O(K).
- Lưu ý cực quan trọng trong C++: Khi x là số âm (ví dụ x = -1, K = 3), phép x % K ra -1! Bắt buộc viết ((x % K) + K) % K để số dư luôn nằm trong [0, K - 1].`,
    tests: [
      { orderIndex: 1, inputData: '5 3\n1 2 3 4 5\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 2\n2 4 6 8\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 1\n-5 7 0 9\n', expectedOutput: '6', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 4\n-1 1 -3 3 0\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 5\n5 10 15 2 3 8\n', expectedOutput: '5', isSample: false, weight: 1 },
    ],
  },
];
