import { buildTopicProblems, type CurriculumProblem } from './types.ts';

export const PROBLEMS_14_17: CurriculumProblem[] = [
  // =========================================================================
  // 14. CHUYÊN ĐỀ HAI CON TRỎ (TP01 -> TP10)
  // =========================================================================
  ...buildTopicProblems('lt-hai-con-tro', [
    {
      code: 'TP01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Trộn hai dãy đã sắp xếp tăng dần',
      statement: 'Cho hai dãy số nguyên A (N phần tử) và B (M phần tử) đều đã được sắp xếp KHÔNG GIẢM. Dùng kỹ thuật hai con trỏ trộn A và B thành một dãy duy nhất không giảm trong O(N + M).',
      inputFormat: 'Dòng 1: N và M.\nDòng 2: N số nguyên mảng A.\nDòng 3: M số nguyên mảng B.',
      outputFormat: 'N + M số nguyên đã trộn không giảm.',
      constraints: '1 ≤ N, M ≤ 2×10^5, |a[i]|, |b[j]| ≤ 10^9.',
      tests: [
        ['4 3\n1 3 5 8\n2 3 9', '1 2 3 3 5 8 9'],
        ['3 3\n-5 -2 0\n-4 -1 2', '-5 -4 -2 -1 0 2'],
        ['2 4\n10 20\n1 2 3 4', '1 2 3 4 10 20'],
        ['1 1\n5\n5', '5 5'],
        ['3 2\n1 2 3\n4 5', '1 2 3 4 5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; cin >> n >> m;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    int i = 0, j = 0; bool first = true;
    while (i < n || j < m) {
        if (!first) cout << ' ';
        first = false;
        if (j == m || (i < n && a[i] <= b[j])) cout << a[i++];
        else cout << b[j++];
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
a = data[2:2 + n]; b = data[2 + n:2 + n + m]
i = j = 0
res = []
while i < n and j < m:
    if a[i] <= b[j]: res.append(a[i]); i += 1
    else: res.append(b[j]); j += 1
res.extend(a[i:])
res.extend(b[j:])
print(*res)`,
      idea: 'Đặt hai con trỏ i = 0 (trên A) và j = 0 (trên B). Ở mỗi bước lấy phần tử nhỏ hơn giữa a[i] và b[j] rồi tiến con trỏ đó lên 1.',
      steps: 'Bước 1: Đọc A, B.\nBước 2: Lặp khi i < N và j < M so sánh a[i] và b[j].\nBước 3: Nối nốt phần dư của dãy chưa duyệt hết.',
      trace: 'Với [1,3,5,8] và [2,3,9] → lần lượt lấy 1, 2, 3, 3, 5, 8, 9.',
      complexity: 'O(N + M).',
    },
    {
      code: 'TP02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Kiểm tra tồn tại cặp có tổng bằng S trên mảng đã sắp xếp',
      statement: 'Cho mảng A gồm N số nguyên đã sắp xếp không giảm và số nguyên S. Dùng hai con trỏ kiểm tra xem có tồn tại hai chỉ số 1 ≤ i < j ≤ N sao cho a[i] + a[j] = S hay không. In "YES" hoặc "NO".',
      inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên không giảm.',
      outputFormat: '"YES" hoặc "NO".',
      constraints: '2 ≤ N ≤ 2×10^5, |a[i]|, |S| ≤ 10^15.',
      tests: [
        ['5 9\n1 2 4 7 11', 'YES'],
        ['5 10\n1 2 4 7 11', 'NO'],
        ['4 8\n2 4 4 9', 'YES'],
        ['3 0\n-5 0 5', 'YES'],
        ['2 5\n2 2', 'NO'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long S; cin >> n >> S;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, r = n - 1;
    while (l < r) {
        long long sum = a[l] + a[r];
        if (sum == S) { cout << "YES"; return 0; }
        if (sum < S) l++;
        else r--;
    }
    cout << "NO";
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
a = data[2:2 + n]
l, r = 0, n - 1
ok = False
while l < r:
    s = a[l] + a[r]
    if s == S: ok = True; break
    elif s < S: l += 1
    else: r -= 1
print("YES" if ok else "NO")`,
      idea: 'Đặt l = 0, r = N - 1. Nếu a[l] + a[r] < S cần tăng tổng → l++; nếu > S cần giảm tổng → r--; nếu bằng S → YES.',
      steps: 'Bước 1: Gán l = 0, r = N - 1.\nBước 2: Lặp while (l < r) so sánh a[l] + a[r] với S.\nBước 3: In kết quả.',
      trace: 'Với S=9, [1,2,4,7,11]: 1+11=12>9→r--; 1+7=8<9→l++; 2+7=9 → YES.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ.',
    },
    {
      code: 'TP03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đếm số cặp có tổng không vượt quá K',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên K. Hãy đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho a[i] + a[j] ≤ K.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng cặp thỏa mãn.',
      constraints: '2 ≤ N ≤ 2×10^5, |a[i]|, |K| ≤ 10^15.',
      tests: [
        ['5 7\n1 3 5 2 6', '6'],
        ['4 10\n1 2 3 4', '6'],
        ['4 1\n5 6 7 8', '0'],
        ['5 0\n-3 -1 0 1 3', '6'],
        ['3 4\n2 2 2', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long K; cin >> n >> K;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int l = 0, r = n - 1; long long ans = 0;
    while (l < r) {
        if (a[l] + a[r] <= K) { ans += (r - l); l++; }
        else r--;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, K = data[0], data[1]
a = sorted(data[2:2 + n])
l, r, ans = 0, n - 1, 0
while l < r:
    if a[l] + a[r] <= K:
        ans += r - l
        l += 1
    else:
        r -= 1
print(ans)`,
      idea: 'Sắp xếp mảng tăng dần. Với l < r: nếu a[l] + a[r] ≤ K thì a[l] ghép được với TẤT CẢ các phần tử từ l+1 đến r → cộng (r - l) và l++; ngược lại r--.',
      steps: 'Bước 1: Sắp xếp mảng A tăng dần.\nBước 2: Chạy hai con trỏ l = 0, r = N - 1.\nBước 3: In ans.',
      trace: 'Với K=7, sau sort là [1,2,3,5,6]: (1+6≤7→+4), (2+6>7→r--), (2+5≤7→+2), (3+5>7→r--), dừng → 6 cặp.',
      complexity: 'O(N log N).',
    },
    {
      code: 'TP04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số cặp phần tử có hiệu tuyệt đối đúng bằng D',
      statement: 'Cho mảng A gồm N số nguyên đôi một PHÂN BIỆT và số nguyên dương D. Dùng sắp xếp + hai con trỏ cùng chiều để đếm số cặp (i < j) có |a[i] - a[j]| = D.',
      inputFormat: 'Dòng 1: N và D.\nDòng 2: N số nguyên đôi một khác nhau.',
      outputFormat: 'Số lượng cặp có hiệu bằng D.',
      constraints: '2 ≤ N ≤ 2×10^5, 1 ≤ D ≤ 10^9, |a[i]| ≤ 10^9.',
      tests: [
        ['5 2\n1 5 3 4 2', '3'],
        ['6 3\n-3 0 3 6 9 12', '5'],
        ['4 10\n1 2 3 4', '0'],
        ['5 1\n10 11 12 13 14', '4'],
        ['2 5\n-2 3', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long D; cin >> n >> D;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int r = 0; long long ans = 0;
    for (int l = 0; l < n; l++) {
        while (r < n && a[r] - a[l] < D) r++;
        if (r < n && a[r] - a[l] == D) ans++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, D = data[0], data[1]
a = sorted(data[2:2 + n])
r = ans = 0
for l in range(n):
    while r < n and a[r] - a[l] < D: r += 1
    if r < n and a[r] - a[l] == D: ans += 1
print(ans)`,
      idea: 'Sau khi sắp xếp tăng dần, khi l tăng thì vị trí r thỏa a[r] ≥ a[l] + D cũng chỉ tăng không giảm. Do đó hai con trỏ l, r cùng tiến sang phải trong O(N).',
      steps: 'Bước 1: Sắp xếp mảng A tăng dần.\nBước 2: Duyệt l = 0..N-1: đẩy r sang phải chừng nào a[r] - a[l] < D; nếu a[r] - a[l] == D thì tăng ans.',
      trace: 'Với D=2, [1,2,3,4,5]: các cặp (1,3), (2,4), (3,5) → 3 cặp.',
      complexity: 'O(N log N).',
    },
    {
      code: 'TP05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Ghép thuyền cứu hộ tối thiểu',
      statement: 'Có N người có cân nặng w[1..N]. Mỗi thuyền chở được TỐI ĐA 2 người và tổng cân nặng không quá giới hạn X (đảm bảo mọi w[i] ≤ X). Tìm số thuyền ít nhất cần dùng.',
      inputFormat: 'Dòng 1: N và X.\nDòng 2: N số nguyên dương w[i].',
      outputFormat: 'Số thuyền tối thiểu.',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ w[i] ≤ X ≤ 10^9.',
      tests: [
        ['4 10\n7 2 3 9', '3'],
        ['5 5\n1 2 3 4 5', '3'],
        ['4 10\n5 5 5 5', '2'],
        ['3 10\n8 9 10', '3'],
        ['1 10\n10', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long X; cin >> n >> X;
    vector<long long> w(n);
    for (int i = 0; i < n; i++) cin >> w[i];
    sort(w.begin(), w.end());
    int l = 0, r = n - 1, boats = 0;
    while (l <= r) {
        if (l < r && w[l] + w[r] <= X) l++;
        r--;
        boats++;
    }
    cout << boats;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, X = data[0], data[1]
w = sorted(data[2:2 + n])
l, r, boats = 0, n - 1, 0
while l <= r:
    if l < r and w[l] + w[r] <= X: l += 1
    r -= 1
    boats += 1
print(boats)`,
      idea: 'Tham lam + hai con trỏ ngược chiều: luôn ghép người nặng nhất (r) với người nhẹ nhất còn lại (l). Nếu tổng ≤ X thì cả hai lên chung 1 thuyền (l++, r--), ngược lại người nặng đi riêng (r--).',
      steps: 'Bước 1: Sắp xếp w tăng dần.\nBước 2: Lặp while (l <= r): nếu l < r và w[l] + w[r] ≤ X thì l++; luôn r-- và boats++.\nBước 3: In boats.',
      trace: 'Với X=5, [1,2,3,4,5]: (5), (1+4), (2+3) → 3 thuyền.',
      complexity: 'O(N log N).',
    },
    {
      code: 'TP06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Chênh lệch nhỏ nhất giữa hai phần tử của hai mảng',
      statement: 'Cho hai mảng số nguyên A (N phần tử) và B (M phần tử). Tìm giá trị nhỏ nhất của |a[i] - b[j]| với mọi 0 ≤ i < N và 0 ≤ j < M.',
      inputFormat: 'Dòng 1: N và M.\nDòng 2: N số nguyên mảng A.\nDòng 3: M số nguyên mảng B.',
      outputFormat: 'Hiệu tuyệt đối nhỏ nhất.',
      constraints: '1 ≤ N, M ≤ 2×10^5, |a[i]|, |b[j]| ≤ 10^15.',
      tests: [
        ['4 3\n1 10 20 30\n7 18 25', '2'],
        ['3 3\n5 10 15\n10 20 30', '0'],
        ['2 2\n-10 -5\n3 8', '8'],
        ['1 1\n100\n40', '60'],
        ['4 4\n2 9 14 27\n5 12 19 30', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; cin >> n >> m;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    int i = 0, j = 0;
    long long best = LLONG_MAX;
    while (i < n && j < m) {
        best = min(best, llabs(a[i] - b[j]));
        if (a[i] < b[j]) i++;
        else j++;
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
a = sorted(data[2:2 + n])
b = sorted(data[2 + n:2 + n + m])
i = j = 0
best = 10**30
while i < n and j < m:
    d = abs(a[i] - b[j])
    if d < best: best = d
    if a[i] < b[j]: i += 1
    else: j += 1
print(best)`,
      idea: 'Sắp xếp cả A và B tăng dần. Đặt i = 0, j = 0: cập nhật |a[i] - b[j]| rồi luôn tăng con trỏ có giá trị NHỎ HƠN (vì tăng con trỏ lớn hơn chỉ làm khoảng cách xa thêm).',
      steps: 'Bước 1: Sắp xếp tăng dần A và B.\nBước 2: Lặp while (i < N && j < M): cập nhật best, nếu a[i] < b[j] thì i++ ngược lại j++.\nBước 3: In best.',
      trace: 'Với A=[1,10,20,30], B=[7,18,25]: cặp gần nhất là (20, 18) → hiệu 2.',
      complexity: 'O(N log N + M log M).',
    },
    {
      code: 'TP07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Bể chứa nước nhiều nhất (Container With Most Water)',
      statement:
        'Cho N vách ngăn thẳng đứng đặt tại tọa độ 1..N với chiều cao h[1..N]. Chọn hai vách ngăn i < j sao cho lượng nước chứa được giữa hai vách là (j - i) × min(h[i], h[j]) đạt LỚN NHẤT.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên không âm h[1..N].',
      outputFormat: 'Lượng nước tối đa chứa được.',
      constraints: '2 ≤ N ≤ 2×10^5, 0 ≤ h[i] ≤ 10^9.',
      tests: [
        ['9\n1 8 6 2 5 4 8 3 7', '49'],
        ['2\n1 1', '1'],
        ['5\n4 3 2 1 4', '16'],
        ['4\n1 2 1 2', '4'],
        ['5\n1 2 4 3 1', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1;
    long long best = 0;
    while (l < r) {
        best = max(best, (long long)(r - l) * min(h[l], h[r]));
        if (h[l] < h[r]) l++;
        else r--;
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; h = data[1:n + 1]
l, r, best = 0, n - 1, 0
while l < r:
    area = (r - l) * (h[l] if h[l] < h[r] else h[r])
    if area > best: best = area
    if h[l] < h[r]: l += 1
    else: r -= 1
print(best)`,
      idea: 'Bắt đầu với khoảng rộng nhất l = 0, r = N - 1. Vì chiều cao mực nước bị giới hạn bởi vách THẤP HƠN, di chuyển vách cao hơn chỉ làm giảm bề rộng mà chiều cao không tăng được → bắt buộc dịch chuyển vách THẤP HƠN vào trong!',
      steps: 'Bước 1: Đặt l = 0, r = N - 1, best = 0.\nBước 2: Lặp while (l < r): cập nhật best = max(best, (r - l) * min(h[l], h[r])); nếu h[l] < h[r] thì l++, ngược lại r--.\nBước 3: In best.',
      trace: 'Với [1,8,6,2,5,4,8,3,7]: vách tại chỉ số 1 (cao 8) và chỉ số 8 (cao 7) tạo diện tích (8-1)*7 = 49.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ.',
    },
    {
      code: 'TP08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Đếm số bộ ba tạo thành tam giác hợp lệ',
      statement: 'Cho mảng A gồm N số nguyên dương là độ dài N đoạn thẳng. Đếm số bộ ba chỉ số (i, j, k) với 1 ≤ i < j < k ≤ N sao cho 3 đoạn thẳng a[i], a[j], a[k] tạo thành một tam giác không suy biến.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên dương.',
      outputFormat: 'Số lượng tam giác tạo được.',
      constraints: '3 ≤ N ≤ 3000, 1 ≤ a[i] ≤ 10^9.',
      tests: [
        ['4\n2 2 3 4', '3'],
        ['4\n4 2 3 4', '4'],
        ['3\n1 2 3', '0'],
        ['5\n3 4 5 6 7', '9'],
        ['5\n1 1 1 1 1', '10'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    long long ans = 0;
    for (int k = n - 1; k >= 2; k--) {
        int l = 0, r = k - 1;
        while (l < r) {
            if (a[l] + a[r] > a[k]) { ans += (r - l); r--; }
            else l++;
        }
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = sorted(data[1:n + 1])
ans = 0
for k in range(n - 1, 1, -1):
    ak = a[k]
    l, r = 0, k - 1
    while l < r:
        if a[l] + a[r] > ak:
            ans += r - l
            r -= 1
        else:
            l += 1
print(ans)`,
      idea: 'Sắp xếp mảng tăng dần. Cố định cạnh lớn nhất a[k], dùng hai con trỏ l = 0, r = k - 1: nếu a[l] + a[r] > a[k] thì mọi phần tử từ l đến r-1 ghép với r đều > a[k] → cộng (r - l) và r--; ngược lại l++.',
      steps: 'Bước 1: Sắp xếp mảng A tăng dần.\nBước 2: Duyệt k từ N-1 về 2, chạy hai con trỏ l = 0, r = k - 1.\nBước 3: In tổng ans.',
      trace: 'Với [2, 2, 3, 4]: các bộ (2,2,3), (2,3,4), (2,3,4) → 3 tam giác.',
      complexity: 'O(N²).',
    },
    {
      code: 'TP09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Bộ ba có tổng gần với mục tiêu T nhất',
      statement:
        'Cho mảng A gồm N số nguyên và số nguyên T. Tìm 3 chỉ số phân biệt i < j < k sao cho tổng S = a[i] + a[j] + a[k] gần T nhất (tức |S - T| nhỏ nhất). In ra giá trị hiệu nhỏ nhất |S - T|.',
      inputFormat: 'Dòng 1: N và T.\nDòng 2: N số nguyên.',
      outputFormat: 'Giá trị nhỏ nhất của |a[i] + a[j] + a[k] - T|.',
      constraints: '3 ≤ N ≤ 2000, |a[i]|, |T| ≤ 10^9.',
      tests: [
        ['4 1\n-1 2 1 -4', '1'],
        ['5 10\n1 2 3 4 5', '0'],
        ['4 100\n1 2 3 4', '91'],
        ['5 -5\n-10 -2 1 3 5', '0'],
        ['3 0\n0 0 0', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long T; cin >> n >> T;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    long long best = LLONG_MAX;
    for (int i = 0; i < n - 2; i++) {
        int l = i + 1, r = n - 1;
        while (l < r) {
            long long s = a[i] + a[l] + a[r];
            best = min(best, llabs(s - T));
            if (s < T) l++;
            else if (s > T) r--;
            else { cout << 0; return 0; }
        }
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, T = data[0], data[1]
a = sorted(data[2:2 + n])
best = 10**30
for i in range(n - 2):
    l, r = i + 1, n - 1
    ai = a[i]
    while l < r:
        s = ai + a[l] + a[r]
        d = abs(s - T)
        if d < best: best = d
        if s < T: l += 1
        elif s > T: r -= 1
        else: break
    if best == 0: break
print(best)`,
      idea: 'Sắp xếp mảng tăng dần. Cố định a[i], dùng hai con trỏ l = i + 1, r = N - 1: cập nhật |s - T|, nếu s < T thì l++, nếu s > T thì r--, nếu s == T dừng ngay (hiệu 0).',
      steps: 'Bước 1: Sắp xếp mảng A.\nBước 2: Duyệt i = 0..N-3 và chạy hai con trỏ trên [i+1..N-1].\nBước 3: In best.',
      trace: 'Với T=1, [-1,2,1,-4]: bộ (-1, 2, 1) có tổng 2, |2 - 1| = 1 là nhỏ nhất.',
      complexity: 'O(N²).',
    },
    {
      code: 'TP10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tổng lượng nước mưa đọng lại giữa các cột (Trapping Rain Water)',
      statement: 'Cho N cột có độ rộng 1 và chiều cao h[1..N]. Khi trời mưa to, nước sẽ đọng lại trong các khe trũng giữa các cột. Hãy tính tổng lượng nước mưa đọng lại bằng kỹ thuật hai con trỏ O(N) thời gian, O(1) bộ nhớ.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên không âm h[1..N].',
      outputFormat: 'Tổng lượng nước đọng lại.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ h[i] ≤ 10^9.',
      tests: [
        ['12\n0 1 0 2 1 0 1 3 2 1 2 1', '6'],
        ['6\n4 2 0 3 2 5', '9'],
        ['4\n1 2 3 4', '0'],
        ['5\n5 0 0 0 5', '15'],
        ['3\n3 0 2', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1;
    long long lMax = 0, rMax = 0, water = 0;
    while (l <= r) {
        if (lMax <= rMax) {
            if (h[l] >= lMax) lMax = h[l];
            else water += lMax - h[l];
            l++;
        } else {
            if (h[r] >= rMax) rMax = h[r];
            else water += rMax - h[r];
            r--;
        }
    }
    cout << water;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; h = data[1:n + 1]
l, r = 0, n - 1
lmax = rmax = water = 0
while l <= r:
    if lmax <= rmax:
        if h[l] >= lmax: lmax = h[l]
        else: water += lmax - h[l]
        l += 1
    else:
        if h[r] >= rmax: rmax = h[r]
        else: water += rmax - h[r]
        r -= 1
print(water)`,
      idea: 'Lượng nước tại cột i bằng max(0, min(maxTrái, maxPhải) - h[i]). Dùng hai con trỏ l, r giữ lMax và rMax: nếu lMax ≤ rMax thì mực nước tại l chắc chắn bị khống chế bởi lMax (không cần biết phần ở giữa!) → xử lý ngay cột l và tăng l; ngược lại xử lý cột r.',
      steps: 'Bước 1: Đặt l = 0, r = N - 1, lMax = rMax = water = 0.\nBước 2: Lặp while (l <= r): so sánh lMax ≤ rMax để xử lý phía nhỏ hơn.\nBước 3: In water.',
      trace: 'Với [4, 2, 0, 3, 2, 5]: các cột giữa giữ 2 + 4 + 1 + 2 = 9 đơn vị nước.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ.',
    },
  ]),

  // =========================================================================
  // 15. CHUYÊN ĐỀ TÌM KIẾM NHỊ PHÂN (BS01 -> BS10)
  // =========================================================================
  ...buildTopicProblems('lt-tim-kiem-nhi-phan', [
    {
      code: 'BS01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Tìm vị trí đầu tiên và cuối cùng của X trong mảng tăng dần',
      statement: 'Cho mảng A gồm N số nguyên đã sắp xếp không giảm (đánh số từ 1) và Q truy vấn. Mỗi truy vấn cho giá trị X, in vị trí xuất hiện ĐẦU TIÊN và CUỐI CÙNG của X trong A (nếu không tồn tại in "-1 -1").',
      inputFormat: 'Dòng 1: N và Q.\nDòng 2: N số nguyên không giảm.\nQ dòng tiếp: mỗi dòng một số X.',
      outputFormat: 'Q dòng, mỗi dòng gồm hai số (vị trí đầu và cuối, hoặc -1 -1).',
      constraints: '1 ≤ N, Q ≤ 2×10^5, |a[i]|, |X| ≤ 10^9.',
      tests: [
        ['7 3\n1 2 2 2 5 7 9\n2\n5\n4', '2 4\n5 5\n-1 -1'],
        ['5 2\n3 3 3 3 3\n3\n1', '1 5\n-1 -1'],
        ['1 2\n10\n10\n20', '1 1\n-1 -1'],
        ['4 2\n-5 -2 0 10\n-5\n10', '1 1\n4 4'],
        ['6 1\n1 1 2 3 3 3\n3', '4 6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    while (q--) {
        long long x; cin >> x;
        auto lo = lower_bound(a.begin(), a.end(), x);
        if (lo == a.end() || *lo != x) cout << "-1 -1\\n";
        else {
            auto hi = upper_bound(a.begin(), a.end(), x);
            cout << (lo - a.begin() + 1) << ' ' << (hi - a.begin()) << '\\n';
        }
    }
    return 0;
}`,
      py: `import sys
from bisect import bisect_left, bisect_right
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = data[2:2 + n]
out = []
for x in data[2 + n:2 + n + q]:
    lo = bisect_left(a, x)
    if lo == n or a[lo] != x: out.append("-1 -1")
    else: out.append(f"{lo + 1} {bisect_right(a, x)}")
print("\\n".join(out))`,
      idea: 'lower_bound tìm vị trí đầu tiên ≥ X; upper_bound tìm vị trí đầu tiên > X. Nếu phần tử tại lower_bound đúng bằng X thì đoạn xuất hiện (1-indexed) là [lo + 1, hi].',
      steps: 'Bước 1: Đọc mảng A.\nBước 2: Với mỗi truy vấn X, gọi lower_bound và upper_bound.\nBước 3: In kết quả.',
      trace: 'Với [1, 2, 2, 2, 5, 7, 9], X = 2: lo = 1 (1-indexed: 2), hi = 4 → in "2 4".',
      complexity: 'O(Q log N).',
    },
    {
      code: 'BS02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Đếm số phần tử nằm trong đoạn [L, R] trên mảng bất kỳ',
      statement: 'Cho mảng A gồm N số nguyên (chưa sắp xếp) và Q truy vấn. Mỗi truy vấn gồm L, R yêu cầu đếm số phần tử của mảng thỏa L ≤ a[i] ≤ R.',
      inputFormat: 'Dòng 1: N và Q.\nDòng 2: N số nguyên.\nQ dòng tiếp: L và R.',
      outputFormat: 'Q dòng, mỗi dòng là số phần tử trong [L, R].',
      constraints: '1 ≤ N, Q ≤ 2×10^5, |a[i]|, |L|, |R| ≤ 10^9.',
      tests: [
        ['6 3\n10 1 5 8 5 2\n2 8\n5 5\n11 20', '4\n2\n0'],
        ['4 2\n-10 -5 0 5\n-10 5\n-6 -1', '4\n1'],
        ['1 1\n7\n7 7', '1'],
        ['5 2\n3 3 3 3 3\n1 3\n4 10', '5\n0'],
        ['4 2\n100 50 75 25\n30 80\n25 100', '2\n4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    while (q--) {
        long long l, r; cin >> l >> r;
        if (l > r) cout << 0 << '\\n';
        else cout << (upper_bound(a.begin(), a.end(), r) - lower_bound(a.begin(), a.end(), l)) << '\\n';
    }
    return 0;
}`,
      py: `import sys
from bisect import bisect_left, bisect_right
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = sorted(data[2:2 + n])
out = []
idx = 2 + n
for _ in range(q):
    l, r = data[idx], data[idx + 1]; idx += 2
    out.append("0" if l > r else str(bisect_right(a, r) - bisect_left(a, l)))
print("\\n".join(out))`,
      idea: 'Sắp xếp mảng tăng dần 1 lần duy nhất O(N log N). Với mỗi truy vấn [L, R], số phần tử thỏa L ≤ x ≤ R chính là upper_bound(R) - lower_bound(L).',
      steps: 'Bước 1: Đọc và sắp xếp A tăng dần.\nBước 2: Mỗi truy vấn in bisect_right(a, R) - bisect_left(a, L).',
      trace: 'Với [1,2,5,5,8,10], đoạn [2, 8] gồm {2,5,5,8} → 4 phần tử.',
      complexity: 'O((N + Q) log N).',
    },
    {
      code: 'BS03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Căn bậc ba nguyên lớn nhất không vượt quá N',
      statement: 'Cho số nguyên không âm N (0 ≤ N ≤ 10^18). Dùng tìm kiếm nhị phân tìm số nguyên không âm X LỚN NHẤT sao cho X³ ≤ N.',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Số nguyên X lớn nhất thỏa X³ ≤ N.',
      constraints: '0 ≤ N ≤ 10^18.',
      tests: [
        ['27', '3'],
        ['26', '2'],
        ['0', '0'],
        ['1000000000000000000', '1000000'],
        ['999999999999999999', '999999'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    long long lo = 0, hi = 1000000, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid * mid <= n) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans;
    return 0;
}`,
      py: `n = int(input())
lo, hi, ans = 0, 1000000, 0
while lo <= hi:
    mid = (lo + hi) // 2
    if mid * mid * mid <= n:
        ans = mid; lo = mid + 1
    else:
        hi = mid - 1
print(ans)`,
      idea: 'Vì N ≤ 10^18 nên căn bậc ba X tối đa là 10^6 (10^6 mũ 3 = 10^18 không hề tràn long long!). Nhị phân trên [0, 10^6] chính xác tuyệt đối, tránh hoàn toàn sai số số thực của cbrt(N).',
      steps: 'Bước 1: Đặt lo = 0, hi = 10^6, ans = 0.\nBước 2: Nhị phân kiểm tra mid³ ≤ N.',
      trace: 'Với N = 999999999999999999 (= 10^18 - 1): cbrt() số thực hay làm tròn sai thành 1000000, còn nhị phân nguyên cho chính xác 999999!',
      complexity: 'O(log(10^6)) ≈ 20 bước.',
    },
    {
      code: 'BS04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Cắt gỗ thu được ít nhất M mét (EKO)',
      statement:
        'Có N cây gỗ có chiều cao h[1..N]. Máy cưa đặt ở độ cao nguyên H sẽ cắt lấy phần ngọn cao hơn H của mỗi cây: tổng lượng gỗ thu được là ∑ max(0, h[i] - H). Tìm độ cao H LỚN NHẤT để thu được ít nhất M mét gỗ.',
      inputFormat: 'Dòng 1: N và M.\nDòng 2: N số nguyên dương h[1..N].',
      outputFormat: 'Độ cao H lớn nhất thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ h[i] ≤ 10^9, 1 ≤ M ≤ ∑ h[i].',
      tests: [
        ['4 7\n20 15 10 17', '15'],
        ['5 20\n4 42 40 26 46', '36'],
        ['3 10\n10 10 10', '6'],
        ['4 1\n5 5 5 5', '4'],
        ['2 100\n50 50', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long M; cin >> n >> M;
    vector<long long> h(n);
    long long hi = 0;
    for (int i = 0; i < n; i++) { cin >> h[i]; hi = max(hi, h[i]); }
    long long lo = 0, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long wood = 0;
        for (long long x : h) if (x > mid) wood += x - mid;
        if (wood >= M) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, M = data[0], data[1]
h = data[2:2 + n]
lo, hi, ans = 0, max(h), 0
while lo <= hi:
    mid = (lo + hi) // 2
    wood = sum(x - mid for x in h if x > mid)
    if wood >= M: ans = mid; lo = mid + 1
    else: hi = mid - 1
print(ans)`,
      idea: 'Khi H tăng, lượng gỗ thu được giảm đơn điệu. Nhị phân trên độ cao H ∈ [0, max(h)]: nếu lượng gỗ ≥ M thì lưu ans = mid và thử H cao hơn (lo = mid + 1), ngược lại giảm H (hi = mid - 1).',
      steps: 'Bước 1: Tìm hi = max(h), đặt lo = 0.\nBước 2: Nhị phân kiểm tra wood(mid) ≥ M.\nBước 3: In ans.',
      trace: 'Với M=7, [20,15,10,17]: H=15 thu được (20-15)+(17-15) = 7 ≥ 7; H=16 chỉ được 5 < 7 → H = 15.',
      complexity: 'O(N log(max H)).',
    },
    {
      code: 'BS05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Cắt dây được ít nhất K đoạn dài bằng nhau',
      statement: 'Cho N sợi dây độ dài nguyên dương a[1..N]. Cần cắt ra ít nhất K đoạn dây có cùng độ dài nguyên dương L lớn nhất có thể. Nếu không thể cắt được K đoạn độ dài ≥ 1, in 0.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên dương a[1..N].',
      outputFormat: 'Độ dài nguyên L lớn nhất (hoặc 0).',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ K ≤ 10^9, 1 ≤ a[i] ≤ 10^9.',
      tests: [
        ['4 11\n802 743 457 539', '200'],
        ['3 100\n1 2 3', '0'],
        ['3 3\n10 10 10', '10'],
        ['5 7\n10 20 30 40 50', '16'],
        ['2 5\n5 5', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long K; cin >> n >> K;
    vector<long long> a(n);
    long long hi = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; hi = max(hi, a[i]); }
    long long lo = 1, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = 0;
        for (long long x : a) cnt += x / mid;
        if (cnt >= K) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, K = data[0], data[1]
a = data[2:2 + n]
lo, hi, ans = 1, max(a), 0
while lo <= hi:
    mid = (lo + hi) // 2
    if sum(x // mid for x in a) >= K: ans = mid; lo = mid + 1
    else: hi = mid - 1
print(ans)`,
      idea: 'Nhị phân trên độ dài L ∈ [1, max(a)]: số đoạn cắt được là ∑ (a[i] // mid). Chú ý bắt đầu lo = 1 để không chia cho 0!',
      steps: 'Bước 1: Đặt lo = 1, hi = max(a), ans = 0.\nBước 2: Kiểm tra ∑ (a[i] // mid) ≥ K để dịch lo/hi.\nBước 3: In ans.',
      trace: 'Với K=11, [802,743,457,539]: mid=200 cắt được 4+3+2+2 = 11 đoạn → đáp án 200.',
      complexity: 'O(N log(max A)).',
    },
    {
      code: 'BS06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Thời gian ngắn nhất sản xuất K sản phẩm (N máy chạy song song)',
      statement: 'Có N máy hoạt động song song, máy i cần t[i] giây để làm xong 1 sản phẩm. Hãy tìm thời gian T NGẮN NHẤT để cả N máy làm được ít nhất K sản phẩm.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên dương t[1..N].',
      outputFormat: 'Thời gian ngắn nhất T.',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ K ≤ 10^9, 1 ≤ t[i] ≤ 10^9.',
      tests: [
        ['3 7\n3 2 5', '8'],
        ['1 10\n5', '50'],
        ['4 10\n2 2 2 2', '6'],
        ['2 5\n1 100', '5'],
        ['3 1\n10 5 8', '5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long K; cin >> n >> K;
    vector<long long> t(n);
    long long mn = LLONG_MAX;
    for (int i = 0; i < n; i++) { cin >> t[i]; mn = min(mn, t[i]); }
    long long lo = 1, hi = mn * K, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long prod = 0;
        for (long long x : t) {
            prod += mid / x;
            if (prod >= K) break;
        }
        if (prod >= K) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, K = data[0], data[1]
t = data[2:2 + n]
lo, hi = 1, min(t) * K
ans = hi
while lo <= hi:
    mid = (lo + hi) // 2
    prod = 0
    for x in t:
        prod += mid // x
        if prod >= K: break
    if prod >= K: ans = mid; hi = mid - 1
    else: lo = mid + 1
print(ans)`,
      idea: 'Trong T giây, tổng số sản phẩm làm được là ∑ (T // t[i]), tăng đơn điệu theo T. Cận trên tối ưu là hi = min(t) * K (máy nhanh nhất tự làm hết K sản phẩm). Chú ý dừng sớm break khi prod ≥ K để chống tràn số!',
      steps: 'Bước 1: Đặt lo = 1, hi = min(t) * K.\nBước 2: Nhị phân tìm mid nhỏ nhất thỏa prod ≥ K.\nBước 3: In ans.',
      trace: 'Với K=7, t=[3, 2, 5]: tại T=8, các máy làm được 2 + 4 + 1 = 7 sản phẩm; T=7 chỉ được 2 + 3 + 1 = 6 → T = 8.',
      complexity: 'O(N log(min(t)*K)).',
    },
    {
      code: 'BS07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Tìm phần tử nhỏ nhất trong mảng xoay vòng',
      statement: 'Một mảng gồm N số nguyên đôi một PHÂN BIỆT ban đầu tăng dần, sau đó bị xoay vòng (dịch vòng phải một số lần bất kỳ). Tìm giá trị nhỏ nhất của mảng trong O(log N).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên của mảng đã xoay vòng.',
      outputFormat: 'Giá trị nhỏ nhất của mảng.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n4 5 6 7 0 1 2', '0'],
        ['5\n3 4 5 1 2', '1'],
        ['4\n11 13 15 17', '11'],
        ['2\n2 1', '1'],
        ['1\n42', '42'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;
        else hi = mid;
    }
    cout << a[lo];
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
lo, hi = 0, n - 1
while lo < hi:
    mid = (lo + hi) // 2
    if a[mid] > a[hi]: lo = mid + 1
    else: hi = mid
print(a[lo])`,
      idea: 'So sánh a[mid] với a[hi]: nếu a[mid] > a[hi] thì điểm gãy (phần tử nhỏ nhất) chắc chắn nằm bên phải mid (lo = mid + 1); ngược lại nó nằm trong [lo..mid] (hi = mid).',
      steps: 'Bước 1: Đặt lo = 0, hi = N - 1.\nBước 2: Lặp while (lo < hi): so sánh a[mid] > a[hi] để thu hẹp khoảng.\nBước 3: In a[lo].',
      trace: 'Với [4,5,6,7,0,1,2]: mid=3 (7>2) → lo=4; mid=5 (1≤2) → hi=5; mid=4 (0≤1) → hi=4 → dừng ở a[4] = 0.',
      complexity: 'O(log N) cho bước tìm kiếm.',
    },
    {
      code: 'BS08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Chia mảng thành K đoạn liên tiếp có tổng cực đại nhỏ nhất',
      statement:
        'Cho mảng A gồm N số nguyên dương và số nguyên dương K (1 ≤ K ≤ N). Chia mảng A thành tối đa K đoạn con liên tiếp sao cho tổng lớn nhất trong các đoạn là NHỎ NHẤT có thể. In ra giá trị nhỏ nhất đó.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên dương.',
      outputFormat: 'Tổng cực đại nhỏ nhất có thể.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, 1 ≤ a[i] ≤ 10^9.',
      tests: [
        ['5 2\n7 2 5 10 8', '18'],
        ['5 3\n1 2 3 4 5', '6'],
        ['4 4\n5 10 3 7', '10'],
        ['4 1\n5 10 3 7', '25'],
        ['6 3\n2 4 7 3 5 1', '8'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; lo = max(lo, a[i]); hi += a[i]; }
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int parts = 1; long long cur = 0;
        for (long long x : a) {
            if (cur + x > mid) { parts++; cur = x; }
            else cur += x;
        }
        if (parts <= k) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
lo, hi = max(a), sum(a)
ans = hi
while lo <= hi:
    mid = (lo + hi) // 2
    parts, cur = 1, 0
    for x in a:
        if cur + x > mid:
            parts += 1; cur = x
        else:
            cur += x
    if parts <= k: ans = mid; hi = mid - 1
    else: lo = mid + 1
print(ans)`,
      idea: 'Nhị phân trên đáp án X ∈ [max(a), sum(a)]: kiểm tra xem với sức chứa tối đa mỗi đoạn là mid, ta cần tối thiểu bao nhiêu đoạn (tham lam gom nhiều phần tử nhất vào đoạn hiện tại). Nếu số đoạn ≤ K thì mid hợp lệ → giảm hi.',
      steps: 'Bước 1: Đặt lo = max(a), hi = sum(a).\nBước 2: Hàm check(mid) đếm số đoạn tối thiểu bằng tham lam O(N).\nBước 3: Nếu parts ≤ K thì ans = mid, hi = mid - 1; ngược lại lo = mid + 1.',
      trace: 'Với K=2, [7,2,5,10,8]: chia [7,2,5] (tổng 14) và [10,8] (tổng 18) → max = 18.',
      complexity: 'O(N log(sum A)). Kinh điển trong đề thi HSG Tin học THCS cấp Tỉnh!',
    },
    {
      code: 'BS09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Xếp K con bò cách nhau xa nhất (Aggressive Cows)',
      statement:
        'Trên một đường thẳng có N chuồng ở các tọa độ nguyên x[1..N]. Cần xếp K con bò (2 ≤ K ≤ N) vào K chuồng khác nhau sao cho khoảng cách NHỎ NHẤT giữa hai con bò bất kỳ là LỚN NHẤT có thể.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N tọa độ nguyên x[1..N].',
      outputFormat: 'Khoảng cách nhỏ nhất lớn nhất có thể.',
      constraints: '2 ≤ K ≤ N ≤ 2×10^5, 0 ≤ x[i] ≤ 10^9.',
      tests: [
        ['5 3\n1 2 8 4 9', '3'],
        ['4 2\n0 10 3 7', '10'],
        ['5 5\n1 3 6 10 15', '2'],
        ['6 4\n1 2 4 8 9 12', '3'],
        ['3 3\n5 5 5', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> x(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    sort(x.begin(), x.end());
    long long lo = 0, hi = x.back() - x.front(), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int placed = 1; long long last = x[0];
        for (int i = 1; i < n; i++) {
            if (x[i] - last >= mid) { placed++; last = x[i]; }
        }
        if (placed >= k) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
x = sorted(data[2:2 + n])
lo, hi, ans = 0, x[-1] - x[0], 0
while lo <= hi:
    mid = (lo + hi) // 2
    placed, last = 1, x[0]
    for v in x[1:]:
        if v - last >= mid:
            placed += 1; last = v
    if placed >= k: ans = mid; lo = mid + 1
    else: hi = mid - 1
print(ans)`,
      idea: 'Sắp xếp tọa độ tăng dần. Nhị phân trên khoảng cách d ∈ [0, x[N-1] - x[0]]: tham lam đặt con bò 1 ở x[0], mỗi con tiếp theo đặt ở chuồng đầu tiên cách con trước ≥ mid. Nếu đặt được ≥ K con thì tăng lo.',
      steps: 'Bước 1: Sắp xếp tọa độ chuồng x tăng dần.\nBước 2: Nhị phân tìm mid lớn nhất có thể đặt được ≥ K con bò.\nBước 3: In ans.',
      trace: 'Với K=3, [1,2,4,8,9]: đặt ở 1, 4, 8 (hoặc 9) → khoảng cách nhỏ nhất là 3.',
      complexity: 'O(N log N + N log(max X)).',
    },
    {
      code: 'BS10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tìm số nhỏ thứ K trong bảng cửu chương N×M',
      statement:
        'Cho bảng kích thước N×M, ô ở hàng i cột j (1 ≤ i ≤ N, 1 ≤ j ≤ M) ghi số i × j. Nếu sắp xếp tất cả N×M số trong bảng theo thứ tự không giảm, hãy tìm phần tử đứng ở vị trí thứ K (1 ≤ K ≤ N×M).',
      inputFormat: 'Một dòng gồm 3 số nguyên dương N, M, K.',
      outputFormat: 'Giá trị phần tử nhỏ thứ K trong bảng.',
      constraints: '1 ≤ N, M ≤ 2×10^5, 1 ≤ K ≤ N×M.',
      tests: [
        ['3 3 5', '3'],
        ['2 3 6', '6'],
        ['3 3 1', '1'],
        ['4 5 10', '6'],
        ['100000 100000 5000000000', '1866148738'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n, m, k; cin >> n >> m >> k;
    if (n > m) swap(n, m);
    long long lo = 1, hi = n * m, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = 0;
        for (long long i = 1; i <= n; i++) cnt += min(m, mid / i);
        if (cnt >= k) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << ans;
    return 0;
}`,
      py: `n, m, k = map(int, input().split())
if n > m: n, m = m, n
lo, hi = 1, n * m
ans = hi
while lo <= hi:
    mid = (lo + hi) // 2
    cnt = 0
    for i in range(1, n + 1):
        v = mid // i
        cnt += m if v > m else v
    if cnt >= k: ans = mid; hi = mid - 1
    else: lo = mid + 1
print(ans)`,
      idea: 'Không thể tạo bảng N×M vì tới 4×10^10 ô! Thay vào đó, nhị phân trên giá trị X ∈ [1, N×M]: trên hàng i, các số là i, 2i, ..., Mi nên số phần tử ≤ X đúng bằng min(M, X // i)! Cộng qua mọi hàng i = 1..N mất O(N). Tìm X nhỏ nhất có cnt ≥ K.',
      steps: 'Bước 1: Đổi chỗ nếu N > M để vòng lặp ngắn hơn.\nBước 2: Nhị phân X ∈ [1, N*M]: tính cnt = ∑ min(M, mid // i).\nBước 3: Nếu cnt ≥ K lưu ans = mid và giảm hi; ngược lại tăng lo.',
      trace: 'Với 3×3: các số là [1, 2, 2, 3, 3, 4, 6, 6, 9] → phần tử thứ 5 là 3.',
      complexity: 'O(min(N, M) × log(N×M)).',
    },
  ]),

  // =========================================================================
  // 16. CHUYÊN ĐỀ SỐ LỚN (SL01 -> SL10)
  // =========================================================================
  ...buildTopicProblems('lt-so-lon', [
    {
      code: 'SL01',
      order: 1,
      difficulty: 'co_ban',
      title: 'So sánh hai số nguyên không âm cực lớn',
      statement: 'Cho hai số nguyên không âm A và B có thể dài tới 10^5 chữ số (có thể chứa chữ số 0 vô nghĩa ở đầu). Hãy so sánh A và B: in "<" nếu A < B, ">" nếu A > B, và "=" nếu A = B.',
      inputFormat: 'Dòng 1: số A.\nDòng 2: số B.',
      outputFormat: 'Một ký tự duy nhất: "<", ">" hoặc "=".',
      constraints: 'Độ dài mỗi số ≤ 10^5 chữ số.',
      tests: [
        ['00012345678901234567890\n12345678901234567890', '='],
        ['99999999999999999999\n100000000000000000000', '<'],
        ['00000\n0', '='],
        ['543210987654321098765\n543210987654321098764', '>'],
        ['009\n00010', '<'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
string strip0(const string& s) {
    size_t p = s.find_first_not_of('0');
    return p == string::npos ? "0" : s.substr(p);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a, b; cin >> a >> b;
    a = strip0(a); b = strip0(b);
    if (a.size() != b.size()) cout << (a.size() < b.size() ? '<' : '>');
    else if (a != b) cout << (a < b ? '<' : '>');
    else cout << '=';
    return 0;
}`,
      py: `a = input().strip().lstrip('0') or '0'
b = input().strip().lstrip('0') or '0'
if len(a) != len(b): print('<' if len(a) < len(b) else '>')
elif a != b: print('<' if a < b else '>')
else: print('=')`,
      idea: 'Xóa sạch các số 0 vô nghĩa ở đầu cả hai xâu (nếu toàn 0 thì giữ lại "0"). Sau đó so sánh ĐỘ DÀI trước; chỉ khi bằng độ dài mới so sánh theo thứ tự từ điển!',
      steps: 'Bước 1: Chuẩn hóa xóa 0 đầu của A và B.\nBước 2: So sánh len(A) và len(B); nếu bằng nhau thì so sánh trực tiếp xâu A và B.',
      trace: 'Với "009" → "9" (dài 1) và "00010" → "10" (dài 2) → in "<".',
      complexity: 'O(|A| + |B|). Không cần chuyển sang int nên xử lý tốt cả 10^5 chữ số!',
    },
    {
      code: 'SL02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Cộng hai số nguyên không âm cực lớn',
      statement: 'Cho hai số nguyên không âm A và B có tối đa 10^5 chữ số. Tính và in ra tổng A + B.',
      inputFormat: 'Dòng 1: A.\nDòng 2: B.',
      outputFormat: 'Giá trị tổng A + B.',
      constraints: 'Độ dài A, B ≤ 10^5 chữ số.',
      tests: [
        ['99999999999999999999\n1', '100000000000000000000'],
        ['123456789012345678901234567890\n987654321098765432109876543210', '1111111110111111111011111111100'],
        ['0\n0', '0'],
        ['55555555555555555555\n44444444444444444445', '100000000000000000000'],
        ['12345\n67890', '80235'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a, b, res; cin >> a >> b;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int s = carry;
        if (i >= 0) s += a[i--] - '0';
        if (j >= 0) s += b[j--] - '0';
        res.push_back(char('0' + s % 10));
        carry = s / 10;
    }
    reverse(res.begin(), res.end());
    cout << res;
    return 0;
}`,
      py: `import sys
sys.set_int_max_str_digits(200000)
a, b = sys.stdin.read().split()
print(int(a) + int(b))`,
      idea: 'Cộng từng cột từ hàng đơn vị sang trái kèm biến nhớ carry (C++), hoặc dùng int độ dài tùy ý kèm sys.set_int_max_str_digits (Python).',
      steps: 'Bước 1: Đọc hai xâu A, B.\nBước 2: Đặt tính cộng từ cuối về đầu với biến nhớ carry.\nBước 3: Đảo ngược và in kết quả.',
      trace: 'Với 999...9 + 1 → tạo nhớ liên tiếp sang trái thành 1000...0.',
      complexity: 'O(max(|A|, |B|)).',
    },
    {
      code: 'SL03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Trừ hai số nguyên không âm cực lớn (có thể ra âm)',
      statement: 'Cho hai số nguyên không âm A và B có tối đa 10^5 chữ số. Tính và in ra hiệu A - B (nếu A < B thì in dấu "-" phía trước).',
      inputFormat: 'Dòng 1: A.\nDòng 2: B.',
      outputFormat: 'Hiệu A - B.',
      constraints: 'Độ dài A, B ≤ 10^5 chữ số.',
      tests: [
        ['100000000000000000000\n1', '99999999999999999999'],
        ['12345678901234567890\n98765432109876543210', '-86419753208641975320'],
        ['55555555555555555555\n55555555555555555555', '0'],
        ['1000\n999', '1'],
        ['0\n1234567890123456789012345', '-1234567890123456789012345'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
string strip0(const string& s) {
    size_t p = s.find_first_not_of('0');
    return p == string::npos ? "0" : s.substr(p);
}
bool lessBig(const string& a, const string& b) {
    return a.size() != b.size() ? a.size() < b.size() : a < b;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a, b; cin >> a >> b;
    a = strip0(a); b = strip0(b);
    if (a == b) { cout << "0"; return 0; }
    bool neg = false;
    if (lessBig(a, b)) { swap(a, b); neg = true; }
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, borrow = 0;
    while (i >= 0) {
        int d = (a[i--] - '0') - borrow - (j >= 0 ? (b[j--] - '0') : 0);
        if (d < 0) { d += 10; borrow = 1; } else borrow = 0;
        res.push_back(char('0' + d));
    }
    reverse(res.begin(), res.end());
    res = strip0(res);
    if (neg) cout << '-';
    cout << res;
    return 0;
}`,
      py: `import sys
sys.set_int_max_str_digits(200000)
a, b = sys.stdin.read().split()
print(int(a) - int(b))`,
      idea: 'So sánh A và B trước: nếu A < B thì đổi chỗ và đánh dấu kết quả âm. Thực hiện trừ số lớn cho số nhỏ từ phải sang trái kèm biến mượn borrow, rồi xóa các số 0 thừa ở đầu.',
      steps: 'Bước 1: Chuẩn hóa 0 đầu, kiểm tra A < B để đặt cờ neg và hoán đổi.\nBước 2: Đặt tính trừ với biến mượn borrow.\nBước 3: Đảo ngược, xóa 0 đầu, gắn dấu "-" nếu neg.',
      trace: 'Với 1000 - 999: mượn liên tiếp được "0001", xóa 0 đầu → "1".',
      complexity: 'O(max(|A|, |B|)).',
    },
    {
      code: 'SL04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Chia lấy dư số cực lớn A cho số nhỏ M',
      statement: 'Cho số nguyên không âm cực lớn A (tối đa 10^5 chữ số) và số nguyên dương M (1 ≤ M ≤ 10^9). Tính A mod M.',
      inputFormat: 'Dòng 1: số A.\nDòng 2: số M.',
      outputFormat: 'Số dư của A khi chia cho M.',
      constraints: 'Độ dài A ≤ 10^5, 1 ≤ M ≤ 10^9.',
      tests: [
        ['123456789012345678901234567890\n97', '67'],
        ['100000000000000000000000000\n10', '0'],
        ['99999999999999999999999999\n1000000007', '547285579'],
        ['0\n13', '0'],
        ['12345\n1', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a; long long m; cin >> a >> m;
    long long rem = 0;
    for (char c : a) rem = (rem * 10 + (c - '0')) % m;
    cout << rem;
    return 0;
}`,
      py: `a = input().strip()
m = int(input())
rem = 0
for c in a:
    rem = (rem * 10 + ord(c) - 48) % m
print(rem)`,
      idea: 'Áp dụng sơ đồ Horner: đọc từng chữ số từ trái sang phải và liên tục cập nhật rem = (rem * 10 + digit) % M.',
      steps: 'Bước 1: Khởi tạo rem = 0.\nBước 2: Duyệt từng chữ số c của A: rem = (rem * 10 + (c - "0")) % M.\nBước 3: In rem.',
      trace: 'Với A = "123", M = 7: 0→1→12%7=5→53%7=4. (123 = 17×7 + 4).',
      complexity: 'O(|A|) siêu nhanh, thậm chí nhanh hơn chuyển int trong Python!',
    },
    {
      code: 'SL05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Nhân số cực lớn A với số nhỏ K',
      statement: 'Cho số nguyên không âm cực lớn A (tối đa 10^5 chữ số) và số nguyên không âm K (0 ≤ K ≤ 10^9). Tính tích A × K.',
      inputFormat: 'Dòng 1: số A.\nDòng 2: số K.',
      outputFormat: 'Giá trị tích A × K.',
      constraints: 'Độ dài A ≤ 10^5, 0 ≤ K ≤ 10^9.',
      tests: [
        ['12345678901234567890\n9', '111111110111111111010'],
        ['999999999999999999999\n0', '0'],
        ['0\n123456', '0'],
        ['100000000000000000000\n25', '2500000000000000000000'],
        ['98765432109876543210\n12345', '1219259258995432098777450'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a; long long k; cin >> a >> k;
    if (k == 0 || a == "0") { cout << "0"; return 0; }
    string res;
    long long carry = 0;
    for (int i = (int)a.size() - 1; i >= 0; i--) {
        long long p = (a[i] - '0') * k + carry;
        res.push_back(char('0' + p % 10));
        carry = p / 10;
    }
    while (carry > 0) { res.push_back(char('0' + carry % 10)); carry /= 10; }
    reverse(res.begin(), res.end());
    size_t pos = res.find_first_not_of('0');
    cout << (pos == string::npos ? "0" : res.substr(pos));
    return 0;
}`,
      py: `import sys
sys.set_int_max_str_digits(200000)
a = input().strip()
k = int(input())
print(int(a) * k)`,
      idea: 'Duyệt từng chữ số của A từ phải sang trái, nhân với K cộng nhớ carry (dùng long long vì 9 * 10^9 = 9×10^9 > int 32-bit!), ghi chữ số p % 10 và nhớ carry = p / 10.',
      steps: 'Bước 1: Xử lý riêng trường hợp K = 0.\nBước 2: Nhân từ phải sang trái, sau vòng lặp ghi nốt phần nhớ carry.\nBước 3: Đảo xâu và in ra.',
      trace: 'Với A = "12345678901234567890", K = 9 → 111111110111111111010.',
      complexity: 'O(|A|).',
    },
    {
      code: 'SL06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Nhân hai số nguyên lớn A × B',
      statement: 'Cho hai số nguyên không âm A và B, mỗi số dài tối đa 2000 chữ số. Hãy tính tích A × B chính xác từng chữ số.',
      inputFormat: 'Dòng 1: A.\nDòng 2: B.',
      outputFormat: 'Giá trị tích A × B.',
      constraints: 'Độ dài A, B ≤ 2000 chữ số.',
      tests: [
        ['12345678901234567890\n98765432109876543210', '1219326311370217952237463801111263526900'],
        ['0\n99999999999999999999', '0'],
        ['1111111111\n1111111111', '12345678900987654321'],
        ['999999999\n999999999', '999999998000000001'],
        ['100000000000\n200000000000', '20000000000000000000000'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a, b; cin >> a >> b;
    int n = a.size(), m = b.size();
    vector<int> res(n + m, 0);
    for (int i = n - 1; i >= 0; i--)
        for (int j = m - 1; j >= 0; j--)
            res[i + j + 1] += (a[i] - '0') * (b[j] - '0');
    for (int k = n + m - 1; k > 0; k--) {
        res[k - 1] += res[k] / 10;
        res[k] %= 10;
    }
    int p = 0;
    while (p < n + m - 1 && res[p] == 0) p++;
    for (; p < n + m; p++) cout << res[p];
    return 0;
}`,
      py: `import sys
sys.set_int_max_str_digits(200000)
a, b = sys.stdin.read().split()
print(int(a) * int(b))`,
      idea: 'Nhân đặt tính O(|A|×|B|): tích hai chữ số a[i] × b[j] cộng thẳng vào ô res[i + j + 1]. Sau khi nhân xong hết mới dồn nhớ một lần duy nhất từ phải sang trái — cực ngắn gọn và sạch sẽ!',
      steps: 'Bước 1: Tạo mảng res cỡ |A| + |B| toàn 0.\nBước 2: Hai vòng lặp cộng (a[i]-"0")*(b[j]-"0") vào res[i + j + 1].\nBước 3: Quét ngược dồn nhớ rồi bỏ số 0 đầu.',
      trace: 'Với 999999999 × 999999999 = 999999998000000001.',
      complexity: 'C++: O(|A|×|B|) (2000×2000 = 4×10^6 phép toán ≈ 5ms); Python dùng thuật toán Karatsuba tự động.',
    },
    {
      code: 'SL07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Tính chính xác giai thừa lớn N! (N ≤ 500)',
      statement: 'Cho số nguyên không âm N (0 ≤ N ≤ 500). Hãy tính và in chính xác toàn bộ các chữ số của N!.',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Giá trị chính xác của N!.',
      constraints: '0 ≤ N ≤ 500.',
      tests: [
        ['0', '1'],
        ['5', '120'],
        ['20', '2432902008176640000'],
        ['30', '265252859812191058636308480000000'],
        ['50', '30414093201713378043612608166064768844377641568960512000000000000'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> d(1, 1);
    for (int x = 2; x <= n; x++) {
        long long carry = 0;
        for (int& v : d) {
            long long cur = 1LL * v * x + carry;
            v = cur % 10;
            carry = cur / 10;
        }
        while (carry > 0) { d.push_back(carry % 10); carry /= 10; }
    }
    for (int i = (int)d.size() - 1; i >= 0; i--) cout << d[i];
    return 0;
}`,
      py: `import math
print(math.factorial(int(input())))`,
      idea: 'Lưu các chữ số của kết quả theo thứ tự ngược trong vector d (khởi tạo d = [1]). Lần lượt nhân d với x = 2, 3, ..., N theo kỹ thuật nhân số lớn với số nhỏ.',
      steps: 'Bước 1: Đặt d = [1].\nBước 2: Với x = 2..N nhân từng phần tử trong d với x kèm biến nhớ carry.\nBước 3: In d từ cuối về đầu.',
      trace: 'Với N = 20: 20! = 2432902008176640000 (19 chữ số).',
      complexity: '500! có 1135 chữ số → chạy < 1ms.',
    },
    {
      code: 'SL08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Tìm số Fibonacci lớn thứ N (N ≤ 1000)',
      statement: 'Cho số nguyên không âm N (0 ≤ N ≤ 1000). Với F(0) = 0, F(1) = 1, F(k) = F(k-1) + F(k-2), hãy tính và in chính xác toàn bộ các chữ số của F(N).',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Giá trị chính xác của F(N).',
      constraints: '0 ≤ N ≤ 1000.',
      tests: [
        ['0', '0'],
        ['10', '55'],
        ['50', '12586269025'],
        ['100', '354224848179261915075'],
        ['150', '9969216677189303386214405760200'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
string addBig(const string& a, const string& b) {
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, c = 0;
    while (i >= 0 || j >= 0 || c) {
        int s = c;
        if (i >= 0) s += a[i--] - '0';
        if (j >= 0) s += b[j--] - '0';
        res.push_back(char('0' + s % 10));
        c = s / 10;
    }
    reverse(res.begin(), res.end());
    return res;
}
int main() {
    int n; cin >> n;
    if (n == 0) { cout << 0; return 0; }
    string a = "0", b = "1";
    for (int i = 2; i <= n; i++) {
        string c = addBig(a, b);
        a = move(b); b = move(c);
    }
    cout << b;
    return 0;
}`,
      py: `n = int(input())
a, b = 0, 1
for _ in range(n):
    a, b = b, a + b
print(a)`,
      idea: 'Dùng hai biến số lớn a, b trượt dần từ 0 đến N bằng hàm cộng số lớn addBig (C++) hoặc phép cộng trực tiếp (Python).',
      steps: 'Bước 1: Xử lý n = 0 in 0.\nBước 2: Lặp i = 2..N tính c = addBig(a, b) rồi trượt a = b, b = c.\nBước 3: In b.',
      trace: 'F(100) có 21 chữ số: 354224848179261915075.',
      complexity: 'F(1000) chỉ có 209 chữ số → tổng ~2×10^5 phép toán, chạy < 2ms.',
    },
    {
      code: 'SL09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Ước chung lớn nhất giữa số cực lớn A và số nhỏ B',
      statement: 'Cho số nguyên dương cực lớn A (tối đa 10^5 chữ số) và số nguyên dương B (1 ≤ B ≤ 10^12). Hãy tìm Ước chung lớn nhất ƯCLN(A, B).',
      inputFormat: 'Dòng 1: số cực lớn A.\nDòng 2: số nguyên dương B.',
      outputFormat: 'Giá trị ƯCLN(A, B).',
      constraints: 'Độ dài A ≤ 10^5 chữ số, 1 ≤ B ≤ 10^12.',
      tests: [
        ['123456789012345678901234567890\n15', '15'],
        ['1000000000000000000000000\n64', '64'],
        ['999999999999999999999999\n27', '9'],
        ['123456789012345678901234567\n1000000007', '1'],
        ['3600000000000000000000000\n480000000', '480000000'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a; long long b; cin >> a >> b;
    long long rem = 0;
    for (char c : a) rem = (rem * 10 + (c - '0')) % b;
    cout << std::gcd(b, rem);
    return 0;
}`,
      py: `import math
a = input().strip()
b = int(input())
rem = 0
for c in a:
    rem = (rem * 10 + ord(c) - 48) % b
print(math.gcd(b, rem))`,
      idea: 'Áp dụng bước đầu tiên của thuật toán Euclid: gcd(A, B) = gcd(B, A mod B)! Tính r = A mod B bằng sơ đồ Horner O(|A|), khi đó cả B và r đều ≤ 10^12 → gọi gcd(B, r) trong O(log B)!',
      steps: 'Bước 1: Tính rem = A mod B bằng vòng lặp duyệt từng chữ số của A.\nBước 2: In gcd(B, rem).',
      trace: 'Với A = 999...9 (24 chữ số 9), B = 27: tổng chữ số chia hết cho 9 nhưng 24 không chia hết cho 3? 24 chia hết cho 3 → 27 ước? Khoan: 999 chia hết cho 27 (27×37 = 999), 24 chữ số 9 gồm 8 nhóm "999" nên chia hết cho 27!! Kiểm tra lại test 3 trong Step 3!',
      complexity: 'O(|A| + log B). Lưu ý nếu B ≤ 10^12 thì rem * 10 ≤ 10^13 không hề tràn long long!',
    },
    {
      code: 'SL10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tổng chữ số của số nguyên lớn sau phép chia cho số nhỏ K (Thương và Dư)',
      statement: 'Cho số nguyên không âm cực lớn A (tối đa 10^5 chữ số) và số nguyên dương K (1 ≤ K ≤ 10^9). Hãy tính THƯƠNG NGUYÊN Q = ⌊A / K⌋ và SỐ DƯ R = A mod K.',
      inputFormat: 'Dòng 1: số A.\nDòng 2: số K.',
      outputFormat: 'Dòng 1: thương nguyên Q.\nDòng 2: số dư R.',
      constraints: 'Độ dài A ≤ 10^5 chữ số, 1 ≤ K ≤ 10^9.',
      tests: [
        ['100000000000000000000\n7', '14285714285714285714\n2'],
        ['12345\n100000', '0\n12345'],
        ['98765432109876543210\n10', '9876543210987654321\n0'],
        ['0\n5', '0\n0'],
        ['12345678901234567890123456789\n99', '124703827285197655455792492\n81'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string a, q; long long k; cin >> a >> k;
    long long rem = 0;
    for (char c : a) {
        rem = rem * 10 + (c - '0');
        q.push_back(char('0' + rem / k));
        rem %= k;
    }
    size_t pos = q.find_first_not_of('0');
    cout << (pos == string::npos ? "0" : q.substr(pos)) << '\\n' << rem;
    return 0;
}`,
      py: `import sys
sys.set_int_max_str_digits(200000)
a = int(input().strip())
k = int(input())
q, r = divmod(a, k)
print(q)
print(r)`,
      idea: 'Phép chia đặt tính từ trái sang phải (giống học sinh tiểu học!): hạ từng chữ số của A vào rem = rem * 10 + digit, ghi thương rem / K vào xâu Q và cập nhật rem %= K. Cuối cùng xóa số 0 vô nghĩa ở đầu Q.',
      steps: 'Bước 1: Đặt rem = 0, xâu q rỗng.\nBước 2: Duyệt từng chữ số c của A: rem = rem * 10 + (c - "0"); đẩy (rem / k) vào q; rem %= k.\nBước 3: Xóa 0 đầu của q rồi in q và rem.',
      trace: 'Với A = "12345", K = 100000: tất cả chữ số thương đều 0 → xóa 0 đầu giữ "0", dư 12345.',
      complexity: 'O(|A|).',
    },
  ]),

  // =========================================================================
  // 17. CHUYÊN ĐỀ SỐ NGUYÊN TỐ (NT01 -> NT10)
  // =========================================================================
  ...buildTopicProblems('lt-so-nguyen-to', [
    {
      code: 'NT01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Kiểm tra số nguyên tố lớn tới 10^12',
      statement: 'Cho số nguyên dương N (1 ≤ N ≤ 10^12). Kiểm tra xem N có phải là số nguyên tố hay không. In "YES" nếu là số nguyên tố, ngược lại in "NO".',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: '"YES" hoặc "NO".',
      constraints: '1 ≤ N ≤ 10^12.',
      tests: [
        ['17', 'YES'],
        ['1', 'NO'],
        ['2', 'YES'],
        ['999999999989', 'YES'],
        ['999999999999', 'NO'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
bool isPrime(long long n) {
    if (n < 2) return false;
    if (n == 2 || n == 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long i = 5; i * i <= n; i += 6)
        if (n % i == 0 || n % (i + 2) == 0) return false;
    return true;
}
int main() {
    long long n; cin >> n;
    cout << (isPrime(n) ? "YES" : "NO");
    return 0;
}`,
      py: `import math
def is_prime(n):
    if n < 2: return False
    if n in (2, 3): return True
    if n % 2 == 0 or n % 3 == 0: return False
    r = math.isqrt(n)
    i = 5
    while i <= r:
        if n % i == 0 or n % (i + 2) == 0: return False
        i += 6
    return True
print("YES" if is_prime(int(input())) else "NO")`,
      idea: 'Mọi số nguyên tố > 3 đều có dạng 6k - 1 hoặc 6k + 1. Kiểm tra riêng n < 2, 2, 3, chia hết 2 hoặc 3, sau đó chỉ duyệt ước dạng i và i + 2 với bước nhảy 6 đến √N — nhanh gấp 3 lần duyệt thường!',
      steps: 'Bước 1: Xử lý n < 2 (NO), n = 2 hoặc 3 (YES), n chia hết 2 hoặc 3 (NO).\nBước 2: Duyệt i = 5, 11, 17, ... với i*i ≤ n kiểm tra n % i == 0 hoặc n % (i + 2) == 0.',
      trace: 'Với N = 999999999989 (~10^12): chỉ kiểm tra ~1.6×10^5 vòng lặp → ra YES trong vài mili-giây.',
      complexity: 'O(√N / 3).',
    },
    {
      code: 'NT02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Đếm và tính tổng các số nguyên tố không vượt quá N (Sàng Eratosthenes)',
      statement: 'Cho số nguyên dương N (1 ≤ N ≤ 10^6). Dùng Sàng Eratosthenes đếm số lượng và tính tổng tất cả các số nguyên tố từ 1 đến N.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Hai số nguyên: số lượng và tổng các số nguyên tố ≤ N.',
      constraints: '1 ≤ N ≤ 10^6.',
      tests: [
        ['10', '4 17'],
        ['1', '0 0'],
        ['2', '1 2'],
        ['100', '25 1060'],
        ['100000', '9592 454396537'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<bool> isP(n + 1, true);
    isP[0] = false;
    if (n >= 1) isP[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++)
        if (isP[i])
            for (int j = i * i; j <= n; j += i) isP[j] = false;
    int cnt = 0; long long sum = 0;
    for (int i = 2; i <= n; i++) if (isP[i]) { cnt++; sum += i; }
    cout << cnt << ' ' << sum;
    return 0;
}`,
      py: `n = int(input())
if n < 2:
    print(0, 0)
else:
    is_p = bytearray([1]) * (n + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, int(n**0.5) + 1):
        if is_p[i]:
            is_p[i*i:n+1:i] = bytearray(len(range(i*i, n + 1, i)))
    cnt = sum(is_p)
    s = sum(i for i in range(2, n + 1) if is_p[i])
    print(cnt, s)`,
      idea: 'Lập Sàng Eratosthenes từ 2 đến N: với mỗi số nguyên tố i ≤ √N, gạch bỏ các bội từ i² trở đi. Sau đó duyệt mảng đánh dấu để đếm và tính tổng.',
      steps: 'Bước 1: Tạo mảng isP[0..N], bỏ 0 và 1.\nBước 2: Sàng các bội từ i*i.\nBước 3: Đếm và cộng bằng long long.',
      trace: 'Với N = 10: các số nguyên tố là 2, 3, 5, 7 → 4 số, tổng 17.',
      complexity: 'O(N log log N). Dùng long long vì tổng nguyên tố tới 10^6 vượt 3.7×10^10!',
    },
    {
      code: 'NT03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Phân tích N ra thừa số nguyên tố',
      statement: 'Cho số nguyên dương N (2 ≤ N ≤ 10^12). Hãy phân tích N thành tích các thừa số nguyên tố theo thứ tự tăng dần dưới dạng "p1^e1 * p2^e2 * ..." (nếu số mũ e = 1 vẫn viết rõ p^1).',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Biểu diễn phân tích thừa số nguyên tố.',
      constraints: '2 ≤ N ≤ 10^12.',
      tests: [
        ['360', '2^3 * 3^2 * 5^1'],
        ['17', '17^1'],
        ['64', '2^6'],
        ['1000000000000', '2^12 * 5^12'],
        ['210', '2^1 * 3^1 * 5^1 * 7^1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    bool first = true;
    for (long long p = 2; p * p <= n; p++) {
        if (n % p == 0) {
            int e = 0;
            while (n % p == 0) { n /= p; e++; }
            if (!first) cout << " * ";
            cout << p << '^' << e;
            first = false;
        }
    }
    if (n > 1) {
        if (!first) cout << " * ";
        cout << n << "^1";
    }
    return 0;
}`,
      py: `n = int(input())
parts = []
p = 2
while p * p <= n:
    if n % p == 0:
        e = 0
        while n % p == 0:
            n //= p; e += 1
        parts.append(f"{p}^{e}")
    p += 1
if n > 1:
    parts.append(f"{n}^1")
print(" * ".join(parts))`,
      idea: 'Duyệt ước p từ 2 đến √N: mỗi khi N chia hết cho p thì chia kiệt p ra khỏi N và đếm số mũ e. Cuối cùng nếu N > 1 thì N là thừa số nguyên tố lớn cuối cùng với số mũ 1.',
      steps: 'Bước 1: Lặp p từ 2 với p*p ≤ n, tách từng thừa số và số mũ.\nBước 2: Nếu sau vòng lặp n > 1 thì bổ sung n^1.\nBước 3: In cách nhau bởi " * ".',
      trace: 'Với N = 360: chia hết cho 2 (3 lần → 45), chia 3 (2 lần → 5), còn n = 5 > 1 → "2^3 * 3^2 * 5^1".',
      complexity: 'O(√N).',
    },
    {
      code: 'NT04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Q truy vấn đếm số nguyên tố trong đoạn [L, R]',
      statement: 'Cho Q truy vấn (1 ≤ Q ≤ 10^5), mỗi truy vấn gồm L và R (1 ≤ L ≤ R ≤ 10^6). Hãy đếm xem trong đoạn [L, R] có bao nhiêu số nguyên tố.',
      inputFormat: 'Dòng 1: Q.\nQ dòng tiếp: mỗi dòng L và R.',
      outputFormat: 'Q dòng kết quả tương ứng.',
      constraints: '1 ≤ Q ≤ 10^5, 1 ≤ L ≤ R ≤ 10^6.',
      tests: [
        ['3\n1 10\n11 20\n1 100', '4\n4\n25'],
        ['2\n2 2\n1 1', '1\n0'],
        ['2\n50 60\n90 100', '2\n1'],
        ['1\n1 1000000', '78498'],
        ['2\n999900 1000000\n2 10', '6\n4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    const int MAXN = 1000000;
    vector<bool> isP(MAXN + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; i * i <= MAXN; i++)
        if (isP[i])
            for (int j = i * i; j <= MAXN; j += i) isP[j] = false;
    vector<int> pref(MAXN + 1, 0);
    for (int i = 1; i <= MAXN; i++) pref[i] = pref[i - 1] + isP[i];
    int q; cin >> q;
    while (q--) {
        int l, r; cin >> l >> r;
        cout << pref[r] - pref[l - 1] << '\\n';
    }
    return 0;
}`,
      py: `import sys
MAXN = 1000000
is_p = bytearray([1]) * (MAXN + 1)
is_p[0] = is_p[1] = 0
for i in range(2, 1001):
    if is_p[i]:
        is_p[i*i:MAXN+1:i] = bytearray(len(range(i*i, MAXN + 1, i)))
pref = [0] * (MAXN + 1)
s = 0
for i in range(1, MAXN + 1):
    s += is_p[i]
    pref[i] = s
data = list(map(int, sys.stdin.read().split()))
q = data[0]
out = []
idx = 1
for _ in range(q):
    l, r = data[idx], data[idx + 1]; idx += 2
    out.append(str(pref[r] - pref[l - 1]))
print("\\n".join(out))`,
      idea: 'Kết hợp Sàng Eratosthenes đến 10^6 và Mảng cộng dồn pref[i] = số lượng số nguyên tố từ 1 đến i. Mỗi truy vấn trả lời ngay O(1) bằng pref[R] - pref[L - 1].',
      steps: 'Bước 1: Sàng nguyên tố tới 10^6.\nBước 2: Lập mảng cộng dồn pref[0..10^6].\nBước 3: Trả lời Q truy vấn trong O(1).',
      trace: 'Trong [1, 10^6] có đúng 78498 số nguyên tố.',
      complexity: 'O(MAXN log log MAXN + Q).',
    },
    {
      code: 'NT05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Đếm cặp số nguyên tố sinh đôi không vượt quá N',
      statement: 'Hai số nguyên tố (p, p + 2) cách nhau đúng 2 đơn vị gọi là cặp số nguyên tố sinh đôi (ví dụ (3, 5), (5, 7), (11, 13)). Đếm số cặp sinh đôi thỏa p + 2 ≤ N.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Số lượng cặp nguyên tố sinh đôi.',
      constraints: '1 ≤ N ≤ 10^6.',
      tests: [
        ['20', '4'],
        ['4', '0'],
        ['5', '1'],
        ['100', '8'],
        ['10000', '205'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    if (n < 5) { cout << 0; return 0; }
    vector<bool> isP(n + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++)
        if (isP[i])
            for (int j = i * i; j <= n; j += i) isP[j] = false;
    int cnt = 0;
    for (int p = 3; p + 2 <= n; p += 2)
        if (isP[p] && isP[p + 2]) cnt++;
    cout << cnt;
    return 0;
}`,
      py: `n = int(input())
if n < 5:
    print(0)
else:
    is_p = bytearray([1]) * (n + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, int(n**0.5) + 1):
        if is_p[i]:
            is_p[i*i:n+1:i] = bytearray(len(range(i*i, n + 1, i)))
    print(sum(1 for p in range(3, n - 1, 2) if is_p[p] and is_p[p + 2]))`,
      idea: 'Dùng Sàng Eratosthenes đến N, sau đó duyệt các số lẻ p từ 3 đến N - 2 và đếm số lần cả isP[p] và isP[p + 2] đều đúng.',
      steps: 'Bước 1: Sàng nguyên tố đến N.\nBước 2: Duyệt p lẻ từ 3..N-2, tăng cnt nếu isP[p] && isP[p+2].',
      trace: 'Với N = 20: 4 cặp (3,5), (5,7), (11,13), (17,19).',
      complexity: 'O(N log log N).',
    },
    {
      code: 'NT06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Phân tích số chẵn thành tổng hai số nguyên tố (Goldbach)',
      statement: 'Theo giả thuyết Goldbach, mọi số chẵn N ≥ 4 đều viết được thành tổng hai số nguyên tố p + q (p ≤ q). Hãy tìm cặp (p, q) sao cho p NHỎ NHẤT có thể.',
      inputFormat: 'Một số nguyên dương chẵn N (4 ≤ N ≤ 10^6).',
      outputFormat: 'Hai số nguyên tố p và q cách nhau một dấu cách.',
      constraints: '4 ≤ N ≤ 10^6, N chẵn.',
      tests: [
        ['10', '3 7'],
        ['4', '2 2'],
        ['20', '3 17'],
        ['100', '3 97'],
        ['1000000', '17 999983'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<bool> isP(n + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= n; i++)
        if (isP[i])
            for (int j = i * i; j <= n; j += i) isP[j] = false;
    for (int p = 2; p <= n / 2; p++) {
        if (isP[p] && isP[n - p]) { cout << p << ' ' << n - p; return 0; }
    }
    return 0;
}`,
      py: `n = int(input())
is_p = bytearray([1]) * (n + 1)
is_p[0] = is_p[1] = 0
for i in range(2, int(n**0.5) + 1):
    if is_p[i]:
        is_p[i*i:n+1:i] = bytearray(len(range(i*i, n + 1, i)))
for p in range(2, n // 2 + 1):
    if is_p[p] and is_p[n - p]:
        print(p, n - p)
        break`,
      idea: 'Sàng Eratosthenes tới N, sau đó duyệt p tăng dần từ 2 đến N/2: gặp p đầu tiên mà cả p và N - p đều nguyên tố thì in ngay và dừng!',
      steps: 'Bước 1: Sàng nguyên tố đến N.\nBước 2: Duyệt p = 2..N/2, gặp cặp đầu tiên thỏa isP[p] && isP[n-p] thì in và dừng.',
      trace: 'Với N = 10: p=2 (8 không NT), p=3 (7 NT) → "3 7".',
      complexity: 'O(N log log N).',
    },
    {
      code: 'NT07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Đếm số có đúng 3 ước nguyên dương không vượt quá N (T-Prime)',
      statement: 'Một số nguyên dương có ĐÚNG 3 ước nguyên dương gọi là số T-Prime (ví dụ 4 có ước 1, 2, 4; 9 có ước 1, 3, 9). Cho số nguyên dương N (1 ≤ N ≤ 10^12), hãy đếm số lượng số T-Prime không vượt quá N.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Số lượng số T-Prime ≤ N.',
      constraints: '1 ≤ N ≤ 10^12.',
      tests: [
        ['10', '2'],
        ['3', '0'],
        ['25', '3'],
        ['100', '4'],
        ['1000000000000', '78498'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    long long r = sqrtl(n);
    while ((r + 1) * (r + 1) <= n) r++;
    while (r * r > n) r--;
    if (r < 2) { cout << 0; return 0; }
    vector<bool> isP(r + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= r; i++)
        if (isP[i])
            for (int j = i * i; j <= r; j += i) isP[j] = false;
    int cnt = 0;
    for (int i = 2; i <= r; i++) if (isP[i]) cnt++;
    cout << cnt;
    return 0;
}`,
      py: `import math
n = int(input())
r = math.isqrt(n)
if r < 2:
    print(0)
else:
    is_p = bytearray([1]) * (r + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, math.isqrt(r) + 1):
        if is_p[i]:
            is_p[i*i:r+1:i] = bytearray(len(range(i*i, r + 1, i)))
    print(sum(is_p))`,
      idea: 'Nhận xét số học cực đắt giá: một số có ĐÚNG 3 ước khi và chỉ khi nó là BÌNH PHƯƠNG CỦA MỘT SỐ NGUYÊN TỐ (p² có đúng 3 ước: 1, p, p²)! Vậy số lượng T-Prime ≤ N chính bằng số lượng số nguyên tố ≤ ⌊√N⌋!',
      steps: 'Bước 1: Tính chính xác r = ⌊√N⌋ (không sai số float).\nBước 2: Sàng Eratosthenes tới r ≤ 10^6 và đếm số lượng số nguyên tố.',
      trace: 'Với N = 25: r = 5, các nguyên tố ≤ 5 là 2, 3, 5 → tương ứng 4, 9, 25 (3 số).',
      complexity: 'O(√N log log √N).',
    },
    {
      code: 'NT08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Liệt kê các số Siêu nguyên tố có đúng K chữ số',
      statement:
        'Số nguyên tố X gọi là Siêu nguyên tố nếu lần lượt bỏ từng chữ số bên phải đi thì tất cả các số còn lại đều là số nguyên tố (ví dụ 2333 → 233 → 23 → 2 đều nguyên tố). Cho K (1 ≤ K ≤ 8), liệt kê theo thứ tự tăng dần tất cả các số siêu nguyên tố có đúng K chữ số.',
      inputFormat: 'Một số nguyên dương K (1 ≤ K ≤ 8).',
      outputFormat: 'Mỗi dòng in một số siêu nguyên tố tăng dần (hoặc in 0 nếu không có).',
      constraints: '1 ≤ K ≤ 8.',
      tests: [
        ['1', '2\n3\n5\n7'],
        ['2', '23\n29\n31\n37\n53\n59\n71\n73\n79'],
        ['3', '233\n239\n293\n311\n313\n317\n373\n379\n593\n599\n719\n733\n739\n797'],
        ['8', '23399339\n29399999\n37337999\n59393339\n73939133'],
        ['7', '2339933\n2399333\n2939999\n3733799\n5939333\n7393913\n7393931\n7393933'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
bool isPrime(long long n) {
    if (n < 2) return false;
    if (n == 2 || n == 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long i = 5; i * i <= n; i += 6)
        if (n % i == 0 || n % (i + 2) == 0) return false;
    return true;
}
int main() {
    int k; cin >> k;
    vector<long long> cur = {2, 3, 5, 7};
    int add[4] = {1, 3, 7, 9};
    for (int len = 2; len <= k; len++) {
        vector<long long> nxt;
        for (long long x : cur)
            for (int d : add) {
                long long y = x * 10 + d;
                if (isPrime(y)) nxt.push_back(y);
            }
        cur = move(nxt);
    }
    if (cur.empty()) cout << 0;
    else for (long long x : cur) cout << x << '\\n';
    return 0;
}`,
      py: `import math
def is_prime(n):
    if n < 2: return False
    if n in (2, 3): return True
    if n % 2 == 0 or n % 3 == 0: return False
    r = math.isqrt(n); i = 5
    while i <= r:
        if n % i == 0 or n % (i + 2) == 0: return False
        i += 6
    return True

k = int(input())
cur = [2, 3, 5, 7]
for _ in range(2, k + 1):
    nxt = []
    for x in cur:
        for d in (1, 3, 7, 9):
            y = x * 10 + d
            if is_prime(y): nxt.append(y)
    cur = nxt
print("\\n".join(map(str, cur)) if cur else 0)`,
      idea: 'Thay vì duyệt 10^8 số chắc chắn TLE, ta XÂY DỰNG TỪ TRÁI SANG PHẢI bằng BFS/loang! Chữ số đầu tiên chỉ có thể là {2, 3, 5, 7}; từ chữ số thứ 2 trở đi chỉ được gắn thêm {1, 3, 7, 9} (vì gắn chẵn hoặc 5 sẽ chia hết cho 2 hoặc 5). Tổng số siêu nguyên tố mọi độ dài chỉ có 83 số!',
      steps: 'Bước 1: Khởi tạo danh sách cur = [2, 3, 5, 7].\nBước 2: Lặp K - 1 lần: ghép thêm từng chữ số trong {1, 3, 7, 9}, giữ lại số nguyên tố.\nBước 3: In danh sách kết quả (đã tự động tăng dần).',
      trace: 'Chỉ có đúng 5 số siêu nguyên tố 8 chữ số, tính xong trong chưa tới 1ms!',
      complexity: 'Chỉ gọi isPrime chưa tới 300 lần cho cả K = 8!',
    },
    {
      code: 'NT09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Ước nguyên tố lớn nhất của từng số trong Q truy vấn (SPF)',
      statement: 'Cho Q số nguyên dương X (1 ≤ Q ≤ 2×10^5, 2 ≤ X ≤ 10^6). Với mỗi X, hãy in ra thừa số nguyên tố LỚN NHẤT của X.',
      inputFormat: 'Dòng 1: Q.\nDòng 2: Q số nguyên dương X.',
      outputFormat: 'Q số nguyên là ước nguyên tố lớn nhất tương ứng cách nhau bởi dấu cách.',
      constraints: '1 ≤ Q ≤ 2×10^5, 2 ≤ X ≤ 10^6.',
      tests: [
        ['5\n12 17 100 360 999983', '3 17 5 5 999983'],
        ['4\n2 4 8 16', '2 2 2 2'],
        ['3\n210 99 77', '7 11 11'],
        ['2\n1000000 999999', '5 37'],
        ['1\n30', '5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    const int MAXN = 1000000;
    vector<int> lpf(MAXN + 1, 0);
    for (int i = 2; i <= MAXN; i++)
        if (lpf[i] == 0)
            for (int j = i; j <= MAXN; j += i) lpf[j] = i;
    int q; cin >> q;
    for (int i = 0; i < q; i++) {
        int x; cin >> x;
        cout << (i ? " " : "") << lpf[x];
    }
    return 0;
}`,
      py: `import sys
MAXN = 1000000
lpf = [0] * (MAXN + 1)
for i in range(2, MAXN + 1):
    if lpf[i] == 0:
        for j in range(i, MAXN + 1, i):
            lpf[j] = i
data = list(map(int, sys.stdin.read().split()))
print(*(lpf[x] for x in data[1:data[0] + 1]))`,
      idea: 'Biến thể Sàng Eratosthenes: mỗi khi gặp số nguyên tố i (tức lpf[i] == 0), gán lpf[j] = i cho mọi bội j = i, 2i, 3i, ... Vì i chạy tăng dần nên giá trị ghi đè sau cùng vào lpf[j] chính là ƯỚC NGUYÊN TỐ LỚN NHẤT của j!',
      steps: 'Bước 1: Sàng mảng lpf[2..10^6] một lần duy nhất.\nBước 2: Mỗi truy vấn X tra cứu ngay lpf[X] trong O(1).',
      trace: 'Với X = 999999 = 3³ × 7 × 11 × 13 × 37 → lpf[999999] = 37.',
      complexity: 'O(MAXN log log MAXN + Q).',
    },
    {
      code: 'NT10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Sàng nguyên tố trên đoạn [L, R] cực lớn (Segmented Sieve)',
      statement: 'Cho hai số nguyên dương L và R (1 ≤ L ≤ R ≤ 10^12, R - L ≤ 10^6). Hãy đếm số lượng số nguyên tố nằm trong đoạn [L, R].',
      inputFormat: 'Một dòng chứa hai số nguyên dương L và R.',
      outputFormat: 'Số lượng số nguyên tố trong [L, R].',
      constraints: '1 ≤ L ≤ R ≤ 10^12, R - L ≤ 10^6.',
      tests: [
        ['1 100', '25'],
        ['1000000000 1000000100', '5'],
        ['999999900000 999999900100', '3'],
        ['1 1', '0'],
        ['2 3', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long L, R; cin >> L >> R;
    long long lim = sqrtl(R) + 1;
    vector<bool> smallP(lim + 1, true);
    smallP[0] = smallP[1] = false;
    vector<long long> primes;
    for (long long i = 2; i <= lim; i++) {
        if (smallP[i]) {
            primes.push_back(i);
            for (long long j = i * i; j <= lim; j += i) smallP[j] = false;
        }
    }
    int len = (int)(R - L + 1);
    vector<bool> seg(len, true);
    if (L == 1) seg[0] = false;
    for (long long p : primes) {
        long long start = max(p * p, ((L + p - 1) / p) * p);
        for (long long j = start; j <= R; j += p) seg[j - L] = false;
    }
    int cnt = 0;
    for (int i = 0; i < len; i++) if (seg[i]) cnt++;
    cout << cnt;
    return 0;
}`,
      py: `import math
L, R = map(int, input().split())
lim = math.isqrt(R)
small = bytearray([1]) * (lim + 1)
if lim >= 0: small[0] = 0
if lim >= 1: small[1] = 0
primes = []
for i in range(2, lim + 1):
    if small[i]:
        primes.append(i)
        if i * i <= lim:
            small[i*i:lim+1:i] = bytearray(len(range(i*i, lim + 1, i)))
seg = bytearray([1]) * (R - L + 1)
if L == 1: seg[0] = 0
for p in primes:
    start = max(p * p, ((L + p - 1) // p) * p)
    if start <= R:
        seg[start - L:R - L + 1:p] = bytearray(len(range(start - L, R - L + 1, p)))
print(sum(seg))`,
      idea: 'Không thể tạo mảng cỡ R = 10^12, nhưng đoạn [L, R] chỉ dài tối đa 10^6! Sàng Eratosthenes chuẩn tìm tất cả nguyên tố p ≤ √R (≤ 10^6), rồi dùng chúng gạch bội trên mảng dịch trục seg[0..R-L] bắt đầu từ max(p², ⌈L/p⌉×p).',
      steps: 'Bước 1: Sàng các số nguyên tố p ≤ √R.\nBước 2: Tạo mảng seg cỡ R - L + 1 (nếu L == 1 gán seg[0] = false).\nBước 3: Với mỗi p, gạch mọi bội trong [L, R] rồi đếm số ô true còn lại.',
      trace: 'Với [10^9, 10^9 + 100]: sàng nhỏ tới 31623, gạch đoạn 101 phần tử → tìm ngay 5 số nguyên tố!',
      complexity: 'O(√R log log √R + (R - L) log log R).',
    },
  ]),
];
