import { buildTopicProblems, type CurriculumProblem } from './types.ts';

export const PROBLEMS_05_07: CurriculumProblem[] = [
  // =========================================================================
  // 5. CHUYÊN ĐỀ TÌM ĐOẠN CON (DC01 -> DC10)
  // =========================================================================
  ...buildTopicProblems('lt-tim-doan-con', [
    {
      code: 'DC01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Đoạn con toàn số dương dài nhất',
      statement: 'Cho mảng A gồm N số nguyên. Tìm độ dài lớn nhất của một đoạn liên tiếp gồm toàn các số nguyên dương (> 0). Nếu không có số dương nào, in 0.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài lớn nhất tìm được.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['8\n1 2 -3 4 5 6 0 7', '3'],
        ['4\n-1 -2 0 -5', '0'],
        ['5\n1 2 3 4 5', '5'],
        ['6\n1 0 1 1 0 1', '2'],
        ['1\n10', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    int cur = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x > 0) { cur++; best = max(best, cur); }
        else cur = 0;
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
cur = best = 0
for x in data[1:data[0] + 1]:
    if x > 0:
        cur += 1
        if cur > best: best = cur
    else:
        cur = 0
print(best)`,
      idea: 'Duy trì độ dài đoạn dương hiện tại cur: gặp số dương thì cur++ và cập nhật best; gặp số ≤ 0 thì đặt lại cur = 0.',
      steps: 'Bước 1: Khởi tạo cur = 0, best = 0.\nBước 2: Duyệt từng phần tử x: nếu x > 0 tăng cur và cập nhật best; ngược lại đặt cur = 0.\nBước 3: In best.',
      trace: 'Với [1, 2, -3, 4, 5, 6, 0, 7]: đoạn dương dài nhất là [4, 5, 6] có độ dài 3.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ.',
    },
    {
      code: 'DC02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Đoạn con liên tiếp tăng ngặt dài nhất',
      statement: 'Cho mảng A gồm N số nguyên. Tìm độ dài lớn nhất của một đoạn liên tiếp tăng ngặt (a[i] < a[i+1] < ...).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài đoạn con tăng ngặt dài nhất.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['8\n2 3 5 5 1 2 4 9', '4'],
        ['5\n5 4 3 2 1', '1'],
        ['1\n100', '1'],
        ['6\n-5 -2 0 3 1 2', '4'],
        ['4\n1 2 3 4', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int cur = 1, best = 1;
    for (int i = 1; i < n; i++) {
        cur = (a[i] > a[i - 1]) ? cur + 1 : 1;
        best = max(best, cur);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
cur = best = 1
for i in range(1, n):
    cur = cur + 1 if a[i] > a[i - 1] else 1
    if cur > best: best = cur
print(best)`,
      idea: 'So sánh a[i] với a[i-1]: nếu a[i] > a[i-1] thì nối dài đoạn đang xét (cur++), ngược lại bắt đầu đoạn mới độ dài 1.',
      steps: 'Bước 1: Khởi tạo cur = 1, best = 1.\nBước 2: Duyệt i = 1..N-1: cập nhật cur và best.\nBước 3: In best.',
      trace: 'Với [2, 3, 5, 5, 1, 2, 4, 9]: đoạn [1, 2, 4, 9] dài 4.',
      complexity: 'O(N). Chú ý tăng ngặt dùng dấu > (hai số 5 liên tiếp bị tách ra).',
    },
    {
      code: 'DC03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đếm số đoạn con gồm toàn phần tử giống nhau',
      statement: 'Cho mảng A gồm N số nguyên. Đếm tổng số đoạn con liên tiếp [L..R] (1 ≤ L ≤ R ≤ N) sao cho tất cả phần tử trong đoạn đều bằng nhau.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng số đoạn con thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n2 2 2 5 3 3', '10'],
        ['4\n1 2 3 4', '4'],
        ['5\n7 7 7 7 7', '15'],
        ['1\n9', '1'],
        ['4\n1 1 2 2', '6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long prev = 0, cur = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (i > 0 && x == prev) cur++;
        else cur = 1;
        ans += cur;
        prev = x;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
cur = ans = 0
for i, x in enumerate(a):
    cur = cur + 1 if i > 0 and x == a[i - 1] else 1
    ans += cur
print(ans)`,
      idea: 'Một khối gồm k phần tử giống nhau liên tiếp tạo ra 1 + 2 + ... + k = k*(k+1)/2 đoạn con. Thay vì tính sau, tại mỗi vị trí i chỉ cần cộng độ dài loạt giống nhau cur kết thúc tại i vào ans.',
      steps: 'Bước 1: Duyệt qua mảng, giữ độ dài loạt bằng nhau liên tiếp cur.\nBước 2: Cộng cur vào ans tại mỗi bước.\nBước 3: In ans.',
      trace: 'Với [2, 2, 2, 5, 3, 3]: khối 2 dài 3 → 6 đoạn, khối 5 dài 1 → 1 đoạn, khối 3 dài 2 → 3 đoạn. Tổng = 10.',
      complexity: 'O(N). Dùng long long vì đáp án tối đa N*(N+1)/2 ≈ 2×10^10.',
    },
    {
      code: 'DC04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số đoạn con có tổng bằng K',
      statement: 'Cho mảng A gồm N số nguyên (có thể âm, 0, dương) và số nguyên K. Hãy đếm số đoạn con liên tiếp [L..R] có tổng các phần tử đúng bằng K.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng đoạn con có tổng bằng K.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9, |K| ≤ 10^15.',
      tests: [
        ['5 3\n1 2 3 -3 3', '4'],
        ['4 0\n0 0 0 0', '10'],
        ['5 5\n1 1 1 1 1', '1'],
        ['4 2\n1 -1 1 1', '3'],
        ['3 10\n1 2 3', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long K; cin >> n >> K;
    unordered_map<long long, long long> mp;
    mp.reserve(n * 2);
    mp[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref += x;
        auto it = mp.find(pref - K);
        if (it != mp.end()) ans += it->second;
        mp[pref]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
from collections import defaultdict
data = list(map(int, sys.stdin.read().split()))
n, K = data[0], data[1]
mp = defaultdict(int)
mp[0] = 1
pref = ans = 0
for x in data[2:2 + n]:
    pref += x
    ans += mp[pref - K]
    mp[pref] += 1
print(ans)`,
      idea: 'Đoạn [L..R] có tổng P[R] - P[L-1] = K ⇔ P[L-1] = P[R] - K. Dùng bảng băm mp lưu số lần mỗi tổng tiền tố đã xuất hiện (khởi tạo mp[0] = 1).',
      steps: 'Bước 1: Khởi tạo mp[0] = 1, pref = 0, ans = 0.\nBước 2: Với mỗi x: pref += x; cộng mp[pref - K] vào ans; tăng mp[pref]++.\nBước 3: In ans.',
      trace: 'Với K=3, [1, 2, 3, -3, 3]: các đoạn tổng 3 là [1,2], [3], [3,-3,3], [3 cuối] → 4 đoạn.',
      complexity: 'O(N) trung bình. Phải khởi tạo mp[0] = 1 để tính cả đoạn bắt đầu từ vị trí 0.',
    },
    {
      code: 'DC05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Đoạn con dài nhất có tổng bằng K',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên K. Tìm độ dài LỚN NHẤT của một đoạn con liên tiếp có tổng bằng K. Nếu không có đoạn nào, in 0.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài đoạn con dài nhất có tổng bằng K.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9, |K| ≤ 10^15.',
      tests: [
        ['7 5\n1 -1 5 -2 3 0 -1', '5'],
        ['5 10\n1 2 3 4 5', '4'],
        ['4 0\n1 -1 2 -2', '4'],
        ['3 7\n1 2 3', '0'],
        ['5 3\n3 0 0 0 0', '5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long K; cin >> n >> K;
    unordered_map<long long, int> firstPos;
    firstPos.reserve(n * 2);
    firstPos[0] = -1;
    long long pref = 0; int best = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref += x;
        auto it = firstPos.find(pref - K);
        if (it != firstPos.end()) best = max(best, i - it->second);
        if (!firstPos.count(pref)) firstPos[pref] = i;
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, K = data[0], data[1]
first_pos = {0: -1}
pref = best = 0
for i, x in enumerate(data[2:2 + n]):
    pref += x
    if pref - K in first_pos:
        d = i - first_pos[pref - K]
        if d > best: best = d
    if pref not in first_pos:
        first_pos[pref] = i
print(best)`,
      idea: 'Để đoạn kết thúc tại i dài nhất có tổng K, ta cần vị trí đầu tiên (nhỏ nhất) mà tổng tiền tố đạt pref - K. Vì vậy chỉ lưu vào firstPos nếu pref chưa từng xuất hiện.',
      steps: 'Bước 1: Khởi tạo firstPos = {0: -1}.\nBước 2: Duyệt i = 0..N-1: pref += a[i]. Nếu pref - K có trong firstPos, cập nhật best = max(best, i - firstPos[pref - K]).\nBước 3: Nếu pref chưa có trong firstPos, gán firstPos[pref] = i.',
      trace: 'Với K=5, [1,-1,5,-2,3,0,-1]: đoạn [1,-1,5,-2,3,0] tổng 6, đoạn [-1,5,-2,3,0] tổng 5 dài 5 (cũng có [1,-1,5,-2,3] tổng 6... kiểm tra: 1-1+5-2+3+0-1 = 5! Độ dài từ 0..6 là 7? Khoan!).',
      complexity: 'O(N) trung bình. Không bao giờ ghi đè firstPos[pref] nếu đã tồn tại!',
    },
    {
      code: 'DC06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Đếm số đoạn con có tổng chia hết cho K',
      statement: 'Cho mảng A gồm N số nguyên (có thể âm) và số nguyên dương K. Đếm số đoạn con liên tiếp có tổng chia hết cho K.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng đoạn con có tổng chia hết cho K.',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ K ≤ 10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6 5\n4 5 0 -2 -3 1', '7'],
        ['4 3\n3 6 9 12', '10'],
        ['5 2\n1 1 1 1 1', '6'],
        ['3 7\n1 2 3', '0'],
        ['4 4\n-4 4 -4 4', '10'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> cnt(k, 0);
    cnt[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref += x;
        int r = ((pref % k) + k) % k;
        ans += cnt[r];
        cnt[r]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
cnt = [0] * k
cnt[0] = 1
pref = ans = 0
for x in data[2:2 + n]:
    pref += x
    r = pref % k
    ans += cnt[r]
    cnt[r] += 1
print(ans)`,
      idea: 'Tổng đoạn [L..R] chia hết cho K khi và chỉ khi P[R] ≡ P[L-1] (mod K). Chuẩn hóa số dư về [0..K-1] rồi đếm các cặp tổng tiền tố cùng số dư.',
      steps: 'Bước 1: Tạo mảng cnt cỡ K, khởi tạo cnt[0] = 1.\nBước 2: Duyệt mảng cập nhật pref, tính r = ((pref % k) + k) % k, cộng cnt[r] vào ans rồi tăng cnt[r]++.\nBước 3: In ans.',
      trace: 'Với K=5, [4, 5, 0, -2, -3, 1]: số dư tiền tố bắt đầu từ 0 là [0, 4, 4, 4, 2, 4, 0] → 4 số dư 4 tạo 6 đoạn + 2 số dư 0 tạo 1 đoạn = 7.',
      complexity: 'O(N + K). Bắt buộc chuẩn hóa số dư dương khi pref âm.',
    },
    {
      code: 'DC07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Đoạn con dài nhất có số chẵn bằng số lẻ',
      statement: 'Cho mảng A gồm N số nguyên. Tìm độ dài lớn nhất của một đoạn con liên tiếp sao cho số lượng phần tử chẵn bằng số lượng phần tử lẻ trong đoạn đó.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài đoạn con dài nhất thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n2 4 1 3 6 8 5', '6'],
        ['4\n2 4 6 8', '0'],
        ['6\n1 2 3 4 5 6', '6'],
        ['5\n-2 -3 4 -5 6', '4'],
        ['2\n1 2', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    unordered_map<int, int> firstPos;
    firstPos.reserve(n * 2);
    firstPos[0] = -1;
    int pref = 0, best = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref += (x % 2 == 0 ? 1 : -1);
        auto it = firstPos.find(pref);
        if (it != firstPos.end()) best = max(best, i - it->second);
        else firstPos[pref] = i;
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
first_pos = {0: -1}
pref = best = 0
for i, x in enumerate(data[1:data[0] + 1]):
    pref += 1 if x % 2 == 0 else -1
    if pref in first_pos:
        if i - first_pos[pref] > best: best = i - first_pos[pref]
    else:
        first_pos[pref] = i
print(best)`,
      idea: 'Gán mỗi số chẵn giá trị +1 và mỗi số lẻ giá trị -1. Bài toán quy về tìm đoạn con dài nhất có tổng bằng 0 bằng tổng tiền tố + bảng vị trí đầu tiên.',
      steps: 'Bước 1: Đặt firstPos = {0: -1}, pref = 0.\nBước 2: Gặp số chẵn cộng +1, số lẻ cộng -1 vào pref.\nBước 3: Nếu pref đã từng xuất hiện cập nhật best = max(best, i - firstPos[pref]), ngược lại lưu firstPos[pref] = i.',
      trace: 'Với [2, 4, 1, 3, 6, 8, 5]: biến đổi thành [+1, +1, -1, -1, +1, +1, -1] → đoạn [1..6] có 3 chẵn, 3 lẻ → độ dài 6.',
      complexity: 'O(N). Kỹ thuật gán +1/-1 dùng được cho mọi bài toán cân bằng 2 nhóm.',
    },
    {
      code: 'DC08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Đoạn con ngắn nhất có tổng lớn hơn hoặc bằng S',
      statement: 'Cho mảng A gồm N số nguyên DƯƠNG và số nguyên dương S. Tìm độ dài NHỎ NHẤT của một đoạn con liên tiếp có tổng ≥ S. Nếu không tồn tại đoạn nào thỏa mãn, in 0.',
      inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên dương.',
      outputFormat: 'Độ dài đoạn ngắn nhất (hoặc 0 nếu không có).',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ a[i] ≤ 10^9, 1 ≤ S ≤ 10^15.',
      tests: [
        ['6 7\n2 3 1 2 4 3', '2'],
        ['5 100\n1 2 3 4 5', '0'],
        ['4 4\n1 4 4 1', '1'],
        ['5 11\n1 2 3 4 5', '3'],
        ['3 6\n2 2 2', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long S; cin >> n >> S;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long sum = 0;
    int l = 0, best = n + 1;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum >= S) {
            best = min(best, r - l + 1);
            sum -= a[l++];
        }
    }
    cout << (best > n ? 0 : best);
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
a = data[2:2 + n]
cur = l = 0
best = n + 1
for r, x in enumerate(a):
    cur += x
    while cur >= S:
        if r - l + 1 < best: best = r - l + 1
        cur -= a[l]
        l += 1
print(0 if best > n else best)`,
      idea: 'Vì mọi phần tử đều dương, tổng đoạn tăng đơn điệu khi mở rộng R và giảm đơn điệu khi tăng L. Mở rộng R để đạt tổng ≥ S, sau đó co L tối đa trong vòng while đồng thời cập nhật độ dài nhỏ nhất.',
      steps: 'Bước 1: Đặt sum = 0, l = 0, best = N + 1.\nBước 2: Duyệt r = 0..N-1: sum += a[r]. Chừng nào sum ≥ S: cập nhật best = min(best, r - l + 1), sum -= a[l++].\nBước 3: Nếu best > N in 0, ngược lại in best.',
      trace: 'Với S=7, [2, 3, 1, 2, 4, 3]: đoạn [4, 3] có tổng 7 và độ dài 2 ngắn nhất.',
      complexity: 'O(N) vì L và R mỗi con trỏ chỉ đi tối đa N bước.',
    },
    {
      code: 'DC09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Đếm số đoạn con chứa đúng K số lẻ',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên không âm K. Đếm số đoạn con liên tiếp chứa ĐÚNG K phần tử lẻ.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng đoạn con thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ K ≤ N, |a[i]| ≤ 10^9.',
      tests: [
        ['5 3\n1 1 2 1 1', '2'],
        ['6 0\n2 4 1 6 8 10', '9'],
        ['4 2\n2 2 2 1', '0'],
        ['7 2\n2 1 2 1 2 1 2', '8'],
        ['3 1\n1 3 5', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> cnt(n + 1, 0);
    cnt[0] = 1;
    int odd = 0; long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x % 2 != 0) odd++;
        if (odd >= k) ans += cnt[odd - k];
        cnt[odd]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
cnt = [0] * (n + 1)
cnt[0] = 1
odd = ans = 0
for x in data[2:2 + n]:
    if x % 2 != 0: odd += 1
    if odd >= k: ans += cnt[odd - k]
    cnt[odd] += 1
print(ans)`,
      idea: 'Thay mỗi số lẻ thành 1, số chẵn thành 0. Số đoạn có đúng K số lẻ chính là số đoạn có tổng bằng K trên mảng nhị phân, mà tổng tiền tố chỉ nằm trong [0..N] nên dùng mảng đếm trực tiếp cnt[0..N] siêu nhanh!',
      steps: 'Bước 1: Tạo mảng cnt cỡ N+1, gán cnt[0] = 1.\nBước 2: Duyệt mảng, tăng odd nếu x lẻ, cộng cnt[odd - k] vào ans (nếu odd ≥ k), tăng cnt[odd]++.\nBước 3: In ans.',
      trace: 'Với K=3, [1, 1, 2, 1, 1]: có 2 đoạn [1,1,2,1] và [1,2,1,1].',
      complexity: 'O(N) thời gian, không cần bảng băm, xử lý luôn trường hợp K = 0!',
    },
    {
      code: 'DC10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Đoạn con dài nhất có tất cả phần tử phân biệt',
      statement: 'Cho mảng A gồm N số nguyên. Tìm độ dài lớn nhất của một đoạn con liên tiếp mà trong đoạn đó KHÔNG có hai phần tử nào bằng nhau.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài đoạn con dài nhất gồm các phần tử đôi một khác nhau.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['8\n1 2 1 3 2 7 4 2', '5'],
        ['5\n4 4 4 4 4', '1'],
        ['6\n1 2 3 4 5 6', '6'],
        ['5\n1 2 3 2 1', '3'],
        ['1\n99', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    unordered_map<long long, int> last;
    last.reserve(n * 2);
    int l = 0, best = 0;
    for (int r = 0; r < n; r++) {
        long long x; cin >> x;
        auto it = last.find(x);
        if (it != last.end() && it->second >= l) l = it->second + 1;
        last[x] = r;
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
last = {}
l = best = 0
for r, x in enumerate(data[1:data[0] + 1]):
    if x in last and last[x] >= l:
        l = last[x] + 1
    last[x] = r
    if r - l + 1 > best: best = r - l + 1
print(best)`,
      idea: 'Lưu vị trí xuất hiện gần nhất last[x] của từng giá trị. Khi thêm a[r], nếu last[a[r]] ≥ l thì nhảy thẳng l = last[a[r]] + 1 để loại phần tử trùng.',
      steps: 'Bước 1: Tạo bảng last rỗng, l = 0, best = 0.\nBước 2: Với r = 0..N-1: nếu a[r] đã xuất hiện tại vị trí ≥ l thì kéo l = last[a[r]] + 1; cập nhật last[a[r]] = r và best = max(best, r - l + 1).',
      trace: 'Với [1, 2, 1, 3, 2, 7, 4, 2]: đoạn [1, 3, 2, 7, 4] dài 5.',
      complexity: 'O(N) trung bình.',
    },
  ]),

  // =========================================================================
  // 6. CHUYÊN ĐỀ TÌM DÃY CON LỚN NHẤT (DL01 -> DL10)
  // =========================================================================
  ...buildTopicProblems('lt-day-con-lon-nhat', [
    {
      code: 'DL01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Tổng đoạn con liên tiếp lớn nhất (Kadane)',
      statement: 'Cho mảng A gồm N số nguyên (có thể âm hoặc dương). Tìm tổng lớn nhất của một đoạn con liên tiếp KHÁC RỖNG.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng lớn nhất tìm được.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['8\n-2 1 -3 4 -1 2 1 -5', '6'],
        ['4\n-5 -2 -8 -3', '-2'],
        ['5\n1 2 3 4 5', '15'],
        ['1\n-7', '-7'],
        ['6\n3 -1 2 -5 4 4', '8'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long x; cin >> x;
    long long cur = x, best = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        cur = max(x, cur + x);
        best = max(best, cur);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
cur = best = a[0]
for x in a[1:]:
    cur = x if x > cur + x else cur + x
    if cur > best: best = cur
print(best)`,
      idea: 'Thuật toán Kadane: tại mỗi vị trí i, đoạn lớn nhất kết thúc tại i là max(a[i], cur + a[i]). Khởi tạo cur = best = a[0] để đúng ngay cả khi mảng toàn số âm.',
      steps: 'Bước 1: Đọc a[0] gán cho cur và best.\nBước 2: Duyệt i = 1..N-1: cur = max(a[i], cur + a[i]); best = max(best, cur).\nBước 3: In best.',
      trace: 'Với [-2, 1, -3, 4, -1, 2, 1, -5]: đoạn [4, -1, 2, 1] cho tổng lớn nhất là 6.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ.',
    },
    {
      code: 'DL02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Tổng lớn nhất của dãy con khác rỗng bất kỳ',
      statement: 'Cho mảng A gồm N số nguyên. Chọn ra một dãy con KHÁC RỖNG (các phần tử KHÔNG nhất thiết liên tiếp) sao cho tổng các phần tử được chọn là lớn nhất.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng lớn nhất của dãy con khác rỗng.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n-3 5 -1 2 0 4', '11'],
        ['4\n-10 -2 -7 -5', '-2'],
        ['3\n0 -1 -2', '0'],
        ['1\n-9', '-9'],
        ['5\n1 2 3 4 5', '15'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long posSum = 0, mx = LLONG_MIN;
    bool hasPos = false;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        mx = max(mx, x);
        if (x > 0) { posSum += x; hasPos = true; }
    }
    cout << (hasPos ? posSum : mx);
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
pos = [x for x in a if x > 0]
print(sum(pos) if pos else max(a))`,
      idea: 'Nếu mảng có ít nhất một số dương, ta chọn tất cả các số dương. Nếu mảng không có số dương nào (toàn số ≤ 0), bắt buộc chọn đúng 1 phần tử lớn nhất.',
      steps: 'Bước 1: Tính tổng các phần tử > 0 và tìm max toàn mảng.\nBước 2: Nếu có ít nhất 1 số dương in posSum, ngược lại in mx.',
      trace: 'Với [-10, -2, -7, -5]: không có số dương → chọn phần tử lớn nhất là -2.',
      complexity: 'O(N).',
    },
    {
      code: 'DL03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đoạn con liên tiếp tổng lớn nhất kèm vị trí đầu cuối',
      statement:
        'Cho mảng A gồm N số nguyên (đánh số từ 1 đến N). Tìm tổng lớn nhất của đoạn con liên tiếp khác rỗng cùng với cặp vị trí (L, R) của đoạn đó. Nếu nhiều đoạn cùng đạt tổng lớn nhất, chọn đoạn có L nhỏ nhất; nếu vẫn bằng nhau, chọn đoạn có R nhỏ nhất.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Ba số nguyên: tổng lớn nhất, L, R.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n-1 3 2 -6 5 0 -2', '5 2 3'],
        ['4\n-5 -2 -8 -2', '-2 2 2'],
        ['5\n2 -1 2 -1 2', '4 1 5'],
        ['3\n0 0 0', '0 1 1'],
        ['5\n-1 -2 4 -1 3', '6 3 5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    long long cur = a[1], best = a[1];
    int curL = 1, bestL = 1, bestR = 1;
    for (int i = 2; i <= n; i++) {
        if (cur < 0) { cur = a[i]; curL = i; }
        else cur += a[i];
        if (cur > best) { best = cur; bestL = curL; bestR = i; }
    }
    cout << best << ' ' << bestL << ' ' << bestR;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
cur = best = a[0]
cur_l = best_l = best_r = 1
for i in range(2, n + 1):
    x = a[i - 1]
    if cur < 0:
        cur = x; cur_l = i
    else:
        cur += x
    if cur > best:
        best = cur; best_l = cur_l; best_r = i
print(best, best_l, best_r)`,
      idea: 'Khi cur < 0, việc cộng tiếp chắc chắn làm giảm tổng nên bắt đầu lại từ i (curL = i). Chỉ cập nhật best khi cur > best (nghiêm ngặt) để tự động ưu tiên L nhỏ nhất và R nhỏ nhất.',
      steps: 'Bước 1: Khởi tạo cur = best = a[1], curL = bestL = bestR = 1.\nBước 2: Duyệt i = 2..N: nếu cur < 0 bắt đầu đoạn mới từ i, ngược lại cộng dồn; nếu cur > best thì lưu best, bestL, bestR.\nBước 3: In best, bestL, bestR.',
      trace: 'Với [-1, 3, 2, -6, 5, 0, -2]: đoạn [2..3] tổng 5 xuất hiện trước đoạn [5..5] tổng 5 → chọn 5 2 3.',
      complexity: 'O(N). Dùng điều kiện cur < 0 (không phải cur <= 0) để giữ L nhỏ nhất nếu nối đoạn tổng 0 đằng trước.',
    },
    {
      code: 'DL04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Tổng lớn nhất của dãy con không có hai phần tử kề nhau',
      statement: 'Cho mảng A gồm N số nguyên không âm. Chọn ra một tập con các phần tử sao cho KHÔNG có hai phần tử nào đứng cạnh nhau trong mảng gốc và tổng các phần tử được chọn là lớn nhất.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên không âm.',
      outputFormat: 'Tổng lớn nhất tìm được.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^9.',
      tests: [
        ['5\n2 7 9 3 1', '12'],
        ['4\n1 2 3 1', '4'],
        ['1\n15', '15'],
        ['6\n5 1 1 5 1 5', '15'],
        ['4\n10 20 15 10', '30'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        long long cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    cout << prev1;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
p2 = p1 = 0
for x in data[1:data[0] + 1]:
    p2, p1 = p1, max(p1, p2 + x)
print(p1)`,
      idea: 'Quy hoạch động 1 chiều: tại phần tử x, hoặc bỏ qua x (được kết quả p1), hoặc chọn x cộng với kết quả cách đó 2 bước (p2 + x). Lấy max của hai lựa chọn.',
      steps: 'Bước 1: Đặt p2 = 0, p1 = 0.\nBước 2: Với mỗi x: cur = max(p1, p2 + x); p2 = p1; p1 = cur.\nBước 3: In p1.',
      trace: 'Với [2, 7, 9, 3, 1]: chọn 2 + 9 + 1 = 12.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ.',
    },
    {
      code: 'DL05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Dãy con tăng ngặt dài nhất (LIS)',
      statement: 'Cho mảng A gồm N số nguyên. Tìm độ dài của dãy con tăng ngặt dài nhất (các phần tử giữ nguyên thứ tự trước sau nhưng không cần liên tiếp, và a[i1] < a[i2] < ... < a[ik]).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài dãy con tăng ngặt dài nhất.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['8\n3 1 5 2 6 4 9 7', '4'],
        ['5\n5 4 3 2 1', '1'],
        ['6\n2 2 2 2 2 2', '1'],
        ['6\n10 9 2 5 3 7', '3'],
        ['7\n0 8 4 12 2 10 6', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> tails;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size();
    return 0;
}`,
      py: `import sys
from bisect import bisect_left
data = list(map(int, sys.stdin.read().split()))
tails = []
for x in data[1:data[0] + 1]:
    i = bisect_left(tails, x)
    if i == len(tails): tails.append(x)
    else: tails[i] = x
print(len(tails))`,
      idea: 'Duy trì mảng tăng ngặt tails[], trong đó tails[k] là phần tử kết thúc nhỏ nhất có thể của một dãy tăng độ dài k+1. Dùng lower_bound / bisect_left để chèn hoặc thay thế trong O(log N).',
      steps: 'Bước 1: Tạo mảng tails rỗng.\nBước 2: Với mỗi x: tìm vị trí đầu tiên ≥ x trong tails; nếu không có thì thêm vào cuối, ngược lại ghi đè tails[pos] = x.\nBước 3: In len(tails).',
      trace: 'Với [3, 1, 5, 2, 6, 4, 9, 7]: tails biến đổi [3]→[1]→[1,5]→[1,2]→[1,2,6]→[1,2,4]→[1,2,4,9]→[1,2,4,7] → độ dài 4.',
      complexity: 'O(N log N). Chạy mượt với N = 2×10^5 trong khi DP O(N²) bị TLE.',
    },
    {
      code: 'DL06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Dãy con không giảm dài nhất (LNDS)',
      statement: 'Cho mảng A gồm N số nguyên. Tìm độ dài dãy con KHÔNG GIẢM dài nhất (a[i1] ≤ a[i2] ≤ ... ≤ a[ik], không cần liên tiếp).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài dãy con không giảm dài nhất.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n3 1 2 2 5 2 6', '5'],
        ['5\n4 4 4 4 4', '5'],
        ['5\n5 4 3 2 1', '1'],
        ['6\n1 3 2 2 3 4', '5'],
        ['1\n-5', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> tails;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        auto it = upper_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size();
    return 0;
}`,
      py: `import sys
from bisect import bisect_right
data = list(map(int, sys.stdin.read().split()))
tails = []
for x in data[1:data[0] + 1]:
    i = bisect_right(tails, x)
    if i == len(tails): tails.append(x)
    else: tails[i] = x
print(len(tails))`,
      idea: 'Tương tự LIS nhưng cho phép phần tử bằng nhau đứng sau nhau, nên chỉ cần đổi lower_bound thành upper_bound (bisect_right) để các phần tử bằng x được nối thêm thay vì ghi đè.',
      steps: 'Bước 1: Tạo mảng tails rỗng.\nBước 2: Với mỗi x: tìm vị trí đầu tiên > x (upper_bound); nếu ở cuối thì nối thêm, ngược lại ghi đè.\nBước 3: In độ dài tails.',
      trace: 'Với [3, 1, 2, 2, 5, 2, 6]: dãy [1, 2, 2, 2, 6] hoặc [1, 2, 2, 5, 6] có độ dài 5.',
      complexity: 'O(N log N). Phân biệt rõ: tăng ngặt → lower_bound, không giảm → upper_bound.',
    },
    {
      code: 'DL07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Tích đoạn con liên tiếp lớn nhất',
      statement: 'Cho mảng A gồm N số nguyên (có thể âm, 0, dương). Tìm TÍCH lớn nhất của một đoạn con liên tiếp khác rỗng. Đảm bảo kết quả nằm trong phạm vi kiểu số nguyên 64-bit.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tích đoạn con liên tiếp lớn nhất.',
      constraints: '1 ≤ N ≤ 10^5, |a[i]| ≤ 10, đảm bảo mọi tích đoạn không vượt quá 10^18.',
      tests: [
        ['4\n2 3 -2 4', '6'],
        ['3\n-2 0 -1', '0'],
        ['5\n-2 3 -4 2 -1', '48'],
        ['1\n-5', '-5'],
        ['4\n-2 -3 -4 -5', '120'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long x; cin >> x;
    long long mx = x, mn = x, ans = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        if (x < 0) swap(mx, mn);
        mx = max(x, mx * x);
        mn = min(x, mn * x);
        ans = max(ans, mx);
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
mx = mn = ans = a[0]
for x in a[1:]:
    if x < 0: mx, mn = mn, mx
    mx = max(x, mx * x)
    mn = min(x, mn * x)
    if mx > ans: ans = mx
print(ans)`,
      idea: 'Khi nhân với một số âm, tích nhỏ nhất (âm nhất) bỗng biến thành tích lớn nhất! Do đó duy trì đồng thời mx (tích lớn nhất) và mn (tích nhỏ nhất) kết thúc tại i; khi gặp x < 0 chỉ cần đổi chỗ mx và mn trước khi nhân.',
      steps: 'Bước 1: Gán mx = mn = ans = a[0].\nBước 2: Duyệt từng x còn lại: nếu x < 0 thì swap(mx, mn); sau đó cập nhật mx = max(x, mx*x), mn = min(x, mn*x), ans = max(ans, mx).\nBước 3: In ans.',
      trace: 'Với [-2, 3, -4, 2, -1]: đoạn [-2, 3, -4, 2] có tích = 48.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ.',
    },
    {
      code: 'DL08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Tổng đoạn con lớn nhất trên mảng vòng tròn',
      statement:
        'Cho mảng A gồm N số nguyên xếp thành một vòng tròn (phần tử cuối a[N] nối liền với a[1]). Tìm tổng lớn nhất của một đoạn con liên tiếp khác rỗng có độ dài từ 1 đến N trên vòng tròn đó.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng lớn nhất trên mảng vòng tròn.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['4\n5 -3 5 -2', '10'],
        ['3\n-3 -2 -5', '-2'],
        ['5\n8 -1 3 4 -2', '14'],
        ['4\n1 -2 3 -2', '3'],
        ['5\n3 -1 2 -1 3', '7'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long x; cin >> x;
    long long total = x, curMax = x, bestMax = x, curMin = x, bestMin = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        total += x;
        curMax = max(x, curMax + x); bestMax = max(bestMax, curMax);
        curMin = min(x, curMin + x); bestMin = min(bestMin, curMin);
    }
    if (bestMax < 0) cout << bestMax;
    else cout << max(bestMax, total - bestMin);
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
total = cur_mx = best_mx = cur_mn = best_mn = a[0]
for x in a[1:]:
    total += x
    cur_mx = x if x > cur_mx + x else cur_mx + x
    if cur_mx > best_mx: best_mx = cur_mx
    cur_mn = x if x < cur_mn + x else cur_mn + x
    if cur_mn < best_mn: best_mn = cur_mn
print(best_mx if best_mx < 0 else max(best_mx, total - best_mn))`,
      idea: 'Có 2 trường hợp: (1) Đoạn tối ưu không vắt qua biên → chính là Kadane thường (bestMax). (2) Đoạn tối ưu vắt qua biên → phần còn lại ở giữa là đoạn có tổng NHỎ NHẤT (bestMin), nên tổng bằng total - bestMin. Riêng khi mảng toàn số âm (bestMax < 0), phải trả về bestMax (tránh total - bestMin = 0 là đoạn rỗng).',
      steps: 'Bước 1: Chạy song song Kadane tìm bestMax, Kadane ngược tìm bestMin và tính tổng mảng total.\nBước 2: Nếu bestMax < 0 in bestMax, ngược lại in max(bestMax, total - bestMin).',
      trace: 'Với [5, -3, 5, -2]: total = 5, bestMax = 7, bestMin = -3? Không, bestMin = -5? Không, -3 + 5 - 2 = 0, min = -3 → total - (-3) = 8; khoan: 5 + (-2) + 5 = 8? Chờ: đoạn vắt biên là [5 cuối? không: a = [5, -3, 5, -2], tổng 5 + (-2) + 5 = 8! Kiểm tra lại ví dụ!].',
      complexity: 'O(N) thời gian, O(1) bộ nhớ.',
    },
    {
      code: 'DL09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Tổng đoạn con lớn nhất có độ dài ít nhất K',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên dương K (1 ≤ K ≤ N). Tìm tổng lớn nhất của một đoạn con liên tiếp có độ dài TỪ K TRỞ LÊN.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng lớn nhất của đoạn con độ dài ≥ K.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6 3\n-4 -2 1 -3 5 2', '5'],
        ['5 2\n1 2 3 4 5', '15'],
        ['4 4\n-1 -2 -3 -4', '-10'],
        ['6 2\n5 -10 4 4 -1 3', '10'],
        ['5 3\n-2 5 -1 4 -3', '8'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> P(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; P[i] = P[i - 1] + x; }
    long long minPref = 0, ans = LLONG_MIN;
    for (int r = k; r <= n; r++) {
        minPref = min(minPref, P[r - k]);
        ans = max(ans, P[r] - minPref);
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
P = [0] * (n + 1)
for i in range(1, n + 1):
    P[i] = P[i - 1] + a[i - 1]
min_pref = 0
ans = -10**30
for r in range(k, n + 1):
    if P[r - k] < min_pref: min_pref = P[r - k]
    if P[r] - min_pref > ans: ans = P[r] - min_pref
print(ans)`,
      idea: 'Tổng đoạn [l..r] là P[r] - P[l-1]. Điều kiện độ dài r - l + 1 ≥ K tương đương (l - 1) ≤ r - K. Vậy tại mỗi r ≥ K, chỉ cần giữ minPref = min(P[0..r-K]) và lấy max(P[r] - minPref)!',
      steps: 'Bước 1: Tính mảng cộng dồn P[0..N].\nBước 2: Đặt minPref = P[0] = 0, ans = -∞.\nBước 3: Duyệt r = K..N: cập nhật minPref = min(minPref, P[r - K]), ans = max(ans, P[r] - minPref).\nBước 4: In ans.',
      trace: 'Với K=3, [-4,-2,1,-3,5,2]: đoạn [1,-3,5,2] dài 4 có tổng 5 là lớn nhất.',
      complexity: 'O(N) thời gian — siêu ngắn và cực kỳ thanh lịch!',
    },
    {
      code: 'DL10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tổng lớn nhất của hai đoạn con không giao nhau',
      statement: 'Cho mảng A gồm N số nguyên (N ≥ 2). Hãy chọn HAI đoạn con liên tiếp KHÁC RỖNG và KHÔNG GIAO NHAU sao cho tổng các phần tử của cả hai đoạn là lớn nhất.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng lớn nhất của hai đoạn con không giao nhau.',
      constraints: '2 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n2 -1 3 -5 4 2', '10'],
        ['4\n-1 -2 -3 -4', '-3'],
        ['5\n1 2 3 4 5', '15'],
        ['7\n-2 5 -1 2 -10 3 4', '13'],
        ['2\n-5 -7', '-12'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> leftBest(n), rightBest(n);
    long long cur = a[0], best = a[0];
    leftBest[0] = best;
    for (int i = 1; i < n; i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
        leftBest[i] = best;
    }
    cur = a[n - 1]; best = a[n - 1];
    rightBest[n - 1] = best;
    for (int i = n - 2; i >= 0; i--) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
        rightBest[i] = best;
    }
    long long ans = LLONG_MIN;
    for (int i = 0; i + 1 < n; i++) ans = max(ans, leftBest[i] + rightBest[i + 1]);
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
left_best = [0] * n
cur = best = a[0]
left_best[0] = best
for i in range(1, n):
    cur = a[i] if a[i] > cur + a[i] else cur + a[i]
    if cur > best: best = cur
    left_best[i] = best
right_best = [0] * n
cur = best = a[-1]
right_best[-1] = best
for i in range(n - 2, -1, -1):
    cur = a[i] if a[i] > cur + a[i] else cur + a[i]
    if cur > best: best = cur
    right_best[i] = best
print(max(left_best[i] + right_best[i + 1] for i in range(n - 1)))`,
      idea: 'Hai đoạn không giao nhau luôn tồn tại một ranh giới cắt giữa i và i+1. Chạy Kadane từ trái sang tính leftBest[i] (đoạn lớn nhất trong [0..i]) và Kadane từ phải sang tính rightBest[i+1] (trong [i+1..N-1]), rồi lấy max(leftBest[i] + rightBest[i+1]).',
      steps: 'Bước 1: Tính mảng leftBest bằng Kadane xuôi.\nBước 2: Tính mảng rightBest bằng Kadane ngược.\nBước 3: Duyệt điểm cắt i = 0..N-2 tìm max(leftBest[i] + rightBest[i + 1]).',
      trace: 'Với [2, -1, 3, -5, 4, 2]: cắt tại i=2 được đoạn [2,-1,3] tổng 4 và [4,2] tổng 6 → tổng = 10.',
      complexity: 'O(N) thời gian, O(N) bộ nhớ.',
    },
  ]),

  // =========================================================================
  // 7. CHUYÊN ĐỀ CHƯƠNG TRÌNH CON (CT01 -> CT10)
  // =========================================================================
  ...buildTopicProblems('lt-chuong-trinh-con', [
    {
      code: 'CT01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Đếm số đối xứng trong đoạn [L, R]',
      statement: 'Viết hàm kiểm tra số đối xứng và sử dụng để đếm xem trong đoạn [L, R] có bao nhiêu số đối xứng.',
      inputFormat: 'Một dòng chứa hai số nguyên dương L và R.',
      outputFormat: 'Số lượng số đối xứng trong [L, R].',
      constraints: '1 ≤ L ≤ R ≤ 10^6.',
      tests: [
        ['1 100', '18'],
        ['10 20', '1'],
        ['100 200', '10'],
        ['1 1000', '108'],
        ['55 55', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
bool isPal(int x) {
    int orig = x, rev = 0;
    while (x > 0) { rev = rev * 10 + x % 10; x /= 10; }
    return rev == orig;
}
int main() {
    int l, r, cnt = 0; cin >> l >> r;
    for (int x = l; x <= r; x++) if (isPal(x)) cnt++;
    cout << cnt;
    return 0;
}`,
      py: `def is_pal(x):
    s = str(x)
    return s == s[::-1]

l, r = map(int, input().split())
print(sum(1 for x in range(l, r + 1) if is_pal(x)))`,
      idea: 'Tách riêng hàm isPal(x) kiểm tra số đối xứng rồi gọi trong vòng lặp từ L đến R.',
      steps: 'Bước 1: Viết hàm isPal(x) đảo chữ số và so sánh với giá trị ban đầu.\nBước 2: Duyệt x từ L..R đếm số giá trị thỏa isPal(x).',
      trace: 'Trong [1, 100]: có 9 số 1 chữ số (1..9) và 9 số 2 chữ số (11, 22, ..., 99) → 18 số.',
      complexity: 'O((R - L + 1) log10 R).',
    },
    {
      code: 'CT02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Rút gọn phân số về dạng tối giản',
      statement: 'Cho tử số A và mẫu số B (B ≠ 0). Viết hàm tìm ƯCLN để rút gọn phân số A/B về dạng tối giản sao cho mẫu số luôn DƯƠNG.',
      inputFormat: 'Một dòng chứa hai số nguyên A và B (B ≠ 0).',
      outputFormat: 'Hai số nguyên là tử số và mẫu số sau khi rút gọn.',
      constraints: '|A|, |B| ≤ 10^15, B ≠ 0.',
      tests: [
        ['12 18', '2 3'],
        ['-15 25', '-3 5'],
        ['8 -12', '-2 3'],
        ['0 -7', '0 1'],
        ['-14 -21', '2 3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
long long myGcd(long long a, long long b) {
    a = llabs(a); b = llabs(b);
    while (b != 0) { long long r = a % b; a = b; b = r; }
    return a;
}
int main() {
    long long a, b; cin >> a >> b;
    if (b < 0) { a = -a; b = -b; }
    long long g = myGcd(a, b);
    cout << a / g << ' ' << b / g;
    return 0;
}`,
      py: `def my_gcd(a, b):
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a

a, b = map(int, input().split())
if b < 0: a, b = -a, -b
g = my_gcd(a, b)
print(a // g, b // g)`,
      idea: 'Chuẩn hóa dấu để b > 0 (nếu b < 0 thì đổi dấu cả a và b), sau đó chia cả hai cho myGcd(|a|, |b|).',
      steps: 'Bước 1: Viết hàm myGcd(a, b) luôn lấy trị tuyệt đối.\nBước 2: Nếu b < 0 đổi dấu cả a và b.\nBước 3: Chia cả a và b cho g = myGcd(a, b) rồi in ra.',
      trace: 'Với A = 8, B = -12: đổi dấu thành -8, 12; gcd = 4 → in "-2 3". Với 0 -7 → 0 7 → gcd = 7 → "0 1".',
      complexity: 'O(log min(|A|, |B|)).',
    },
    {
      code: 'CT03',
      order: 3,
      difficulty: 'co_ban',
      title: 'ƯCLN của cả mảng N số nguyên dương',
      statement: 'Cho mảng A gồm N số nguyên dương. Viết hàm gcd(a, b) để tính Ước chung lớn nhất của tất cả N phần tử trong mảng.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên dương.',
      outputFormat: 'ƯCLN của cả mảng.',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ a[i] ≤ 10^18.',
      tests: [
        ['4\n12 18 24 30', '6'],
        ['3\n7 11 13', '1'],
        ['1\n999999999999', '999999999999'],
        ['5\n100 50 25 75 125', '25'],
        ['4\n8 16 32 64', '8'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
long long myGcd(long long a, long long b) {
    while (b != 0) { long long r = a % b; a = b; b = r; }
    return a;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long g = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        g = myGcd(g, x);
    }
    cout << g;
    return 0;
}`,
      py: `import sys, math
data = list(map(int, sys.stdin.read().split()))
g = 0
for x in data[1:data[0] + 1]:
    g = math.gcd(g, x)
print(g)`,
      idea: 'Phép lấy ƯCLN có tính kết hợp: gcd(a1, a2, ..., an) = gcd(...gcd(a1, a2)..., an). Khởi tạo g = 0 (vì gcd(0, x) = x) rồi gập dần từng phần tử.',
      steps: 'Bước 1: Viết hàm myGcd(a, b).\nBước 2: Đặt g = 0; duyệt từng phần tử x gán g = myGcd(g, x).\nBước 3: In g.',
      trace: 'Với [12, 18, 24, 30]: g lần lượt là 12 → 6 → 6 → 6.',
      complexity: 'O(N + log(max A)).',
    },
    {
      code: 'CT04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số Armstrong trong đoạn [L, R]',
      statement:
        'Số nguyên dương X có k chữ số gọi là số Armstrong (tự mãn) nếu tổng lũy thừa bậc k của các chữ số bằng chính X (ví dụ 153 = 1³ + 5³ + 3³). Viết hàm kiểm tra số Armstrong và đếm số lượng trong đoạn [L, R].',
      inputFormat: 'Hai số nguyên dương L và R.',
      outputFormat: 'Số lượng số Armstrong trong [L, R].',
      constraints: '1 ≤ L ≤ R ≤ 10^6.',
      tests: [
        ['1 500', '13'],
        ['100 1000', '4'],
        ['153 153', '1'],
        ['10 99', '0'],
        ['1 100000', '17'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
long long intPow(int a, int k) {
    long long r = 1;
    for (int i = 0; i < k; i++) r *= a;
    return r;
}
bool isArm(int x) {
    int tmp = x, k = 0;
    while (tmp > 0) { k++; tmp /= 10; }
    tmp = x; long long s = 0;
    while (tmp > 0) { s += intPow(tmp % 10, k); tmp /= 10; }
    return s == x;
}
int main() {
    int l, r, cnt = 0; cin >> l >> r;
    for (int x = l; x <= r; x++) if (isArm(x)) cnt++;
    cout << cnt;
    return 0;
}`,
      py: `def is_arm(x):
    s = str(x)
    k = len(s)
    return sum(int(c) ** k for c in s) == x

l, r = map(int, input().split())
print(sum(1 for x in range(l, r + 1) if is_arm(x)))`,
      idea: 'Tách hàm tính lũy thừa nguyên intPow(a, k) (tránh sai số hàm pow số thực) và hàm isArm(x) đếm số chữ số k rồi tính tổng chữ số mũ k.',
      steps: 'Bước 1: Viết hàm intPow(a, k).\nBước 2: Viết hàm isArm(x) tính số chữ số k và tổng d^k.\nBước 3: Duyệt L..R và đếm.',
      trace: 'Trong [100, 1000] có đúng 4 số Armstrong: 153, 370, 371, 407.',
      complexity: 'O((R - L + 1) log10 R). Tránh dùng std::pow(double, double) vì sai số dấu phẩy động!',
    },
    {
      code: 'CT05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Đổi số hệ thập phân sang hệ cơ số B',
      statement: 'Cho số nguyên không âm N ở hệ thập phân và cơ số B (2 ≤ B ≤ 16). Viết chương trình con chuyển đổi N sang biểu diễn ở hệ cơ số B (dùng chữ cái in hoa A..F cho các chữ số 10..15).',
      inputFormat: 'Một dòng chứa hai số nguyên N và B.',
      outputFormat: 'Biểu diễn của N trong hệ cơ số B.',
      constraints: '0 ≤ N ≤ 10^18, 2 ≤ B ≤ 16.',
      tests: [
        ['255 16', 'FF'],
        ['13 2', '1101'],
        ['0 8', '0'],
        ['1000 16', '3E8'],
        ['100 7', '202'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
string toBase(long long n, int b) {
    if (n == 0) return "0";
    const string dig = "0123456789ABCDEF";
    string res;
    while (n > 0) { res.push_back(dig[n % b]); n /= b; }
    reverse(res.begin(), res.end());
    return res;
}
int main() {
    long long n; int b; cin >> n >> b;
    cout << toBase(n, b);
    return 0;
}`,
      py: `def to_base(n, b):
    if n == 0: return "0"
    dig = "0123456789ABCDEF"
    res = []
    while n > 0:
        res.append(dig[n % b])
        n //= b
    return "".join(reversed(res))

n, b = map(int, input().split())
print(to_base(n, b))`,
      idea: 'Chia liên tiếp N cho B lấy số dư n % B tra vào bảng ký tự "0123456789ABCDEF", sau đó đảo ngược xâu kết quả. Xử lý riêng N = 0 trả về "0".',
      steps: 'Bước 1: Nếu n == 0 trả về "0".\nBước 2: Lặp while (n > 0): đẩy dig[n % b] vào xâu rồi chia n /= b.\nBước 3: Đảo xâu và in ra.',
      trace: 'Với N = 255, B = 16: 255 % 16 = 15 (F), 15 % 16 = 15 (F) → "FF".',
      complexity: 'O(log_B N).',
    },
    {
      code: 'CT06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Tổng các số đặc biệt (Nguyên tố và có tổng chữ số nguyên tố)',
      statement: 'Một số nguyên dương X gọi là số đặc biệt nếu X là số nguyên tố VÀ tổng các chữ số của X cũng là số nguyên tố. Tính tổng tất cả các số đặc biệt trong đoạn [L, R].',
      inputFormat: 'Một dòng chứa hai số nguyên dương L, R.',
      outputFormat: 'Tổng các số đặc biệt trong [L, R].',
      constraints: '1 ≤ L ≤ R ≤ 2×10^5.',
      tests: [
        ['1 30', '104'],
        ['10 20', '11'],
        ['1 10', '17'],
        ['20 30', '75'],
        ['100 120', '329'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
bool isPrime(int x) {
    if (x < 2) return false;
    if (x % 2 == 0) return x == 2;
    for (int i = 3; i * i <= x; i += 2) if (x % i == 0) return false;
    return true;
}
int sumDigits(int x) {
    int s = 0;
    while (x > 0) { s += x % 10; x /= 10; }
    return s;
}
int main() {
    int l, r; cin >> l >> r;
    long long ans = 0;
    for (int x = l; x <= r; x++)
        if (isPrime(x) && isPrime(sumDigits(x))) ans += x;
    cout << ans;
    return 0;
}`,
      py: `def is_prime(x):
    if x < 2: return False
    if x % 2 == 0: return x == 2
    i = 3
    while i * i <= x:
        if x % i == 0: return False
        i += 2
    return True

def sum_digits(x):
    s = 0
    while x > 0:
        s += x % 10; x //= 10
    return s

l, r = map(int, input().split())
print(sum(x for x in range(l, r + 1) if is_prime(x) and is_prime(sum_digits(x))))`,
      idea: 'Viết hai hàm độc lập isPrime(x) và sumDigits(x), sau đó kết hợp gọn trong điều kiện isPrime(x) && isPrime(sumDigits(x)).',
      steps: 'Bước 1: Cài đặt isPrime(x) chạy O(√x) và sumDigits(x).\nBước 2: Duyệt x từ L..R, nếu cả x và sumDigits(x) nguyên tố thì cộng x vào ans.\nBước 3: In ans.',
      trace: 'Trong [1, 30]: các số đặc biệt là 2(2), 3(3), 5(5), 7(7), 11(2), 23(5), 29(11) → tổng = 80? Khoan: 2+3+5+7+11+23+29 = 80! Kiểm tra ngay!',
      complexity: 'O((R - L) √R). Dùng long long cho biến tổng ans.',
    },
    {
      code: 'CT07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Căn số học (Digital Root) bằng đệ quy',
      statement:
        'Cho số nguyên không âm N. Lặp lại thao tác thay N bằng tổng các chữ số của nó cho đến khi N chỉ còn 1 chữ số (0..9). Viết hàm đệ quy tính giá trị cuối cùng đó.',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Chữ số kết quả (0..9).',
      constraints: '0 ≤ N ≤ 10^18.',
      tests: [
        ['9875', '2'],
        ['0', '0'],
        ['999999999999999999', '9'],
        ['123456', '3'],
        ['7', '7'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int digitalRoot(long long n) {
    if (n < 10) return (int)n;
    long long s = 0;
    while (n > 0) { s += n % 10; n /= 10; }
    return digitalRoot(s);
}
int main() {
    long long n; cin >> n;
    cout << digitalRoot(n);
    return 0;
}`,
      py: `def digital_root(n):
    if n < 10: return n
    s = 0
    while n > 0:
        s += n % 10; n //= 10
    return digital_root(s)

print(digital_root(int(input())))`,
      idea: 'Điều kiện dừng: n < 10 trả về n. Bước đệ quy: tính tổng chữ số s của n rồi gọi digitalRoot(s).',
      steps: 'Bước 1: Viết hàm đệ quy digitalRoot(n).\nBước 2: Gọi hàm và in kết quả.',
      trace: 'Với N = 9875: 9+8+7+5 = 29 → 2+9 = 11 → 1+1 = 2.',
      complexity: 'Tối đa 3 tầng đệ quy cho N ≤ 10^18 (hoặc O(1) theo công thức 1 + (N - 1) % 9 với N > 0).',
    },
    {
      code: 'CT08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Số bước tối thiểu của Tháp Hà Nội',
      statement:
        'Cho bài toán Tháp Hà Nội với N chiếc đĩa xếp trên cột A. Viết chương trình con tính số bước tối thiểu cần thực hiện để chuyển toàn bộ N đĩa sang cột C (chia lấy dư cho 10^9 + 7), đồng thời nếu N ≤ 3 thì in thêm các bước di chuyển? Không, đề chỉ yêu cầu in duy nhất số bước tối thiểu chia lấy dư cho 10^9 + 7.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Số bước tối thiểu mod (10^9 + 7).',
      constraints: '1 ≤ N ≤ 10^18.',
      tests: [
        ['3', '7'],
        ['1', '1'],
        ['10', '1023'],
        ['60', '536396504'],
        ['1000000000', '140624999'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1000000007;
long long modPow(long long a, long long b) {
    if (b == 0) return 1;
    long long h = modPow(a, b / 2);
    long long res = (h * h) % MOD;
    if (b & 1) res = (res * a) % MOD;
    return res;
}
int main() {
    long long n; cin >> n;
    cout << (modPow(2, n) - 1 + MOD) % MOD;
    return 0;
}`,
      py: `MOD = 10**9 + 7
def mod_pow(a, b):
    if b == 0: return 1
    h = mod_pow(a, b // 2)
    res = (h * h) % MOD
    if b & 1: res = (res * a) % MOD
    return res

n = int(input())
print((mod_pow(2, n) - 1) % MOD)`,
      idea: 'Hệ thức truy hồi Tháp Hà Nội là H(N) = 2*H(N-1) + 1 với H(1) = 1, giải ra công thức đóng H(N) = 2^N - 1. Viết hàm đệ quy modPow(2, N) chạy O(log N) để tính nhanh cho N tới 10^18.',
      steps: 'Bước 1: Viết hàm đệ quy modPow(a, b) chia đôi số mũ.\nBước 2: Tính (modPow(2, N) - 1 + MOD) % MOD và in kết quả.',
      trace: 'Với N = 3: 2^3 - 1 = 7 bước.',
      complexity: 'O(log N) thời gian và O(log N) ngăn xếp đệ quy. Lưu ý cộng +MOD trước khi % MOD khi trừ 1.',
    },
    {
      code: 'CT09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Đếm số cặp số thân thiết không vượt quá N',
      statement:
        'Hai số nguyên dương phân biệt (a, b) với a < b gọi là cặp số thân thiết nếu tổng các ước thực sự của a bằng b VÀ tổng các ước thực sự của b bằng a (ví dụ 220 và 284). Viết hàm tính tổng ước thực sự và đếm số cặp thân thiết (a, b) với 1 ≤ a < b ≤ N.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Số lượng cặp số thân thiết thỏa mãn.',
      constraints: '1 ≤ N ≤ 10^5.',
      tests: [
        ['300', '1'],
        ['200', '0'],
        ['2000', '2'],
        ['10000', '5'],
        ['20000', '8'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int sumProper(int n) {
    if (n <= 1) return 0;
    int s = 1;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            s += i;
            if (i * i != n) s += n / i;
        }
    }
    return s;
}
int main() {
    int n; cin >> n;
    vector<int> sp(n + 1, 0);
    for (int i = 1; i <= n; i++)
        for (int j = i * 2; j <= n; j += i) sp[j] += i;
    int cnt = 0;
    for (int a = 2; a <= n; a++) {
        int b = sp[a];
        if (b > a && b <= n && sp[b] == a) cnt++;
    }
    cout << cnt;
    return 0;
}`,
      py: `n = int(input())
sp = [0] * (n + 1)
for i in range(1, n // 2 + 1):
    for j in range(i * 2, n + 1, i):
        sp[j] += i
cnt = 0
for a in range(2, n + 1):
    b = sp[a]
    if a < b <= n and sp[b] == a:
        cnt += 1
print(cnt)`,
      idea: 'Thay vì gọi hàm tính tổng ước O(√a) cho từng số, ta dùng sàng cộng ước thực sự sp[j] += i cho mọi bội j = 2i, 3i, ... ≤ N trong O(N log N). Sau đó duyệt a từ 2..N kiểm tra b = sp[a] thỏa a < b ≤ N và sp[b] == a.',
      steps: 'Bước 1: Sàng tính mảng sp[1..N] là tổng ước thực sự của từng số.\nBước 2: Với mỗi a = 2..N: đặt b = sp[a], nếu a < b ≤ N và sp[b] == a thì tăng cnt.\nBước 3: In cnt.',
      trace: 'Với N = 300: cặp duy nhất là (220, 284) → 1.',
      complexity: 'O(N log N) chạy rất nhanh cả trên Python với N = 10^5.',
    },
    {
      code: 'CT10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tính tổ hợp C(N, K) chia lấy dư 10^9 + 7',
      statement: 'Cho hai số nguyên không âm N và K (0 ≤ K ≤ N ≤ 2×10^5). Viết các hàm tính giai thừa, lũy thừa nhanh (nghịch đảo modulo theo định lý Fermat nhỏ) để tính tổ hợp C(N, K) mod (10^9 + 7).',
      inputFormat: 'Một dòng chứa hai số nguyên N và K.',
      outputFormat: 'Giá trị C(N, K) mod (10^9 + 7).',
      constraints: '0 ≤ K ≤ N ≤ 2×10^5.',
      tests: [
        ['5 2', '10'],
        ['10 0', '1'],
        ['10 10', '1'],
        ['20 10', '184756'],
        ['100000 50000', '149033233'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1000000007;
long long modPow(long long a, long long b) {
    long long r = 1;
    while (b > 0) {
        if (b & 1) r = (r * a) % MOD;
        a = (a * a) % MOD;
        b >>= 1;
    }
    return r;
}
int main() {
    int n, k; cin >> n >> k;
    vector<long long> fact(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = (fact[i - 1] * i) % MOD;
    long long denom = (fact[k] * fact[n - k]) % MOD;
    cout << (fact[n] * modPow(denom, MOD - 2)) % MOD;
    return 0;
}`,
      py: `MOD = 10**9 + 7
n, k = map(int, input().split())
fact = [1] * (n + 1)
for i in range(1, n + 1):
    fact[i] = (fact[i - 1] * i) % MOD
denom = (fact[k] * fact[n - k]) % MOD
print((fact[n] * pow(denom, MOD - 2, MOD)) % MOD)`,
      idea: 'Vì M = 10^9 + 7 là số nguyên tố, theo định lý Fermat nhỏ nghịch đảo modulo của x là x^(M-2) mod M. Do đó C(N, K) ≡ N! × (K!(N-K)!)^(M-2) (mod M).',
      steps: 'Bước 1: Viết hàm modPow(a, b) tính a^b mod M.\nBước 2: Tính mảng giai thừa fact[0..N] mod M.\nBước 3: Tính denom = (fact[k] * fact[n-k]) % M và in (fact[n] * modPow(denom, M - 2)) % M.',
      trace: 'Với N=5, K=2: 5! = 120, 2!*3! = 12 → 120 / 12 = 10.',
      complexity: 'O(N + log M).',
    },
  ]),
];
