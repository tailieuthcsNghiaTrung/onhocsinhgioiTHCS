import type { SeedProblem } from './seedCatalog';

export const SO_TRUOT_PROBLEMS: SeedProblem[] = [
  {
    id: 'ST01',
    themisCode: 'ST01',
    title: 'Bài 01: Đoạn con dài nhất có tổng không vượt quá S',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên dương S. Hãy tìm độ dài lớn nhất của một đoạn con liên tiếp có tổng các phần tử không vượt quá S.',
    inputFormat: 'Dòng 1: hai số nguyên dương N và S.\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp ST01.INP).',
    outputFormat: 'Một số nguyên là độ dài lớn nhất tìm được (nếu không có đoạn nào, in 0).',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10⁹; 1 ≤ S ≤ 10¹⁵.',
    sampleInput: '6 7\n2 3 1 2 4 3',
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
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Vì các phần tử đều dương nên mở rộng r làm tổng tăng, kéo l sang phải làm tổng giảm.
- Dùng cửa sổ trượt linh hoạt [l..r]: mỗi bước cộng a[r], chừng nào tổng > S thì trừ a[l] và tăng l.

2. Các bước thực hiện
- Bước 1: Khởi tạo l = 0, cur = 0, best = 0.
- Bước 2: Duyệt r = 0..N-1: cộng cur += a[r], thu hẹp l khi cur > S, sau đó cập nhật best = max(best, r - l + 1).

3. Minh họa trên ví dụ
- a = [2, 3, 1, 2, 4, 3], S = 7 → các đoạn tốt nhất độ dài 3 là [2, 3, 1] và [3, 1, 2] → kết quả 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Khi mọi a[i] > S, trong vòng while l sẽ tăng lên r + 1 làm r - l + 1 = 0 nên đáp án tự động trả về 0.`,
    tests: [
      { orderIndex: 1, inputData: '6 7\n2 3 1 2 4 3\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 3\n5 6 7 8\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 100\n1 2 3 4 5\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '7 5\n1 1 1 1 1 1 1\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 6\n4 2 2 1 1\n', expectedOutput: '4', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST02',
    themisCode: 'ST02',
    title: 'Bài 02: Đoạn con ngắn nhất có tổng lớn hơn hoặc bằng S',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên dương S. Hãy tìm độ dài NHỎ NHẤT của một đoạn con liên tiếp có tổng các phần tử ≥ S. Nếu không tồn tại đoạn nào, in 0.',
    inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp ST02.INP).',
    outputFormat: 'Một số nguyên là độ dài nhỏ nhất tìm được, hoặc 0 nếu không tồn tại.',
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
    ans = n + 1
    for r in range(n):
        cur += a[r]
        while cur >= s:
            if r - l + 1 < ans:
                ans = r - l + 1
            cur -= a[l]
            l += 1
    print(0 if ans > n else ans)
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
    int l = 0, ans = n + 1;
    long long cur = 0;
    for (int r = 0; r < n; r++) {
        cur += a[r];
        while (cur >= s) {
            ans = min(ans, r - l + 1);
            cur -= a[l];
            l++;
        }
    }
    cout << (ans > n ? 0 : ans) << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Khuôn mẫu cửa sổ trượt tìm đoạn NGẮN NHẤT: mở rộng r đến khi cur >= S, sau đó trong khi cur >= S thì liên tục ghi nhận ans = min(ans, r - l + 1) và thu hẹp đầu trái l.

2. Các bước thực hiện
- Bước 1: Khởi tạo l = 0, cur = 0, ans = N + 1.
- Bước 2: Duyệt r = 0..N-1: cộng a[r]; chừng nào cur >= S thì cập nhật ans và trừ a[l], tăng l.
- Bước 3: Nếu ans > N in 0, ngược lại in ans.

3. Minh họa trên ví dụ
- a = [2, 3, 1, 2, 4, 3], S = 7 → đoạn [4, 3] có tổng 7 và độ dài ngắn nhất là 2.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Khác với bài tìm dài nhất, ta cập nhật đáp án Ở TRONG vòng while.`,
    tests: [
      { orderIndex: 1, inputData: '6 7\n2 3 1 2 4 3\n', expectedOutput: '2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 100\n1 2 3 4\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5\n1 1 5 1 1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 15\n1 2 3 4 5\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 10\n3 4 2 5 6 1\n', expectedOutput: '2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST03',
    themisCode: 'ST03',
    title: 'Bài 03: Dãy số 1 dài nhất sau khi đổi tối đa K số 0',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng nhị phân gồm N phần tử chỉ nhận giá trị 0 hoặc 1 và số nguyên không âm K. Bạn được phép đổi tối đa K phần tử mang giá trị 0 thành 1.\n\nHãy tìm độ dài lớn nhất của một đoạn liên tiếp toàn số 1 có thể tạo được.',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số thuộc {0, 1} (hoặc tệp ST03.INP).',
    outputFormat: 'Một số nguyên là độ dài đoạn toàn số 1 lớn nhất.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 0 ≤ K ≤ N.',
    sampleInput: '11 2\n1 1 1 0 0 0 1 1 1 1 0',
    sampleOutput: '6',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    l = 0
    zeros = 0
    best = 0
    for r in range(n):
        if a[r] == 0:
            zeros += 1
        while zeros > k:
            if a[l] == 0:
                zeros -= 1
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
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, zeros = 0, best = 0;
    for (int r = 0; r < n; r++) {
        if (a[r] == 0) zeros++;
        while (zeros > k) {
            if (a[l] == 0) zeros--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Đổi tối đa K số 0 thành 1 tương đương tìm đoạn con liên tiếp dài nhất chứa tối đa K số 0.

2. Các bước thực hiện
- Bước 1: Duy trì biến zeros đếm số lượng số 0 trong cửa sổ [l..r].
- Bước 2: Mở rộng r; nếu a[r] == 0 thì zeros++. Chừng nào zeros > K thì đẩy l sang phải (nếu a[l] == 0 thì zeros--).
- Bước 3: Cập nhật best = max(best, r - l + 1).

3. Minh họa trên ví dụ
- Đoạn [0, 1, 1, 1, 1, 0] có đúng 2 số 0 nên đổi cả hai thành 1 được đoạn dài 6.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Hoạt động chuẩn ngay cả khi K = 0.`,
    tests: [
      { orderIndex: 1, inputData: '11 2\n1 1 1 0 0 0 1 1 1 1 0\n', expectedOutput: '6', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '6 0\n1 1 0 1 1 1\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5\n0 0 0 0 0\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 0\n0 0 0 0 0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '8 1\n1 0 1 1 0 1 1 1\n', expectedOutput: '6', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST04',
    themisCode: 'ST04',
    title: 'Bài 04: Xâu con dài nhất gồm các ký tự đôi một khác nhau',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một xâu ký tự S chỉ gồm các chữ cái ASCII in được (không chứa khoảng trắng). Hãy tìm độ dài lớn nhất của một xâu con liên tiếp mà không có ký tự nào xuất hiện quá một lần.',
    inputFormat: 'Một dòng duy nhất chứa xâu S (hoặc tệp ST04.INP).',
    outputFormat: 'Một số nguyên là độ dài xâu con dài nhất thỏa mãn.',
    constraintsText: '1 ≤ |S| ≤ 2 × 10⁵.',
    sampleInput: 'abcabcbb',
    sampleOutput: '3',
    solutionPython: `import sys

s = sys.stdin.read().strip()
if s:
    last = {}
    l = 0
    best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        if r - l + 1 > best:
            best = r - l + 1
    print(best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    vector<int> last(256, -1);
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Lưu vị trí xuất hiện gần nhất last[c] của mỗi ký tự c.
- Khi thêm ký tự s[r] vào cửa sổ [l..r], nếu last[s[r]] >= l nghĩa là ký tự này đang trùng bên trong cửa sổ → nhảy thẳng l = last[s[r]] + 1.

2. Các bước thực hiện
- Bước 1: Khởi tạo last[0..255] = -1, l = 0, best = 0.
- Bước 2: Duyệt r từ 0 đến |S| - 1: nếu last[s[r]] >= l thì l = last[s[r]] + 1; cập nhật last[s[r]] = r và best = max(best, r - l + 1).

3. Minh họa trên ví dụ
- "abcabcbb": tại r = 0..2 được "abc" (dài 3); gặp 'a' tại r = 3 nhảy l lên 1... kết quả 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|S|), Bộ nhớ: O(1) (256 ký tự ASCII).
- Lưu ý: Phải kiểm tra last[c] >= l để l không bao giờ bị kéo lùi về trước.`,
    tests: [
      { orderIndex: 1, inputData: 'abcabcbb\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: 'bbbbb\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: 'pwwkew\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: 'abcdefg\n', expectedOutput: '7', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: 'abba\n', expectedOutput: '2', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST05',
    themisCode: 'ST05',
    title: 'Bài 05: Đếm số đoạn con có tổng không vượt quá S',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ và số nguyên dương S. Hãy đếm xem có tất cả bao nhiêu đoạn con liên tiếp khác rỗng [L, R] (1 ≤ L ≤ R ≤ N) có tổng các phần tử ≤ S.',
    inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên dương a₁, ..., aₙ (hoặc tệp ST05.INP).',
    outputFormat: 'Một số nguyên duy nhất là số đoạn con thỏa mãn.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10⁹; 1 ≤ S ≤ 10¹⁵.',
    sampleInput: '4 5\n2 1 3 2',
    sampleOutput: '7',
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
    cout << ans << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Với mỗi đầu phải r cố định, tìm đầu trái l nhỏ nhất sao cho tổng [l..r] ≤ S.
- Vì mọi phần tử đều dương nên TẤT CẢ các đoạn [l..r], [l+1..r], ..., [r..r] đều có tổng ≤ S — tức là có đúng (r - l + 1) đoạn kết thúc tại r.

2. Các bước thực hiện
- Bước 1: Duy trì cửa sổ trượt [l..r] có tổng ≤ S.
- Bước 2: Sau mỗi lần thu hẹp l hợp lệ, cộng dồn ans += (r - l + 1).

3. Minh họa trên ví dụ
- a = [2, 1, 3, 2], S = 5:
  + r=0 (l=0): +1; r=1 (l=0): +2; r=2 (l=1): +2; r=3 (l=2): +2 → Tổng = 7 đoạn.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N), Bộ nhớ: O(N).
- Lưu ý: Kết quả có thể lên tới N×(N+1)/2 ≈ 2×10¹⁰ → bắt buộc dùng long long trong C++.`,
    tests: [
      { orderIndex: 1, inputData: '4 5\n2 1 3 2\n', expectedOutput: '7', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4 100\n1 1 1 1\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 2\n5 6 7\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 4\n1 2 1 2 1\n', expectedOutput: '11', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 5\n5\n', expectedOutput: '1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST06',
    themisCode: 'ST06',
    title: 'Bài 06: Đoạn con dài nhất chứa tối đa K giá trị phân biệt',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên dương K. Hãy tìm độ dài lớn nhất của một đoạn con liên tiếp chứa TỐI ĐA K giá trị khác nhau.',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp ST06.INP).',
    outputFormat: 'Một số nguyên là độ dài lớn nhất tìm được.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '7 2\n1 2 1 3 2 2 3',
    sampleOutput: '4',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    cnt = {}
    l = 0
    best = 0
    for r, x in enumerate(a):
        cnt[x] = cnt.get(x, 0) + 1
        while len(cnt) > k:
            y = a[l]
            cnt[y] -= 1
            if cnt[y] == 0:
                del cnt[y]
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
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_map<long long, int> cnt;
    cnt.reserve(n * 2);
    int l = 0, best = 0;
    for (int r = 0; r < n; r++) {
        cnt[a[r]]++;
        while ((int)cnt.size() > k) {
            if (--cnt[a[l]] == 0) cnt.erase(a[l]);
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kết hợp cửa sổ trượt [l..r] với bảng đếm tần suất cnt (dict / unordered_map).
- Số giá trị phân biệt trong cửa sổ chính là số khóa đang tồn tại trong cnt.

2. Các bước thực hiện
- Bước 1: Thêm a[r] vào cnt.
- Bước 2: Chừng nào số phần tử phân biệt > K, giảm cnt[a[l]] đi 1; nếu bằng 0 thì xóa khỏi cnt, rồi tăng l.
- Bước 3: Cập nhật best = max(best, r - l + 1).

3. Minh họa trên ví dụ
- a = [1, 2, 1, 3, 2, 2, 3], K = 2 → đoạn [3, 2, 2, 3] chỉ gồm 2 giá trị {2, 3} có độ dài 4.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: Trung bình O(N), Bộ nhớ: O(N).
- Lưu ý: Phải xóa khóa khi tần suất về 0 thì len(cnt) / cnt.size() mới phản ánh đúng số giá trị phân biệt.`,
    tests: [
      { orderIndex: 1, inputData: '7 2\n1 2 1 3 2 2 3\n', expectedOutput: '4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '6 1\n5 5 5 2 2 5\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5 5\n1 2 3 4 5\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '8 3\n1 2 3 4 3 2 1 2\n', expectedOutput: '5', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4 2\n-10 10 -10 10\n', expectedOutput: '4', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST07',
    themisCode: 'ST07',
    title: 'Bài 07: Xâu con ngắn nhất chứa đủ cả 3 ký tự A, B, C',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một xâu S gồm các chữ cái in hoa. Hãy tìm độ dài NHỎ NHẤT của một xâu con liên tiếp trong S chứa ít nhất một chữ A, một chữ B và một chữ C. Nếu không tồn tại, in 0.',
    inputFormat: 'Một dòng duy nhất chứa xâu S (hoặc tệp ST07.INP).',
    outputFormat: 'Một số nguyên là độ dài nhỏ nhất tìm được, hoặc 0.',
    constraintsText: '1 ≤ |S| ≤ 2 × 10⁵.',
    sampleInput: 'AADBCAB',
    sampleOutput: '3',
    solutionPython: `import sys

s = sys.stdin.read().strip()
if s:
    n = len(s)
    cnt = {'A': 0, 'B': 0, 'C': 0}
    have = 0
    l = 0
    ans = n + 1
    for r, ch in enumerate(s):
        if ch in cnt:
            if cnt[ch] == 0:
                have += 1
            cnt[ch] += 1
        while have == 3:
            if r - l + 1 < ans:
                ans = r - l + 1
            cl = s[l]
            if cl in cnt:
                cnt[cl] -= 1
                if cnt[cl] == 0:
                    have -= 1
            l += 1
    print(0 if ans > n else ans)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    int n = (int)s.size();
    int cnt[3] = {0, 0, 0}, have = 0, l = 0, ans = n + 1;
    for (int r = 0; r < n; r++) {
        if (s[r] >= 'A' && s[r] <= 'C') {
            if (cnt[s[r] - 'A']++ == 0) have++;
        }
        while (have == 3) {
            ans = min(ans, r - l + 1);
            if (s[l] >= 'A' && s[l] <= 'C') {
                if (--cnt[s[l] - 'A'] == 0) have--;
            }
            l++;
        }
    }
    cout << (ans > n ? 0 : ans) << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Dùng cửa sổ trượt tìm đoạn NGẮN NHẤT với biến have đếm xem đã xuất hiện đủ bao nhiêu ký tự trong tập {A, B, C}.

2. Các bước thực hiện
- Bước 1: Mở rộng r, nếu s[r] thuộc {A, B, C} và số lần xuất hiện trước đó bằng 0 thì tăng have.
- Bước 2: Khi have == 3 (đủ cả 3 ký tự), liên tục cập nhật ans = min(ans, r - l + 1) và thu hẹp l.

3. Minh họa trên ví dụ
- S = "AADBCAB": đoạn "CAB" dài 3 chứa đủ A, B, C.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|S|), Bộ nhớ: O(1).
- Lưu ý: Xâu S có thể chứa các ký tự khác như D, E... nên chỉ cập nhật mảng đếm khi ký tự nằm trong 'A'..'C'.`,
    tests: [
      { orderIndex: 1, inputData: 'AADBCAB\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: 'AAABBBDD\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: 'AXXXXBYYYYC\n', expectedOutput: '11', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: 'CCBBAA\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: 'ABC\n', expectedOutput: '3', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST08',
    themisCode: 'ST08',
    title: 'Bài 08: Đoạn con dài nhất có độ lệch max - min ≤ K',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên không âm K. Hãy tìm độ dài lớn nhất của một đoạn con liên tiếp sao cho hiệu giữa phần tử lớn nhất và phần tử nhỏ nhất trong đoạn không vượt quá K.',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp ST08.INP).',
    outputFormat: 'Một số nguyên là độ dài lớn nhất thỏa mãn.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 0 ≤ K ≤ 10⁹; |aᵢ| ≤ 10⁹.',
    sampleInput: '6 2\n8 2 4 7 6 5',
    sampleOutput: '3',
    solutionPython: `import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]
    dq_max = deque()
    dq_min = deque()
    l = 0
    best = 0
    for r in range(n):
        while dq_max and a[dq_max[-1]] <= a[r]:
            dq_max.pop()
        dq_max.append(r)
        while dq_min and a[dq_min[-1]] >= a[r]:
            dq_min.pop()
        dq_min.append(r)
        while a[dq_max[0]] - a[dq_min[0]] > k:
            l += 1
            if dq_max[0] < l:
                dq_max.popleft()
            if dq_min[0] < l:
                dq_min.popleft()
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
    long long k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    deque<int> dqMax, dqMin;
    int l = 0, best = 0;
    for (int r = 0; r < n; r++) {
        while (!dqMax.empty() && a[dqMax.back()] <= a[r]) dqMax.pop_back();
        dqMax.push_back(r);
        while (!dqMin.empty() && a[dqMin.back()] >= a[r]) dqMin.pop_back();
        dqMin.push_back(r);
        while (a[dqMax.front()] - a[dqMin.front()] > k) {
            l++;
            if (dqMax.front() < l) dqMax.pop_front();
            if (dqMin.front() < l) dqMin.pop_front();
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Khi cửa sổ [l..r] mở rộng, max chỉ tăng và min chỉ giảm nên (max - min) tăng đơn điệu → áp dụng được cửa sổ trượt linh hoạt!
- Để lấy max và min của cửa sổ hiện tại trong O(1), dùng hai hàng đợi hai đầu đơn điệu (Monotonic Deque): dqMax giảm dần và dqMin tăng dần.

2. Các bước thực hiện
- Bước 1: Đưa chỉ số r vào dqMax và dqMin (loại bỏ các phần tử ở cuối không còn khả năng làm max/min).
- Bước 2: Chừng nào a[dqMax.front()] - a[dqMin.front()] > K, tăng l và loại bỏ phần tử ở đầu hàng đợi nếu chỉ số < l.
- Bước 3: Cập nhật best = max(best, r - l + 1).

3. Minh họa trên ví dụ
- a = [8, 2, 4, 7, 6, 5], K = 2 → đoạn [7, 6, 5] có max - min = 7 - 5 = 2 ≤ 2, độ dài 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N) (mỗi chỉ số vào và ra mỗi deque tối đa 1 lần), Bộ nhớ: O(N).
- Lưu ý: Hiệu a[max] - a[min] có thể vượt int nếu có số âm/dương tới 10⁹ → C++ dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '6 2\n8 2 4 7 6 5\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 0\n3 3 3 2 2\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 4\n8 2 4 7\n', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '6 5\n10 1 2 4 7 2\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '5 10\n-5 5 -5 5 -5\n', expectedOutput: '5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST09',
    themisCode: 'ST09',
    title: 'Bài 09: Đếm số đoạn con chứa ĐÚNG K giá trị phân biệt',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ và số nguyên dương K. Hãy đếm xem có tất cả bao nhiêu đoạn con liên tiếp chứa ĐÚNG K giá trị phân biệt.',
    inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên a₁, ..., aₙ (hoặc tệp ST09.INP).',
    outputFormat: 'Một số nguyên là số đoạn con chứa đúng K giá trị phân biệt.',
    constraintsText: '1 ≤ K ≤ N ≤ 2 × 10⁵; |aᵢ| ≤ 10⁹.',
    sampleInput: '5 2\n1 2 1 2 3',
    sampleOutput: '7',
    solutionPython: `import sys

data = list(map(int, sys.stdin.read().split()))
if data:
    n, k = data[0], data[1]
    a = data[2 : 2 + n]

    def at_most(limit: int) -> int:
        if limit <= 0:
            return 0
        cnt = {}
        l = 0
        ans = 0
        for r, x in enumerate(a):
            cnt[x] = cnt.get(x, 0) + 1
            while len(cnt) > limit:
                y = a[l]
                cnt[y] -= 1
                if cnt[y] == 0:
                    del cnt[y]
                l += 1
            ans += r - l + 1
        return ans

    print(at_most(k) - at_most(k - 1))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

long long atMost(const vector<long long>& a, int limit) {
    if (limit <= 0) return 0;
    unordered_map<long long, int> cnt;
    cnt.reserve(a.size() * 2);
    int l = 0;
    long long ans = 0;
    for (int r = 0; r < (int)a.size(); r++) {
        cnt[a[r]]++;
        while ((int)cnt.size() > limit) {
            if (--cnt[a[l]] == 0) cnt.erase(a[l]);
            l++;
        }
        ans += (r - l + 1);
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << atMost(a, k) - atMost(a, k - 1) << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Đếm trực tiếp "đúng K giá trị" rất dễ nhầm khi dịch chuyển đầu trái.
- Áp dụng mẹo kinh điển: Số đoạn có ĐÚNG K giá trị = (Số đoạn có TỐI ĐA K giá trị) - (Số đoạn có TỐI ĐA K - 1 giá trị).

2. Các bước thực hiện
- Bước 1: Viết hàm atMost(limit) dùng cửa sổ trượt đếm số đoạn có tối đa limit giá trị phân biệt (mỗi vị trí r cộng r - l + 1).
- Bước 2: In kết quả atMost(K) - atMost(K - 1).

3. Minh họa trên ví dụ
- a = [1, 2, 1, 2, 3], K = 2: atMost(2) = 12, atMost(1) = 5 → 12 - 5 = 7 đoạn.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: Trung bình O(N), Bộ nhớ: O(N).
- Lưu ý: Khi K = 1 thì K - 1 = 0 nên hàm atMost(0) phải trả về ngay 0.`,
    tests: [
      { orderIndex: 1, inputData: '5 2\n1 2 1 2 3\n', expectedOutput: '7', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 3\n1 2 1 3 4\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 1\n2 2 2 2\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4 3\n1 2 1 2\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '6 2\n1 1 2 2 3 3\n', expectedOutput: '8', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'ST10',
    themisCode: 'ST10',
    title: 'Bài 10: Xâu con đồng nhất dài nhất sau tối đa K lần đổi ký tự',
    topicId: 'chuyen-de-so-truot-linh-hoat',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một xâu S chỉ gồm các chữ cái tiếng Anh in hoa (A..Z) và số nguyên không âm K. Bạn được phép thay đổi tối đa K ký tự bất kỳ trong S thành chữ cái in hoa khác.\n\nHãy tìm độ dài lớn nhất của một xâu con liên tiếp chỉ gồm CÙNG MỘT chữ cái sau khi thay đổi.',
    inputFormat: 'Dòng 1: số nguyên không âm K.\nDòng 2: xâu S gồm các chữ cái in hoa A..Z (hoặc tệp ST10.INP).',
    outputFormat: 'Một số nguyên là độ dài lớn nhất tìm được.',
    constraintsText: '0 ≤ K ≤ |S| ≤ 2 × 10⁵.',
    sampleInput: '2\nAABABBA',
    sampleOutput: '5',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    k = int(data[0])
    s = data[1]
    cnt = [0] * 26
    l = 0
    max_freq = 0
    best = 0
    for r, ch in enumerate(s):
        idx = ord(ch) - 65
        cnt[idx] += 1
        if cnt[idx] > max_freq:
            max_freq = cnt[idx]
        while (r - l + 1) - max_freq > k:
            cnt[ord(s[l]) - 65] -= 1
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
    int k;
    string s;
    if (!(cin >> k >> s)) return 0;
    int cnt[26] = {0};
    int l = 0, maxFreq = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        maxFreq = max(maxFreq, ++cnt[s[r] - 'A']);
        while ((r - l + 1) - maxFreq > k) {
            cnt[s[l] - 'A']--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Để biến cả cửa sổ [l..r] thành cùng một ký tự với ít phép đổi nhất, ta giữ lại ký tự xuất hiện nhiều nhất trong cửa sổ (tần suất maxFreq) và đổi toàn bộ (độ dài - maxFreq) ký tự còn lại.
- Điều kiện hợp lệ: (r - l + 1) - maxFreq ≤ K.

2. Các bước thực hiện
- Bước 1: Duyệt r từ 0 đến |S| - 1, tăng cnt[s[r]] và cập nhật maxFreq.
- Bước 2: Nếu (r - l + 1) - maxFreq > K thì giảm cnt[s[l]] và tăng l (không cần tính lại maxFreq giảm vì ta chỉ quan tâm độ dài lớn hơn best).
- Bước 3: Cập nhật best = max(best, r - l + 1).

3. Minh họa trên ví dụ
- K = 2, S = "AABABBA": đổi 2 chữ B ở đoạn "AABAB" (hoặc 2 chữ A ở "BABBA") được xâu dài 5.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|S|), Bộ nhớ: O(1) (mảng 26 chữ cái).
- Lưu ý: Dù không hạ maxFreq khi đẩy l, độ dài cửa sổ sẽ không bao giờ tăng vượt kỷ lục cũ trừ khi xuất hiện một maxFreq thực sự lớn hơn — mẹo tối ưu giúp chạy O(N) thay vì O(26×N).`,
    tests: [
      { orderIndex: 1, inputData: '2\nAABABBA\n', expectedOutput: '5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1\nAABABBA\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '0\nAAABBBCC\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2\nABAB\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1\nABCDEF\n', expectedOutput: '2', isSample: false, weight: 1 },
    ],
  },
];
