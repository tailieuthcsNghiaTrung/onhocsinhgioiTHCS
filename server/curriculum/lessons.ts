import type { TheoryTopicMeta } from './types.ts';

export const THEORY_TOPICS: TheoryTopicMeta[] = [
  {
    id: 'lt-if-then',
    slug: 'lt-if-then',
    order: 1,
    title: 'Câu lệnh if..then (Cấu trúc rẽ nhánh)',
    shortTitle: 'Câu lệnh if..then',
    level: 'co_ban',
    summary:
      'Làm chủ cấu trúc rẽ nhánh đơn, rẽ nhánh đủ, rẽ nhánh lồng nhau, toán tử logic (&&, ||, ! / and, or, not) và xử lý các trường hợp biên trong bài thi HSG THCS.',
    objectives: [
      'Phân biệt và sử dụng thành thạo if, if..else, else if (elif) trong cả C++ 17 và Python 3.',
      'Kết hợp điều kiện bằng toán tử so sánh và logic mà không bỏ sót trường hợp biên (số 0, số âm, dấu bằng).',
      'Giải nhanh bài toán xếp loại, tính tiền bậc thang, năm nhuận, tam giác và biện luận phương trình.',
    ],
    coreConcepts: [
      {
        heading: '1. Bản chất cấu trúc rẽ nhánh',
        content:
          'Rẽ nhánh cho phép chương trình kiểm tra một biểu thức điều kiện (đúng hoặc sai) rồi chọn nhánh lệnh tương ứng để thực thi. Trong chuỗi if – else if – else, ngay khi gặp điều kiện đúng đầu tiên, chương trình thực hiện nhánh đó và bỏ qua toàn bộ các nhánh phía sau.',
      },
      {
        heading: '2. Thứ tự ưu tiên và biểu thức logic',
        content:
          'Toán tử so sánh: ==, !=, <, <=, >, >=. Toán tử logic: C++ dùng && (và), || (hoặc), ! (phủ định); Python dùng and, or, not. Riêng Python hỗ trợ so sánh xâu chuỗi rất gọn như 0 <= x <= 10, còn C++ bắt buộc viết (0 <= x && x <= 10).',
      },
      {
        heading: '3. Kỹ thuật bậc thang & đổi chỗ không cần biến phụ',
        content:
          'Khi tính giá điện/nước bậc thang hoặc xét khoảng điểm, nên kiểm tra theo thứ tự tăng dần hoặc giảm dần chặt chẽ để tránh chồng lấn. Khi tìm min/max 3–4 số, dùng hàm min/max chuẩn hoặc cập nhật dần biến kết quả sẽ ngắn gọn và ít sai sót hơn lồng nhiều if.',
      },
    ],
    syntaxComparison: [
      {
        title: 'Rẽ nhánh nhiều nhánh (if / else if / else)',
        description: 'Kiểm tra điểm số và xếp loại học lực.',
        cpp: `if (diem >= 8) {
    cout << "Gioi";
} else if (diem >= 6.5) {
    cout << "Kha";
} else if (diem >= 5) {
    cout << "Trung binh";
} else {
    cout << "Yeu";
}`,
        python: `if diem >= 8:
    print("Gioi")
elif diem >= 6.5:
    print("Kha")
elif diem >= 5:
    print("Trung binh")
else:
    print("Yeu")`,
      },
      {
        title: 'Kết hợp điều kiện logic (Năm nhuận)',
        description: 'Năm chia hết cho 400 hoặc (chia hết cho 4 và không chia hết cho 100).',
        cpp: `bool nhuan = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
cout << (nhuan ? "YES" : "NO");`,
        python: `nhuan = (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0)
print("YES" if nhuan else "NO")`,
      },
    ],
    workedExample: {
      problemTitle: 'Kiểm tra năm nhuận',
      statement: 'Nhập năm nguyên dương N (1 ≤ N ≤ 10^9). In YES nếu N là năm nhuận, ngược lại in NO.',
      sampleInput: '2024',
      sampleOutput: 'YES',
      analysis:
        'Theo lịch Dương, năm nhuận phải thỏa một trong hai điều kiện: chia hết cho 400, hoặc chia hết cho 4 đồng thời không chia hết cho 100 (ví dụ 1900 không nhuận nhưng 2000 nhuận). Chỉ cần 1 lệnh if duy nhất, độ phức tạp O(1).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n;
    cin >> n;
    if (n % 400 == 0 || (n % 4 == 0 && n % 100 != 0)) cout << "YES";
    else cout << "NO";
    return 0;
}`,
      python: `n = int(input())
if n % 400 == 0 or (n % 4 == 0 and n % 100 != 0):
    print("YES")
else:
    print("NO")`,
    },
    commonPitfalls: [
      'Nhầm toán tử gán (=) với toán tử so sánh bằng (==) trong C++.',
      'Viết a < b < c trong C++ (sai vì C++ tính (a < b) ra 0 hoặc 1 rồi mới so sánh với c).',
      'Tràn số kiểu int (32-bit) khi cộng/nhân hai số lớn tới 10^9 trước khi so sánh (ví dụ kiểm tra a + b > c với tam giác nên dùng long long).',
      'Quên trường hợp biên như a = 0 khi giải phương trình hoặc số âm khi tính phép chia lấy dư % trong C++.',
    ],
    complexityNote: 'Mọi bài toán rẽ nhánh thuần túy có độ phức tạp O(1) thời gian và O(1) bộ nhớ.',
  },
  {
    id: 'lt-for-while',
    slug: 'lt-for-while',
    order: 2,
    title: 'Vòng lặp for, while',
    shortTitle: 'Vòng lặp for, while',
    level: 'co_ban',
    summary:
      'Sử dụng linh hoạt vòng lặp xác định for và vòng lặp không biết trước số lần while để tính tổng, tách chữ số, tìm ƯCLN (Euclid), đếm ước O(√N) và mô phỏng quá trình.',
    objectives: [
      'Chọn đúng vòng lặp: for khi biết trước khoảng duyệt, while khi lặp theo điều kiện dừng.',
      'Thành thạo kỹ thuật tách chữ số bằng % 10 và / 10, thuật toán Euclid tìm ƯCLN và duyệt ước tới √N.',
      'Sử dụng break/continue hợp lý và ước lượng số bước lặp để không bị quá thời gian (TLE).',
    ],
    coreConcepts: [
      {
        heading: '1. Khi nào dùng for, khi nào dùng while?',
        content:
          'Dùng for khi duyệt qua một dãy số hoặc số lần lặp biết trước (i từ 1 đến N). Dùng while khi số bước phụ thuộc vào trạng thái biến thay đổi bên trong vòng lặp (như tách từng chữ số của N, thuật toán Euclid cho đến khi b = 0, hay dãy Collatz).',
      },
      {
        heading: '2. Kỹ thuật tách chữ số và đảo số',
        content:
          'Với số nguyên dương n: chữ số tận cùng là n % 10, bỏ chữ số tận cùng là n /= 10 (Python: n //= 10). Lặp while (n > 0) cho phép tính tổng chữ số, đếm chữ số, đảo ngược số trong O(log10 N) bước.',
      },
      {
        heading: '3. Tối ưu vòng lặp từ O(N) xuống O(√N)',
        content:
          'Trong kỳ thi HSG THCS, nếu N ≤ 10^12 thì vòng lặp 1..N chắc chắn TLE. Khi đếm hoặc tính tổng ước của N, chỉ cần duyệt i từ 1 đến √N (viết i * i <= n bằng long long để tránh sai số số thực): nếu i là ước thì n/i cũng là ước (tránh đếm trùng khi i * i == n).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Vòng lặp for chuẩn và bước nhảy',
        description: 'Duyệt các số chẵn từ 2 đến N.',
        cpp: `long long s = 0;
for (long long i = 2; i <= n; i += 2) {
    s += i;
}`,
        python: `s = 0
for i in range(2, n + 1, 2):
    s += i`,
      },
      {
        title: 'Vòng lặp while (Tách chữ số & Euclid)',
        description: 'Tính tổng chữ số và tìm ƯCLN không cần đệ quy.',
        cpp: `int tong = 0;
while (n > 0) {
    tong += n % 10;
    n /= 10;
}
while (b != 0) {
    long long r = a % b;
    a = b; b = r;
}`,
        python: `tong = 0
while n > 0:
    tong += n % 10
    n //= 10
while b != 0:
    a, b = b, a % b`,
      },
    ],
    workedExample: {
      problemTitle: 'Đếm số lượng ước nguyên dương của N',
      statement: 'Cho số nguyên dương N (1 ≤ N ≤ 10^12). Hãy đếm số ước nguyên dương của N.',
      sampleInput: '12',
      sampleOutput: '6',
      analysis:
        'Các ước của 12 đi theo cặp (1,12), (2,6), (3,4). Duyệt i từ 1 sao cho i*i ≤ N: mỗi khi N % i == 0, nếu i*i == N cộng 1 ước, ngược lại cộng 2 ước. Với N = 10^12 chỉ chạy tối đa 10^6 bước (< 10ms).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n, cnt = 0;
    cin >> n;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            cnt += (i * i == n) ? 1 : 2;
        }
    }
    cout << cnt;
    return 0;
}`,
      python: `import math
n = int(input())
cnt = 0
for i in range(1, math.isqrt(n) + 1):
    if n % i == 0:
        cnt += 1 if i * i == n else 2
print(cnt)`,
    },
    commonPitfalls: [
      'Dùng phép chia / thay vì // trong Python khi tách chữ số (gây ra số thực float và lặp vô hạn).',
      'Điều kiện i * i <= n bị tràn số int nếu i là int và n > 2×10^9 — luôn khai báo long long i.',
      'Vòng lặp vô hạn (TLE) do quên cập nhật biến điều kiện trong while.',
      'Dùng sqrt(n) trên số 10^12..10^18 dễ bị sai số dấu phẩy động — trong Python dùng math.isqrt(n), trong C++ dùng i * i <= n.',
    ],
    complexityNote: 'Với giới hạn 1 giây: C++ chạy tốt ~10^8 phép toán, Python chạy tốt ~5×10^6–10^7 phép toán.',
  },
  {
    id: 'lt-mang-1-chieu',
    slug: 'lt-mang-1-chieu',
    order: 3,
    title: 'Mảng 1 chiều (list)',
    shortTitle: 'Mảng 1 chiều (list)',
    level: 'co_ban',
    summary:
      'Lưu trữ và thao tác dãy số với vector/mảng C++ và list Python: đọc nhanh mảng lớn, tìm cực trị, lọc phần tử, xoay mảng, nén giá trị và chuẩn hóa dữ liệu.',
    objectives: [
      'Khai báo, nhập xuất nhanh mảng tới N = 2×10^5 phần tử không bị TLE.',
      'Thực hiện các phép toán cơ bản: tìm min/max, phần tử lớn nhì, đảo đoạn, dịch vòng, gộp mảng.',
      'Biết cách sắp xếp mảng và xử lý mảng có số âm, phần tử trùng nhau.',
    ],
    coreConcepts: [
      {
        heading: '1. Tổ chức dữ liệu mảng 1 chiều',
        content:
          'Mảng (C++: vector<long long> a(n); Python: a = list(map(int, ...))) lưu dãy N phần tử liên tiếp trong bộ nhớ với chỉ số từ 0 đến N-1, truy cập bất kỳ phần tử a[i] chỉ mất O(1).',
      },
      {
        heading: '2. Nhập xuất tốc độ cao cho mảng lớn',
        content:
          'Trong C++, luôn đặt ios::sync_with_stdio(false); cin.tie(nullptr); ở đầu hàm main và dùng "\\n" thay cho endl. Trong Python, dùng sys.stdin.read().split() để đọc toàn bộ dữ liệu một lần thay vì gọi input() nhiều lần.',
      },
      {
        heading: '3. Mẹo duyệt mảng 1 lần (One-pass)',
        content:
          'Nhiều bài toán như tìm hiệu lớn nhất a[j] - a[i] (i < j), tìm phần tử lớn nhì phân biệt, hay kiểm tra dãy tăng ngặt chỉ cần duy trì 1–2 biến trạng thái (ví dụ min_prefix) trong một vòng lặp O(N) duy nhất.',
      },
    ],
    syntaxComparison: [
      {
        title: 'Nhập mảng N phần tử nhanh chuẩn HSG',
        description: 'Đọc N và dãy N số nguyên có thể lên đến 2×10^5 phần tử.',
        cpp: `ios::sync_with_stdio(false);
cin.tie(nullptr);
int n; cin >> n;
vector<long long> a(n);
for (int i = 0; i < n; i++) cin >> a[i];`,
        python: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:n + 1]`,
      },
      {
        title: 'Sắp xếp & Đảo mảng',
        description: 'Sắp xếp tăng/giảm và xoay vòng k bước.',
        cpp: `sort(a.begin(), a.end());          // tăng dần
sort(a.rbegin(), a.rend());        // giảm dần
reverse(a.begin(), a.end());       // đảo ngược`,
        python: `a.sort()               # tăng dần
a.sort(reverse=True)   # giảm dần
a.reverse()            # đảo ngược`,
      },
    ],
    workedExample: {
      problemTitle: 'Hiệu lớn nhất theo thứ tự xuất hiện',
      statement: 'Cho dãy N số nguyên (2 ≤ N ≤ 10^5). Tìm giá trị lớn nhất của a[j] - a[i] với 0 ≤ i < j < N.',
      sampleInput: '6\n7 1 5 3 6 4',
      sampleOutput: '5',
      analysis:
        'Duyệt j từ 1 đến N-1, luôn giữ biến mn là giá trị nhỏ nhất trong đoạn [0..j-1]. Tại mỗi j, cập nhật ans = max(ans, a[j] - mn) rồi cập nhật mn = min(mn, a[j]). Chỉ mất O(N) thay vì hai vòng lặp O(N^2).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long mn = a[0], ans = a[1] - a[0];
    for (int j = 1; j < n; j++) {
        ans = max(ans, a[j] - mn);
        mn = min(mn, a[j]);
    }
    cout << ans;
    return 0;
}`,
      python: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:n + 1]
mn = a[0]
ans = a[1] - a[0]
for x in a[1:]:
    if x - mn > ans: ans = x - mn
    if x < mn: mn = x
print(ans)`,
    },
    commonPitfalls: [
      'Khởi tạo ans = 0 trong khi đáp án có thể là số âm (nên khởi tạo bằng phần tử đầu tiên hoặc -4e18).',
      'Truy cập ngoài biên a[n] hoặc a[-1] trong C++ gây Runtime Error hoặc kết quả sai ngẫu nhiên.',
      'Dùng list.insert(0, x) hoặc list.pop(0) trong vòng lặp Python có độ phức tạp O(N) mỗi lần → tổng O(N^2).',
    ],
    complexityNote: 'Duyệt tuyến tính O(N), sắp xếp O(N log N). Tránh hai vòng lặp lồng nhau khi N > 5000.',
  },
  {
    id: 'lt-lua-bo-vao-chuong',
    slug: 'lt-lua-bo-vao-chuong',
    order: 4,
    title: 'Chuyên đề lùa bò vào chuồng',
    shortTitle: 'Lùa bò vào chuồng',
    level: 'co_ban',
    summary:
      'Kỹ thuật mảng đánh dấu / đếm phân phối (Counting Array / Frequency Map) và ứng dụng Nguyên lý Dirichlet ("lùa bò vào chuồng") giúp giảm độ phức tạp từ O(N²) xuống O(N).',
    objectives: [
      'Hiểu tư tưởng dùng giá trị phần tử làm chỉ số "chuồng" cnt[x] để đếm tần suất trong O(1).',
      'Biết xử lý giá trị âm (dịch trục +OFFSET) và giá trị lớn tới 10^9 (dùng map/unordered_map hoặc dict/Counter).',
      'Giải nhanh bài toán đếm cặp có tổng K, đếm cặp chia hết cho K, tìm phần tử xuất hiện nhiều nhất, MEX và sắp xếp đếm.',
    ],
    coreConcepts: [
      {
        heading: '1. Tư tưởng "Lùa bò vào chuồng"',
        content:
          'Mỗi giá trị x trong dãy giống như một con bò, ta chuẩn bị sẵn các chuồng đánh số 0, 1, 2, ..., MAXV. Khi gặp phần tử x, ta tăng cnt[x] lên 1 ("lùa bò x vào chuồng x"). Sau 1 lần duyệt O(N), ta biết ngay mỗi giá trị xuất hiện bao nhiêu lần!',
      },
      {
        heading: '2. Xử lý số âm và số quá lớn',
        content:
          'Nếu -10^6 ≤ a[i] ≤ 10^6, chỉ cần dịch chỉ số bằng cnt[a[i] + 1000000]. Nếu |a[i]| lên tới 10^9 hoặc 10^18, không thể tạo mảng 10^9 ô nhớ — lúc đó dùng unordered_map / map trong C++ hoặc dict / collections.Counter trong Python.',
      },
      {
        heading: '3. Đếm cặp bằng chuồng tần suất & số dư',
        content:
          'Đếm số cặp (i < j) có a[i] == a[j]: mỗi chuồng có c con bò tạo ra c*(c-1)/2 cặp. Đếm cặp có tổng chia hết cho K: lùa từng số vào chuồng theo số dư r = ((a[i] % K) + K) % K, ghép chuồng r với chuồng (K - r) % K.',
      },
    ],
    syntaxComparison: [
      {
        title: 'Mảng đếm phân phối (giá trị nhỏ ≤ 10^6)',
        description: 'Đếm tần suất từng giá trị bằng mảng đánh dấu O(N + MAXV).',
        cpp: `const int MAXV = 1000000;
vector<int> cnt(MAXV + 1, 0);
for (int x : a) cnt[x]++;`,
        python: `cnt = [0] * (10**6 + 1)
for x in a:
    cnt[x] += 1`,
      },
      {
        title: 'Chuồng bằng bảng băm (giá trị lớn tới 10^9)',
        description: 'Đếm số cặp (i < j) thỏa a[i] + a[j] = S trong O(N).',
        cpp: `unordered_map<long long, long long> cnt;
long long ans = 0;
for (long long x : a) {
    ans += cnt[S - x];
    cnt[x]++;
}`,
        python: `from collections import defaultdict
cnt = defaultdict(int)
ans = 0
for x in a:
    ans += cnt[S - x]
    cnt[x] += 1`,
      },
    ],
    workedExample: {
      problemTitle: 'Đếm số cặp phần tử bằng nhau',
      statement: 'Cho dãy N số nguyên (1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9). Đếm số cặp chỉ số (i, j) với i < j sao cho a[i] = a[j].',
      sampleInput: '6\n1 2 1 3 2 1',
      sampleOutput: '4',
      analysis:
        'Lùa từng phần tử vào chuồng cnt[x]. Giá trị 1 xuất hiện 3 lần tạo 3×2/2 = 3 cặp; giá trị 2 xuất hiện 2 lần tạo 1 cặp; giá trị 3 xuất hiện 1 lần tạo 0 cặp. Tổng = 4 cặp. Độ phức tạp O(N).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    unordered_map<long long, long long> cnt;
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        ans += cnt[x];
        cnt[x]++;
    }
    cout << ans;
    return 0;
}`,
      python: `import sys
from collections import Counter
data = list(map(int, sys.stdin.read().split()))
cnt = Counter(data[1:data[0] + 1])
print(sum(c * (c - 1) // 2 for c in cnt.values()))`,
    },
    commonPitfalls: [
      'Kết quả đếm cặp có thể lên tới N*(N-1)/2 ≈ 2×10^10 khi N = 2×10^5 → BẮT BUỘC dùng kiểu long long trong C++.',
      'Quên cộng thêm K trước khi chia dư cho số âm trong C++: (-3) % 5 ra -3 thay vì 2. Luôn viết ((x % K) + K) % K.',
      'Khai báo mảng lớn cnt[1000005] cục bộ trong hàm main có thể gây tràn Stack → nên khai báo toàn cục hoặc dùng vector.',
    ],
    complexityNote: 'Mảng đếm đạt O(N + MAXV); bảng băm đạt O(N) trung bình. Rất hiệu quả cho hầu hết bài đếm cấp THCS.',
  },
  {
    id: 'lt-tim-doan-con',
    slug: 'lt-tim-doan-con',
    order: 5,
    title: 'Chuyên đề tìm đoạn con',
    shortTitle: 'Tìm đoạn con',
    level: 'trung_cap',
    summary:
      'Phân tích và giải trọn bộ các bài toán đoạn con liên tiếp: đoạn con liên tiếp tăng/giảm/bằng nhau, đoạn có tổng bằng K, tổng chia hết cho K, cân bằng 0–1 và đoạn con liên tiếp ngắn nhất/dài nhất.',
    objectives: [
      'Phân biệt rõ "đoạn con" (liên tiếp — subarray) với "dãy con" (không nhất thiết liên tiếp — subsequence).',
      'Nắm vững kỹ thuật quét 1 chiều (streak), kết hợp tổng tiền tố + bảng băm để đếm/tìm đoạn con tổng bằng K có cả số âm.',
      'Biến đổi bài toán cân bằng (số 0 bằng số 1, số chẵn bằng số lẻ) về bài toán đoạn con có tổng bằng 0.',
    ],
    coreConcepts: [
      {
        heading: '1. Đoạn con liên tiếp theo tính chất kề nhau',
        content:
          'Với đoạn tăng dần, đoạn toàn số dương hay đoạn phần tử bằng nhau: duy trì biến cur là độ dài đoạn đang xét kết thúc tại i. Nếu a[i] nối tiếp được với a[i-1] thì cur++, ngược lại đặt lại cur = 1 (hoặc 0).',
      },
      {
        heading: '2. Đoạn con có tổng bằng K (có cả số âm)',
        content:
          'Gọi P[i] = a[1] + ... + a[i] (P[0] = 0). Đoạn [l..r] có tổng bằng K khi và chỉ khi P[r] - P[l-1] = K ⇔ P[l-1] = P[r] - K. Dùng bảng băm lưu số lần xuất hiện (hoặc vị trí đầu tiên) của các giá trị P[0..r-1] để giải trong O(N).',
      },
      {
        heading: '3. Mẹo biến đổi về tổng bằng 0',
        content:
          'Tìm đoạn dài nhất có số lượng số 0 bằng số lượng số 1: thay mỗi số 0 thành -1, bài toán trở thành tìm đoạn dài nhất có tổng bằng 0 (lưu vị trí xuất hiện ĐẦU TIÊN của từng tổng tiền tố P[i]).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Đếm số đoạn con liên tiếp có tổng bằng K',
        description: 'Hoạt động đúng với cả dãy có số âm, số 0 và số dương.',
        cpp: `unordered_map<long long, long long> mp;
mp[0] = 1;
long long pref = 0, ans = 0;
for (long long x : a) {
    pref += x;
    if (mp.count(pref - K)) ans += mp[pref - K];
    mp[pref]++;
}`,
        python: `from collections import defaultdict
mp = defaultdict(int)
mp[0] = 1
pref = 0
ans = 0
for x in a:
    pref += x
    ans += mp[pref - K]
    mp[pref] += 1`,
      },
      {
        title: 'Tìm độ dài đoạn con dài nhất có tổng bằng K',
        description: 'Chỉ lưu vị trí xuất hiện ĐẦU TIÊN của mỗi giá trị pref.',
        cpp: `unordered_map<long long, int> firstPos;
firstPos[0] = -1;
long long pref = 0; int best = 0;
for (int i = 0; i < n; i++) {
    pref += a[i];
    if (firstPos.count(pref - K))
        best = max(best, i - firstPos[pref - K]);
    if (!firstPos.count(pref)) firstPos[pref] = i;
}`,
        python: `first_pos = {0: -1}
pref = 0
best = 0
for i, x in enumerate(a):
    pref += x
    if pref - K in first_pos:
        best = max(best, i - first_pos[pref - K])
    if pref not in first_pos:
        first_pos[pref] = i`,
      },
    ],
    workedExample: {
      problemTitle: 'Đoạn con dài nhất có số 0 bằng số 1',
      statement: 'Cho dãy nhị phân gồm N phần tử 0 hoặc 1 (1 ≤ N ≤ 2×10^5). Tìm độ dài lớn nhất của một đoạn liên tiếp có số lượng số 0 bằng số lượng số 1.',
      sampleInput: '7\n0 1 0 0 1 1 0',
      sampleOutput: '6',
      analysis:
        'Quy ước 0 → -1 và 1 → +1. Đoạn [l..r] cân bằng khi tổng bằng 0 ⇔ P[r] = P[l-1]. Lưu vị trí đầu tiên của mỗi tổng tiền tố (khởi tạo P[0] = 0 ở vị trí -1). Với ví dụ trên, đoạn [0..5] có 3 số 0 và 3 số 1 → độ dài 6.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    unordered_map<int, int> firstPos;
    firstPos[0] = -1;
    int pref = 0, best = 0;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        pref += (x == 1 ? 1 : -1);
        if (firstPos.count(pref)) best = max(best, i - firstPos[pref]);
        else firstPos[pref] = i;
    }
    cout << best;
    return 0;
}`,
      python: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
first_pos = {0: -1}
pref = best = 0
for i, x in enumerate(data[1:n + 1]):
    pref += 1 if x == 1 else -1
    if pref in first_pos:
        best = max(best, i - first_pos[pref])
    else:
        first_pos[pref] = i
print(best)`,
    },
    commonPitfalls: [
      'Quên khởi tạo mp[0] = 1 (hoặc firstPos[0] = -1) khiến bỏ sót các đoạn bắt đầu ngay từ chỉ số 0.',
      'Ghi đè firstPos[pref] = i mỗi lần gặp lại (làm đoạn bị ngắn đi — phải giữ nguyên vị trí xuất hiện ĐẦU TIÊN).',
      'Nhầm dùng hai con trỏ khi dãy có số âm (hai con trỏ chỉ đúng khi tổng đơn điệu, tức các phần tử không âm).',
    ],
    complexityNote: 'Kết hợp tổng tiền tố và bảng băm giải quyết hầu hết bài toán đoạn con trong O(N).',
  },
  {
    id: 'lt-day-con-lon-nhat',
    slug: 'lt-day-con-lon-nhat',
    order: 6,
    title: 'Chuyên đề tìm dãy con lớn nhất',
    shortTitle: 'Dãy con lớn nhất',
    level: 'trung_cap',
    summary:
      'Làm chủ nhóm bài toán tối ưu cực trị kinh điển trong đề HSG THCS: Thuật toán Kadane (tổng đoạn con lớn nhất), dãy con tăng dài nhất (LIS O(N log N)), tổng dãy con không kề nhau và tích đoạn con lớn nhất.',
    objectives: [
      'Cài đặt thành thạo thuật toán Kadane O(N) xử lý được cả dãy toàn số âm và biến thể mảng vòng tròn.',
      'Nắm vững quy hoạch động LIS O(N²) và tối ưu lên O(N log N) bằng tìm kiếm nhị phân (lower_bound / bisect_left).',
      'Giải bài toán chọn phần tử không kề nhau (House Robber) và tích đoạn con lớn nhất bằng theo dõi đồng thời max và min.',
    ],
    coreConcepts: [
      {
        heading: '1. Thuật toán Kadane cho đoạn con có tổng lớn nhất',
        content:
          'Gọi cur là tổng lớn nhất của đoạn con kết thúc đúng tại vị trí i. Khi sang phần tử a[i], ta có hai lựa chọn: bắt đầu đoạn mới từ a[i], hoặc nối tiếp đoạn trước (cur + a[i]). Vậy cur = max(a[i], cur + a[i]), và ans = max(ans, cur).',
      },
      {
        heading: '2. Dãy con tăng dài nhất (LIS) trong O(N log N)',
        content:
          'Duy trì mảng tails, trong đó tails[k] là giá trị kết thúc NHỎ NHẤT có thể của một dãy con tăng có độ dài k+1. Với mỗi x: tìm vị trí đầu tiên >= x (tăng ngặt: lower_bound) hoặc > x (không giảm: upper_bound) trong tails để thay thế hoặc thêm vào cuối. Độ dài tails chính là đáp án!',
      },
      {
        heading: '3. Dãy con không kề nhau có tổng lớn nhất',
        content:
          'Gọi dp[i] là tổng lớn nhất khi xét đến phần tử thứ i (không chọn 2 phần tử liên tiếp). Ta có dp[i] = max(dp[i-1], dp[i-2] + a[i]). Chỉ cần hai biến prev2, prev1 là đủ O(1) bộ nhớ.',
      },
    ],
    syntaxComparison: [
      {
        title: 'Thuật toán Kadane O(N)',
        description: 'Tìm tổng đoạn con khác rỗng lớn nhất (đúng cả khi toàn số âm).',
        cpp: `long long cur = a[0], best = a[0];
for (int i = 1; i < n; i++) {
    cur = max(a[i], cur + a[i]);
    best = max(best, cur);
}`,
        python: `cur = best = a[0]
for x in a[1:]:
    cur = x if x > cur + x else cur + x
    if cur > best:
        best = cur`,
      },
      {
        title: 'Dãy con tăng ngặt dài nhất (LIS) O(N log N)',
        description: 'Dùng lower_bound (C++) và bisect_left (Python).',
        cpp: `vector<long long> tails;
for (long long x : a) {
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x);
    else *it = x;
}
cout << tails.size();`,
        python: `from bisect import bisect_left
tails = []
for x in a:
    pos = bisect_left(tails, x)
    if pos == len(tails): tails.append(x)
    else: tails[pos] = x
print(len(tails))`,
      },
    ],
    workedExample: {
      problemTitle: 'Dãy con tăng ngặt dài nhất (LIS)',
      statement: 'Cho dãy N số nguyên (1 ≤ N ≤ 10^5). Tìm độ dài dãy con tăng ngặt dài nhất (các phần tử không nhất thiết liên tiếp).',
      sampleInput: '8\n3 1 5 2 6 4 9 7',
      sampleOutput: '4',
      analysis:
        'Dãy con tăng ngặt dài nhất ví dụ là [1, 2, 4, 7] hoặc [1, 2, 6, 9] có độ dài 4. Cách O(N^2) sẽ TLE với N = 10^5, còn cách duy trì mảng tails + tìm kiếm nhị phân chạy chỉ mất O(N log N) ≈ 15ms.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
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
      python: `import sys
from bisect import bisect_left
data = list(map(int, sys.stdin.read().split()))
tails = []
for x in data[1:data[0] + 1]:
    i = bisect_left(tails, x)
    if i == len(tails): tails.append(x)
    else: tails[i] = x
print(len(tails))`,
    },
    commonPitfalls: [
      'Trong Kadane, khởi tạo best = 0 sẽ sai nếu đề yêu cầu đoạn con khác rỗng và mảng toàn số âm.',
      'Nhầm lower_bound (tăng ngặt: a < b) với upper_bound (không giảm: a ≤ b) trong bài LIS.',
      'Trong bài tích đoạn con lớn nhất, quên lưu đồng thời tích NHỎ NHẤT (vì số âm nhân số âm ra số dương lớn nhất).',
    ],
    complexityNote: 'Kadane: O(N); LIS tối ưu: O(N log N); DP không kề nhau: O(N) thời gian, O(1) bộ nhớ.',
  },
  {
    id: 'lt-chuong-trinh-con',
    slug: 'lt-chuong-trinh-con',
    order: 7,
    title: 'Chuyên đề chương trình con (Hàm & Thủ tục)',
    shortTitle: 'Chương trình con',
    level: 'co_ban',
    summary:
      'Tổ chức mã nguồn khoa học bằng hàm (function), truyền tham trị/tham chiếu, đệ quy cơ bản và tách bài toán phức tạp thành các khối nhỏ tái sử dụng dễ kiểm lỗi.',
    objectives: [
      'Viết hàm có giá trị trả về và thủ tục (void) gọn gàng, đặt tên rõ nghĩa trong C++ và Python.',
      'Hiểu truyền tham trị vs tham chiếu (& trong C++), phạm vi biến cục bộ và toàn cục.',
      'Ứng dụng tách hàm cho các bài toán tổ hợp số học: số đối xứng, số nguyên tố, tổng chữ số, chuyển hệ cơ số và đệ quy cơ bản.',
    ],
    coreConcepts: [
      {
        heading: '1. Vì sao phải viết chương trình con trong thi HSG?',
        content:
          'Chia bài toán lớn thành các hàm nhỏ như isPrime(x), sumDigits(x), reverseNum(x), gcd(a, b) giúp code ngắn đi một nửa, cực dễ đọc, dễ gỡ lỗi từng phần và tái sử dụng nhiều lần mà không sao chép code.',
      },
      {
        heading: '2. Tham trị, tham chiếu và tránh sao chép mảng lớn',
        content:
          'Trong C++, nếu truyền vector<int> a vào hàm không có dấu &, máy sẽ SAO CHÉP toàn bộ mảng mỗi lần gọi hàm → rất dễ TLE! Hãy luôn truyền const vector<int>& a (hoặc vector<int>& a nếu cần sửa).',
      },
      {
        heading: '3. Đệ quy có điều kiện dừng và ghi nhớ (Memoization)',
        content:
          'Một hàm đệ quy bắt buộc có 2 phần: (1) Điều kiện dừng (base case) và (2) Bước gọi lại chính nó trên bài toán nhỏ hơn. Khi bài toán con lặp lại nhiều lần (như Fibonacci, leo cầu thang), nhớ lưu mảng ghi nhớ để tránh bùng nổ O(2^N).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Hàm kiểm tra số đối xứng và tổng chữ số',
        description: 'Tách thành 2 hàm nhỏ gọn, độc lập nhau.',
        cpp: `long long revNum(long long n) {
    long long r = 0;
    while (n > 0) { r = r * 10 + n % 10; n /= 10; }
    return r;
}
bool isPal(long long n) { return n == revNum(n); }`,
        python: `def rev_num(n: int) -> int:
    r = 0
    while n > 0:
        r = r * 10 + n % 10
        n //= 10
    return r

def is_pal(n: int) -> bool:
    return n == rev_num(n)`,
      },
      {
        title: 'Truyền tham chiếu mảng (C++) / list (Python)',
        description: 'Tránh copy O(N) khi truyền mảng vào hàm.',
        cpp: `long long sumArr(const vector<long long>& a) {
    long long s = 0;
    for (long long x : a) s += x;
    return s;
}`,
        python: `def sum_arr(a: list[int]) -> int:
    return sum(a)`,
      },
    ],
    workedExample: {
      problemTitle: 'Đếm số "Đẹp" trong đoạn [L, R]',
      statement: 'Một số nguyên dương được gọi là "Đẹp" nếu nó vừa là số đối xứng vừa có tổng các chữ số chia hết cho 10. Đếm số lượng số đẹp trong [L, R] (1 ≤ L ≤ R ≤ 10^5).',
      sampleInput: '1 1000',
      sampleOutput: '9',
      analysis:
        'Tách 2 hàm độc lập: isPal(x) kiểm tra đối xứng và sumDigits(x) tính tổng chữ số. Trong main chỉ cần duyệt x từ L đến R và kiểm tra if (isPal(x) && sumDigits(x) % 10 == 0). Code cực sạch và dễ kiểm chứng.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
bool isPal(int x) {
    int orig = x, r = 0;
    while (x > 0) { r = r * 10 + x % 10; x /= 10; }
    return r == orig;
}
int sumDigits(int x) {
    int s = 0;
    while (x > 0) { s += x % 10; x /= 10; }
    return s;
}
int main() {
    int L, R, cnt = 0;
    cin >> L >> R;
    for (int x = L; x <= R; x++)
        if (isPal(x) && sumDigits(x) % 10 == 0) cnt++;
    cout << cnt;
    return 0;
}`,
      python: `def is_pal(x):
    s = str(x)
    return s == s[::-1]

def sum_digits(x):
    return sum(int(c) for c in str(x))

L, R = map(int, input().split())
print(sum(1 for x in range(L, R + 1) if is_pal(x) and sum_digits(x) % 10 == 0))`,
    },
    commonPitfalls: [
      'Quên từ khóa & khi truyền vector/string vào hàm C++, gây sao chép dữ liệu và bị TLE.',
      'Quên lệnh return trên một nhánh của hàm có kiểu trả về trong C++.',
      'Trong Python, giới hạn đệ quy mặc định là 1000 tầng — cần sys.setrecursionlimit(10**6) nếu đệ quy sâu.',
    ],
    complexityNote: 'Tách chương trình con không làm chậm chương trình nếu truyền tham chiếu hợp lý.',
  },
  {
    id: 'lt-duyet-quay-lui',
    slug: 'lt-duyet-quay-lui',
    order: 8,
    title: 'Chuyên đề Duyệt quay lui (Backtracking)',
    shortTitle: 'Duyệt quay lui',
    level: 'nang_cao',
    summary:
      'Xây dựng thuật toán quay lui kết hợp nhánh cận: sinh xâu nhị phân, hoán vị, tổ hợp chập K, phân tích số thành tổng, bài toán tập con có tổng S, N quân hậu và tìm đường trên lưới.',
    objectives: [
      'Nắm vững khuôn mẫu 3 bước của quay lui: Chọn (Try) → Đệ quy bước kế → Hoàn trả trạng thái (Unchoose).',
      'Áp dụng thành thạo mảng đánh dấu used[], cột/đường chéo cho bài toán N-Hậu và bảng 2 chiều cho mê cung.',
      'Biết kỹ thuật cắt tỉa nhánh cận (pruning) để tăng tốc độ chạy lên hàng chục lần.',
    ],
    coreConcepts: [
      {
        heading: '1. Khuôn mẫu vàng của Quay lui',
        content:
          'Tại bước i, duyệt mọi ứng viên v hợp lệ cho vị trí i: ghi nhận x[i] = v (và đánh dấu đã dùng), gọi đệ quy Try(i + 1), sau khi quay về thì bỏ đánh dấu để thử ứng viên tiếp theo. Khi i > N (hoặc đạt mục tiêu), cập nhật kết quả.',
      },
      {
        heading: '2. Nhánh cận (Branch & Bound)',
        content:
          'Luôn kiểm tra điều kiện sớm để dừng nhánh vô vọng: ví dụ tìm tập con có tổng S với các số dương thì ngay khi curSum > S hoặc curSum + remainingSum < S phải return ngay lập tức!',
      },
      {
        heading: '3. Đường chéo trong bài toán N quân hậu',
        content:
          'Trên bàn cờ N×N, ô (r, c) thuộc đường chéo chính có hiệu (r - c + N) không đổi và đường chéo phụ có tổng (r + c) không đổi. Dùng 3 mảng đánh dấu col[c], diag1[r - c + N], diag2[r + c] giúp kiểm tra hợp lệ chỉ trong O(1).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Sinh tổ hợp chập K của 1..N theo thứ tự từ điển',
        description: 'Duyệt v từ start đến N - (K - idx) + 1 (cắt nhánh chuẩn).',
        cpp: `void Try(int start, int k, int n, vector<int>& cur) {
    if ((int)cur.size() == k) {
        // xử lý nghiệm cur
        return;
    }
    int need = k - (int)cur.size();
    for (int v = start; v <= n - need + 1; v++) {
        cur.push_back(v);
        Try(v + 1, k, n, cur);
        cur.pop_back();
    }
}`,
        python: `def backtrack(start, cur):
    if len(cur) == k:
        ans.append(cur[:])
        return
    need = k - len(cur)
    for v in range(start, n - need + 2):
        cur.append(v)
        backtrack(v + 1, cur)
        cur.pop()`,
      },
      {
        title: 'Quay lui trên lưới 2 chiều (4 hướng)',
        description: 'Đánh dấu visited trước khi đi và bỏ đánh dấu khi quay lui.',
        cpp: `int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};
// Trong dfs(r, c):
vis[r][c] = true;
for (int d = 0; d < 4; d++) {
    int nr = r + dx[d], nc = c + dy[d];
    if (inBounds && !vis[nr][nc] && grid[nr][nc] == 0) dfs(nr, nc);
}
vis[r][c] = false;`,
        python: `for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
    nr, nc = r + dr, c + dc
    if 0 <= nr < R and 0 <= nc < C and not vis[nr][nc] and grid[nr][nc] == 0:
        vis[nr][nc] = True
        dfs(nr, nc)
        vis[nr][nc] = False`,
      },
    ],
    workedExample: {
      problemTitle: 'Đếm số cách xếp N quân hậu',
      statement: 'Cho bàn cờ kích thước N×N (1 ≤ N ≤ 11). Đếm số cách đặt N quân hậu sao cho không có hai quân nào ăn nhau.',
      sampleInput: '8',
      sampleOutput: '92',
      analysis:
        'Đặt từng quân hậu lần lượt trên từng hàng r = 0..N-1. Ở mỗi hàng r, thử mọi cột c = 0..N-1 chưa bị khống chế bởi col[c], diag1[r - c + N] và diag2[r + c]. Nhờ kiểm tra O(1), với N = 11 chạy rất nhanh.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n, ans = 0;
bool col[20], d1[40], d2[40];
void Try(int r) {
    if (r == n) { ans++; return; }
    for (int c = 0; c < n; c++) {
        if (!col[c] && !d1[r - c + n] && !d2[r + c]) {
            col[c] = d1[r - c + n] = d2[r + c] = true;
            Try(r + 1);
            col[c] = d1[r - c + n] = d2[r + c] = false;
        }
    }
}
int main() {
    cin >> n;
    Try(0);
    cout << ans;
    return 0;
}`,
      python: `n = int(input())
col = [False] * n
d1 = [False] * (2 * n)
d2 = [False] * (2 * n)
ans = 0
def solve(r):
    global ans
    if r == n:
        ans += 1
        return
    for c in range(n):
        if not col[c] and not d1[r - c + n] and not d2[r + c]:
            col[c] = d1[r - c + n] = d2[r + c] = True
            solve(r + 1)
            col[c] = d1[r - c + n] = d2[r + c] = False
solve(0)
print(ans)`,
    },
    commonPitfalls: [
      'Quên khôi phục trạng thái (used[v] = false / cur.pop_back()) sau lời gọi đệ quy.',
      'Để bài toán in nghiệm nhưng quên đảm bảo thứ tự từ điển (cần sắp xếp đầu vào hoặc duyệt ứng viên tăng dần).',
      'Thiếu cắt nhánh cận khiến chạy TLE với N = 15..20.',
    ],
    complexityNote: 'Độ phức tạp thường là O(2^N), O(N!) hoặc O(C(N, K)); phù hợp N ≤ 20 (nhị phân) hoặc N ≤ 10–11 (hoán vị/N-hậu).',
  },
  {
    id: 'lt-chia-de-tri',
    slug: 'lt-chia-de-tri',
    order: 9,
    title: 'Chuyên đề chia để trị (Divide & Conquer)',
    shortTitle: 'Chia để trị',
    level: 'nang_cao',
    summary:
      'Chia bài toán lớn thành các bài toán con độc lập cỡ một nửa rồi tổng hợp kết quả: lũy thừa nhị phân O(log B), nhân Ấn Độ, đếm nghịch thế bằng Merge Sort O(N log N), nhân ma trận và bài toán gấp đôi xâu/dãy.',
    objectives: [
      'Cài đặt thành thạo lũy thừa nhị phân (a^b mod m) và nhân nhanh chống tràn số 64-bit.',
      'Sử dụng Sắp xếp trộn (Merge Sort) để đếm số cặp nghịch thế trong O(N log N).',
      'Giải các bài toán tìm ký tự/giá trị thứ K trong dãy sinh theo quy luật chia đôi (Fibonacci word, dãy gấp đôi, đường đi cây nhị phân).',
    ],
    coreConcepts: [
      {
        heading: '1. Ba bước của Chia để trị',
        content:
          '(1) Chia (Divide): tách bài toán cỡ N thành các phần cỡ N/2. (2) Trị (Conquer): giải đệ quy từng phần cho đến trường hợp cơ sở. (3) Tổng hợp (Combine): ghép kết quả các phần con thành nghiệm chung.',
      },
      {
        heading: '2. Lũy thừa nhị phân O(log B)',
        content:
          'Thay vì nhân a với chính nó B lần mất O(B), ta dùng đẳng thức: a^B = (a^(B/2))^2 nếu B chẵn, và a * (a^(B/2))^2 nếu B lẻ. Với B = 10^18 chỉ mất tối đa 60 bước nhân!',
      },
      {
        heading: '3. Đếm cặp nghịch thế bằng Merge Sort',
        content:
          'Khi trộn hai nửa đã sắp xếp [L..M] và [M+1..R]: nếu a[j] < a[i], thì a[j] nhỏ hơn TOÀN BỘ các phần tử từ i đến M (vì nửa trái đã tăng dần) → cộng ngay (M - i + 1) vào số cặp nghịch thế!',
      },
    ],
    syntaxComparison: [
      {
        title: 'Lũy thừa nhị phân (a^b mod m)',
        description: 'Chạy trong O(log b), không sợ b = 10^18.',
        cpp: `long long modPow(long long a, long long b, long long m) {
    long long res = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1) res = (res * a) % m;
        a = (a * a) % m;
        b >>= 1;
    }
    return res;
}`,
        python: `# Python có sẵn pow(a, b, m) viết bằng C cực nhanh!
ans = pow(a, b, m)`,
      },
      {
        title: 'Đếm nghịch thế trong bước trộn Merge Sort',
        description: 'Mỗi khi lấy phần tử từ nửa phải, cộng số phần tử còn lại của nửa trái.',
        cpp: `if (a[i] <= a[j]) tmp.push_back(a[i++]);
else {
    tmp.push_back(a[j++]);
    inv += (mid - i + 1);
}`,
        python: `if a[i] <= a[j]:
    tmp.append(a[i]); i += 1
else:
    tmp.append(a[j]); j += 1
    inv += mid - i + 1`,
      },
    ],
    workedExample: {
      problemTitle: 'Tính lũy thừa nhanh A^B mod M',
      statement: 'Cho 3 số nguyên A, B, M (0 ≤ A, B ≤ 10^18, 1 ≤ M ≤ 10^9). Tính (A^B) mod M.',
      sampleInput: '2 10 1000',
      sampleOutput: '24',
      analysis:
        '2^10 = 1024, chia dư cho 1000 được 24. Dùng vòng lặp bình phương và nhân liên tiếp theo biểu diễn nhị phân của B, mỗi phép nhân đều chia dư ngay cho M để không tràn long long.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b, m;
    cin >> a >> b >> m;
    long long res = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1) res = (res * a) % m;
        a = (a * a) % m;
        b >>= 1;
    }
    cout << res;
    return 0;
}`,
      python: `a, b, m = map(int, input().split())
print(pow(a, b, m))`,
    },
    commonPitfalls: [
      'Quên xử lý trường hợp m = 1 (khi đó 1 % m = 0, nếu khởi tạo res = 1 sẽ in sai ra 1 khi b = 0).',
      'Khi M > 10^9 (tới 10^18), phép (res * a) % m bị tràn long long trong C++ → phải dùng (__int128)res * a % m hoặc nhân Ấn Độ.',
      'Trong đếm nghịch thế, dùng <= khi so sánh a[i] <= a[j] để không tính nhầm hai phần tử bằng nhau là nghịch thế.',
    ],
    complexityNote: 'Chia đôi mỗi bước cho độ phức tạp O(log N); kết hợp trộn tuyến tính cho O(N log N).',
  },
  {
    id: 'lt-xau-ki-tu',
    slug: 'lt-xau-ki-tu',
    order: 10,
    title: 'Chuyên đề xâu kí tự',
    shortTitle: 'Xâu kí tự',
    level: 'trung_cap',
    summary:
      'Làm chủ toàn diện xử lý xâu kí tự trong đề thi HSG THCS: mã ASCII, chuẩn hóa khoảng trắng/chữ hoa-thường, tách từ, tách số trong xâu, nén RLE, mật mã Caesar và đếm tần suất 26 chữ cái.',
    objectives: [
      'Đọc trọn dòng có dấu cách an toàn bằng getline(cin, s) (C++) và sys.stdin.readline() (Python).',
      'Chuyển đổi linh hoạt giữa ký tự và mã ASCII (c - "a", c - "0") để xử lý trong O(N).',
      'Giải gọn các bài toán chuẩn hóa tên riêng, đếm từ, tách số nguyên trong xâu, kiểm tra đảo chữ (anagram) và nén xâu.',
    ],
    coreConcepts: [
      {
        heading: '1. Bản chất xâu kí tự và bảng mã ASCII',
        content:
          'Xâu là mảng các ký tự. Ký tự chữ số "0".."9" nằm liên tiếp (48..57), chữ hoa "A".."Z" (65..90), chữ thường "a".."z" (97..122). Vì vậy để biến chữ thường c thành chỉ số 0..25 ta lấy c - "a", biến chữ số c thành giá trị nguyên lấy c - "0".',
      },
      {
        heading: '2. Lưu ý khi đọc dòng có khoảng trắng (getline)',
        content:
          'Trong C++, nếu đọc số bằng cin >> n rồi đọc dòng tiếp theo bằng getline(cin, s), ký tự xuống dòng "\\n" còn sót lại sẽ khiến getline đọc xâu rỗng! Luôn dùng cin >> ws; trước getline(cin, s) hoặc ignore().',
      },
      {
        heading: '3. Tránh cộng xâu gây O(N²)',
        content:
          'Trong C++, s = s + c tạo bản sao mới mỗi lần → O(N²); hãy luôn dùng s.push_back(c) hoặc s += c. Trong Python, xâu là bất biến nên không nối str += c trong vòng lặp lớn — hãy append vào list rồi "".join(res) cuối cùng!',
      },
    ],
    syntaxComparison: [
      {
        title: 'Đọc cả dòng và tách từ bằng khoảng trắng',
        description: 'Chuẩn hóa dấu cách thừa và đếm số từ.',
        cpp: `string line;
getline(cin, line);
stringstream ss(line);
string w;
vector<string> words;
while (ss >> w) words.push_back(w);`,
        python: `line = input()
words = line.split()`,
      },
      {
        title: 'Đếm tần suất 26 chữ cái thường',
        description: 'Mảng 26 phần tử chạy O(N).',
        cpp: `int cnt[26] = {0};
for (char c : s) {
    if (isalpha(c)) cnt[tolower(c) - 'a']++;
}`,
        python: `cnt = [0] * 26
for ch in s.lower():
    if 'a' <= ch <= 'z':
        cnt[ord(ch) - ord('a')] += 1`,
      },
    ],
    workedExample: {
      problemTitle: 'Nén xâu theo độ dài loạt (RLE)',
      statement: 'Cho xâu chỉ gồm chữ cái in hoa (độ dài ≤ 10^5). Nén các ký tự giống nhau liên tiếp thành <ký tự><số lần> (nếu chỉ xuất hiện 1 lần vẫn ghi số 1).',
      sampleInput: 'AAABBCAAAA',
      sampleOutput: 'A3B2C1A4',
      analysis:
        'Duyệt từ đầu đến cuối xâu: đếm số ký tự giống nhau liên tiếp bằng vòng lặp nhóm, sau đó nối ký tự cùng số đếm vào kết quả. Mỗi ký tự chỉ xét đúng 1 lần → O(N).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, res;
    cin >> s;
    for (int i = 0; i < (int)s.size(); ) {
        int j = i;
        while (j < (int)s.size() && s[j] == s[i]) j++;
        res.push_back(s[i]);
        res += to_string(j - i);
        i = j;
    }
    cout << res;
    return 0;
}`,
      python: `s = input().strip()
res = []
i = 0
n = len(s)
while i < n:
    j = i
    while j < n and s[j] == s[i]:
        j += 1
    res.append(f"{s[i]}{j - i}")
    i = j
print("".join(res))`,
    },
    commonPitfalls: [
      'File test trên Windows đôi khi có ký tự "\\r" cuối dòng khi dùng getline → nhớ xóa "\\r" ở cuối nếu có.',
      'Quên cộng đoạn số cuối cùng khi tách số trong xâu (ví dụ xâu kết thúc bằng chữ số "abc123").',
      'Nối xâu trực tiếp bằng += trong Python khi độ dài 10^5 dễ chậm → luôn dùng list + "".join().',
    ],
    complexityNote: 'Các thao tác duyệt, đếm tần suất, nén xâu và tách từ đều tối ưu ở O(N).',
  },
  {
    id: 'lt-xau-con',
    slug: 'lt-xau-con',
    order: 11,
    title: 'Chuyên đề xâu con',
    shortTitle: 'Xâu con',
    level: 'trung_cap',
    summary:
      'Chinh phục bài toán xâu con liên tiếp (substring) và xâu con không liên tiếp (subsequence): tìm mẫu khớp (KMP/Z), xâu con đối xứng dài nhất, xâu con không lặp ký tự, xâu con chung dài nhất (LCS) và đếm số lần xuất hiện.',
    objectives: [
      'Phân biệt xâu con liên tiếp (substring) và xâu con không liên tiếp (subsequence).',
      'Áp dụng mở rộng từ tâm O(N²) cho xâu con đối xứng và cửa sổ trượt O(N) cho xâu con không lặp ký tự.',
      'Sử dụng thuật toán KMP (hàm tiền tố pi) để tìm khớp mẫu trong O(N + M) và quy hoạch động LCS cho 2 xâu.',
    ],
    coreConcepts: [
      {
        heading: '1. Mở rộng từ tâm cho xâu con đối xứng',
        content:
          'Mọi xâu con đối xứng đều có tâm: hoặc tại 1 ký tự s[i] (độ dài lẻ), hoặc giữa 2 ký tự s[i], s[i+1] (độ dài chẵn). Thử mở rộng hai đầu l--, r++ từ tất cả 2N-1 tâm sẽ tìm được xâu con đối xứng dài nhất và đếm tổng số xâu con đối xứng rất gọn.',
      },
      {
        heading: '2. Xâu con không liên tiếp (Subsequence)',
        content:
          'Để kiểm tra T có là xâu con không liên tiếp của S hay không, chỉ cần hai con trỏ i (trên S) và j (trên T): mỗi khi S[i] == T[j] thì tăng j. Sau vòng lặp, nếu j == |T| thì YES — chỉ tốn O(|S|).',
      },
      {
        heading: '3. Tìm kiếm mẫu nhanh bằng KMP (Prefix Function)',
        content:
          'Khi S và P dài tới 10^5, duyệt khớp từng vị trí mất O(|S|×|P|) sẽ TLE (ví dụ toàn chữ "a"). Thuật toán KMP tính mảng tiền tố pi[] cho xâu P + "#" + S giúp tìm mọi vị trí xuất hiện trong O(|S| + |P|).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Xâu con liên tiếp dài nhất không có ký tự lặp',
        description: 'Cập nhật vị trí xuất hiện gần nhất last[c] trong O(N).',
        cpp: `vector<int> last(256, -1);
int l = 0, best = 0;
for (int r = 0; r < (int)s.size(); r++) {
    l = max(l, last[(unsigned char)s[r]] + 1);
    last[(unsigned char)s[r]] = r;
    best = max(best, r - l + 1);
}`,
        python: `last = {}
l = best = 0
for r, ch in enumerate(s):
    if ch in last and last[ch] >= l:
        l = last[ch] + 1
    last[ch] = r
    if r - l + 1 > best:
        best = r - l + 1`,
      },
      {
        title: 'Hàm tiền tố KMP (đếm mẫu P trong xâu S)',
        description: 'Tạo xâu t = P + "#" + S, các vị trí có pi[i] == |P| là vị trí khớp.',
        cpp: `string t = P + "#" + S;
vector<int> pi(t.size(), 0);
int cnt = 0;
for (int i = 1; i < (int)t.size(); i++) {
    int j = pi[i - 1];
    while (j > 0 && t[i] != t[j]) j = pi[j - 1];
    if (t[i] == t[j]) j++;
    pi[i] = j;
    if (j == (int)P.size()) cnt++;
}`,
        python: `t = P + "#" + S
pi = [0] * len(t)
cnt = 0
for i in range(1, len(t)):
    j = pi[i - 1]
    while j > 0 and t[i] != t[j]:
        j = pi[j - 1]
    if t[i] == t[j]:
        j += 1
    pi[i] = j
    if j == len(P):
        cnt += 1`,
      },
    ],
    workedExample: {
      problemTitle: 'Độ dài xâu con đối xứng dài nhất',
      statement: 'Cho xâu S chỉ gồm chữ cái thường (1 ≤ |S| ≤ 2000). Tìm độ dài xâu con liên tiếp đối xứng dài nhất của S.',
      sampleInput: 'babad',
      sampleOutput: '3',
      analysis:
        'Duyệt từng vị trí i làm tâm: mở rộng (i, i) cho đối xứng lẻ và (i, i+1) cho đối xứng chẵn. Trong "babad", tâm tại a ("bab") và tâm tại b ("aba") đều cho độ dài 3. Độ phức tạp O(N^2), bộ nhớ O(1).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    int n = s.size(), best = 1;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
        best = max(best, r - l - 1);
    };
    for (int i = 0; i < n; i++) {
        expand(i, i);
        expand(i, i + 1);
    }
    cout << best;
    return 0;
}`,
      python: `s = input().strip()
n = len(s)
best = 1
for i in range(n):
    for l, r in ((i, i), (i, i + 1)):
        while l >= 0 and r < n and s[l] == s[r]:
            l -= 1; r += 1
        best = max(best, r - l - 1)
print(best)`,
    },
    commonPitfalls: [
      'Nhầm số lần xuất hiện có gối lên nhau ("aa" trong "aaa" xuất hiện 2 lần) với không gối lên nhau (1 lần).',
      'Trong C++, s.substr(l, len) nhận tham số thứ 2 là ĐỘ DÀI, không phải vị trí kết thúc như Python s[l:r].',
      'Khi dùng KMP tạo P + "#" + S, đảm bảo ký tự ngăn cách "#" không xuất hiện trong bảng chữ cái của dữ liệu.',
    ],
    complexityNote: 'Hai con trỏ / Sliding Window / KMP đạt O(N); mở rộng từ tâm và LCS đạt O(N²).',
  },
  {
    id: 'lt-mang-cong-don',
    slug: 'lt-mang-cong-don',
    order: 12,
    title: 'Chuyên đề mảng cộng dồn (Prefix Sum & Mảng hiệu)',
    shortTitle: 'Mảng cộng dồn',
    level: 'trung_cap',
    summary:
      'Kỹ thuật cốt lõi biến truy vấn tổng đoạn O(N) thành O(1): mảng cộng dồn 1 chiều, mảng cộng dồn 2 chiều (ma trận con), mảng hiệu (Difference Array) cập nhật đoạn O(1) và đếm đoạn chia hết cho K.',
    objectives: [
      'Xây dựng mảng cộng dồn 1D P[i] = P[i-1] + a[i] để trả lời Q = 2×10^5 truy vấn tổng đoạn [L, R] trong O(1).',
      'Áp dụng mảng hiệu D[L] += v, D[R+1] -= v để cộng một giá trị vào Q đoạn bất kỳ chỉ trong O(N + Q).',
      'Thành thạo công thức bao hàm – loại trừ cho mảng cộng dồn 2 chiều tính tổng hình chữ nhật con O(1).',
    ],
    coreConcepts: [
      {
        heading: '1. Mảng cộng dồn 1 chiều (1-indexed)',
        content:
          'Đặt P[0] = 0 và P[i] = P[i-1] + a[i] với i = 1..N. Khi đó tổng đoạn từ L đến R là: Sum(L, R) = P[R] - P[L - 1]. Dùng chỉ số từ 1 giúp không bao giờ phải viết if (L == 0)!',
      },
      {
        heading: '2. Mảng hiệu (Difference Array) cho bài toán cập nhật đoạn',
        content:
          'Khi đề cho Q thao tác "cộng thêm V vào mọi phần tử từ L đến R" rồi cuối cùng hỏi mảng kết quả: thay vì vòng lặp L..R mất O(N×Q), ta chỉ thực hiện D[L] += V và D[R+1] -= V. Cuối cùng lấy cộng dồn mảng D là ra mảng gốc trong O(N + Q)!',
      },
      {
        heading: '3. Mảng cộng dồn 2 chiều (Ma trận con)',
        content:
          'P[i][j] = a[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]. Tổng hình chữ nhật từ (r1, c1) đến (r2, c2) là: P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1].',
      },
    ],
    syntaxComparison: [
      {
        title: 'Mảng cộng dồn 1D (1-indexed)',
        description: 'Trả lời Q truy vấn tổng đoạn [L, R] trong O(1).',
        cpp: `vector<long long> P(n + 1, 0);
for (int i = 1; i <= n; i++) {
    long long x; cin >> x;
    P[i] = P[i - 1] + x;
}
// Truy vấn [L, R]:
long long ans = P[R] - P[L - 1];`,
        python: `P = [0] * (n + 1)
for i in range(1, n + 1):
    P[i] = P[i - 1] + a[i - 1]
# Truy vấn [L, R]:
ans = P[R] - P[L - 1]`,
      },
      {
        title: 'Mảng hiệu cập nhật Q đoạn [L, R] tăng thêm V',
        description: 'Mỗi truy vấn O(1), khôi phục mảng cuối O(N).',
        cpp: `vector<long long> D(n + 2, 0);
// Mỗi truy vấn (L, R, V):
D[L] += V; D[R + 1] -= V;
// Khôi phục:
for (int i = 1; i <= n; i++) D[i] += D[i - 1];`,
        python: `D = [0] * (n + 2)
# Mỗi truy vấn (L, R, V):
D[L] += V
D[R + 1] -= V
# Khôi phục:
for i in range(1, n + 1):
    D[i] += D[i - 1]`,
      },
    ],
    workedExample: {
      problemTitle: 'Cộng đồng loạt trên Q đoạn',
      statement: 'Cho mảng N phần tử ban đầu đều bằng 0 và Q thao tác (1 ≤ N, Q ≤ 2×10^5). Mỗi thao tác tăng các phần tử từ L đến R thêm V. In ra giá trị lớn nhất của mảng sau Q thao tác.',
      sampleInput: '5 3\n1 3 10\n2 5 5\n3 4 7',
      sampleOutput: '22',
      analysis:
        'Dùng mảng hiệu D cỡ N+2: mỗi thao tác thực hiện D[L] += V và D[R+1] -= V. Sau đó tính cộng dồn cur += D[i] và lấy max. Với ví dụ trên, mảng sau cùng là [10, 15, 22, 12, 5] → max = 22. Độ phức tạp O(N + Q).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> D(n + 2, 0);
    while (q--) {
        int l, r; long long v;
        cin >> l >> r >> v;
        D[l] += v;
        D[r + 1] -= v;
    }
    long long cur = 0, ans = LLONG_MIN;
    for (int i = 1; i <= n; i++) {
        cur += D[i];
        ans = max(ans, cur);
    }
    cout << ans;
    return 0;
}`,
      python: `import sys
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
D = [0] * (n + 2)
idx = 2
for _ in range(q):
    l, r, v = data[idx], data[idx + 1], data[idx + 2]
    idx += 3
    D[l] += v
    D[r + 1] -= v
cur = 0
ans = -10**30
for i in range(1, n + 1):
    cur += D[i]
    if cur > ans: ans = cur
print(ans)`,
    },
    commonPitfalls: [
      'Tổng cộng dồn dễ vượt 2×10^9 khi N = 10^5 và |a[i]| = 10^9 → luôn dùng long long cho mảng P và D.',
      'Quên cấp phát kích thước N + 2 cho mảng hiệu D dẫn đến truy cập ngoài biên khi R = N (D[N + 1]).',
      'Nhầm dấu + và - trong công thức bao hàm loại trừ 2D.',
    ],
    complexityNote: 'Tiền xử lý O(N) (hoặc O(N×M) với 2D), mỗi truy vấn trả lời trong O(1).',
  },
  {
    id: 'lt-cua-so-truot',
    slug: 'lt-cua-so-truot',
    order: 13,
    title: 'Chuyên đề số trượt linh hoạt (Cửa sổ trượt / Sliding Window)',
    shortTitle: 'Số trượt linh hoạt',
    level: 'trung_cap',
    summary:
      'Kỹ thuật cửa sổ trượt cố định (độ dài K) và cửa sổ trượt linh hoạt co giãn [L..R] kết hợp hàng đợi hai đầu (deque) để đạt O(N) trên các bài toán đoạn con tối ưu.',
    objectives: [
      'Thành thạo cửa sổ trượt cố định cỡ K: cộng phần tử mới vào, trừ phần tử cũ ra trong O(1).',
      'Thành thạo cửa sổ trượt linh hoạt (co giãn): mở rộng R và thu hẹp L khi vi phạm/thỏa mãn điều kiện.',
      'Ứng dụng Deque đơn điệu tìm Min/Max trên mọi cửa sổ cỡ K trong đúng O(N).',
    ],
    coreConcepts: [
      {
        heading: '1. Cửa sổ trượt cố định kích thước K',
        content:
          'Khi trượt cửa sổ từ [i-K .. i-1] sang [i-K+1 .. i], chỉ có đúng 1 phần tử a[i] đi vào và 1 phần tử a[i-K] đi ra. Ta cập nhật sum += a[i] - a[i-K] (hoặc tần suất cnt[a[i]]++, cnt[a[i-K]]--) trong O(1).',
      },
      {
        heading: '2. Cửa sổ trượt linh hoạt (co giãn [L..R])',
        content:
          'Dùng con trỏ phải R chạy từ 0 đến N-1 để thêm a[R] vào cửa sổ. Chừng nào cửa sổ vi phạm ràng buộc (ví dụ tổng > S, quá K giá trị khác nhau, quá K số 0...), tăng L và loại a[L] ra khỏi cửa sổ. Vì cả L và R chỉ tăng tối đa N lần, tổng thời gian đúng O(N)!',
      },
      {
        heading: '3. Cửa sổ trượt tìm Max/Min bằng Deque đơn điệu',
        content:
          'Lưu CHỈ SỐ vào deque sao cho giá trị giảm dần (nếu tìm Max): trước khi đẩy i vào cuối, loại bỏ các chỉ số j ở cuối có a[j] ≤ a[i]; loại bỏ đầu deque nếu đã trượt ra ngoài [i-K+1..i]. Phần tử đầu deque luôn là Max của cửa sổ hiện tại.',
      },
    ],
    syntaxComparison: [
      {
        title: 'Cửa sổ trượt linh hoạt (tổng ≤ S dài nhất)',
        description: 'Dãy số nguyên không âm, tìm độ dài đoạn dài nhất có tổng ≤ S.',
        cpp: `long long sum = 0; int l = 0, best = 0;
for (int r = 0; r < n; r++) {
    sum += a[r];
    while (sum > S) { sum -= a[l]; l++; }
    best = max(best, r - l + 1);
}`,
        python: `cur = l = best = 0
for r, x in enumerate(a):
    cur += x
    while cur > S:
        cur -= a[l]
        l += 1
    if r - l + 1 > best:
        best = r - l + 1`,
      },
      {
        title: 'Max trên mỗi cửa sổ cỡ K (Deque đơn điệu O(N))',
        description: 'Mỗi phần tử vào và ra khỏi deque tối đa 1 lần.',
        cpp: `deque<int> dq;
for (int i = 0; i < n; i++) {
    while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
    dq.push_back(i);
    if (dq.front() <= i - k) dq.pop_front();
    if (i >= k - 1) ans.push_back(a[dq.front()]);
}`,
        python: `from collections import deque
dq = deque()
for i, x in enumerate(a):
    while dq and a[dq[-1]] <= x: dq.pop()
    dq.append(i)
    if dq[0] <= i - k: dq.popleft()
    if i >= k - 1: ans.append(a[dq[0]])`,
      },
    ],
    workedExample: {
      problemTitle: 'Đoạn dài nhất chứa tối đa K giá trị khác nhau',
      statement: 'Cho dãy N số nguyên (1 ≤ K ≤ N ≤ 2×10^5). Tìm độ dài lớn nhất của đoạn liên tiếp chứa không quá K giá trị phân biệt.',
      sampleInput: '7 2\n1 2 1 3 2 2 3',
      sampleOutput: '4',
      analysis:
        'Duy trì bảng đếm tần suất cnt và biến distinct là số giá trị phân biệt hiện có trong [L..R]. Khi thêm a[R], nếu cnt[a[R]] chuyển từ 0 lên 1 thì distinct++. Khi distinct > K, giảm cnt[a[L]] (nếu về 0 thì distinct--) và tăng L. Đoạn [3..6] = [3,2,2,3] dài 4.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_map<int, int> cnt;
    int l = 0, distinct = 0, best = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[a[r]] == 1) distinct++;
        while (distinct > k) {
            if (--cnt[a[l]] == 0) distinct--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`,
      python: `import sys
from collections import defaultdict
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
cnt = defaultdict(int)
l = distinct = best = 0
for r, x in enumerate(a):
    cnt[x] += 1
    if cnt[x] == 1: distinct += 1
    while distinct > k:
        cnt[a[l]] -= 1
        if cnt[a[l]] == 0: distinct -= 1
        l += 1
    if r - l + 1 > best: best = r - l + 1
print(best)`,
    },
    commonPitfalls: [
      'Áp dụng cửa sổ trượt co giãn cho bài tổng khi mảng có SỐ ÂM (sai vì mở rộng R có thể làm tổng giảm).',
      'Khi tìm đoạn NGẮN NHẤT có tổng ≥ S, phải cập nhật đáp án BÊN TRONG vòng while (sum >= S) trước khi thu hẹp L.',
      'Trong Deque đơn điệu, lưu giá trị thay vì chỉ số khiến không biết phần tử đầu đã trượt ra ngoài cửa sổ chưa.',
    ],
    complexityNote: 'Mỗi phần tử chỉ được thêm và xóa đúng 1 lần nên luôn đạt độ phức tạp tuyến tính O(N).',
  },
  {
    id: 'lt-hai-con-tro',
    slug: 'lt-hai-con-tro',
    order: 14,
    title: 'Chuyên đề hai con trỏ (Two Pointers)',
    shortTitle: 'Hai con trỏ',
    level: 'trung_cap',
    summary:
      'Vận dụng hai chỉ số di chuyển cùng chiều hoặc ngược chiều trên mảng đã sắp xếp để ghép mảng, tìm cặp/bộ ba tổng bằng K, đếm cặp hiệu ≤ D, bài toán chứa nước và ghép thuyền tối ưu.',
    objectives: [
      'Phân biệt hai mô hình kinh điển: hai con trỏ ngược chiều (l = 0, r = n-1) và hai con trỏ cùng chiều (i trên A, j trên B hoặc l, r trên cùng mảng).',
      'Biết khi nào cần sắp xếp mảng trước khi chạy hai con trỏ (O(N log N) + O(N)).',
      'Xử lý gọn các trường hợp phần tử trùng nhau khi đếm số cặp thỏa điều kiện.',
    ],
    coreConcepts: [
      {
        heading: '1. Hai con trỏ ngược chiều (Trên dãy đã sắp xếp)',
        content:
          'Đặt l = 0, r = n - 1. Khi xét tổng s = a[l] + a[r] với mục tiêu K: nếu s < K cần tăng tổng → l++; nếu s > K cần giảm tổng → r--; nếu s == K đã tìm thấy cặp. Mỗi bước thu hẹp khoảng ít nhất 1 → tối đa N bước.',
      },
      {
        heading: '2. Hai con trỏ trên hai dãy đã sắp xếp',
        content:
          'Dùng để trộn 2 mảng tăng dần, tìm giao/hợp hai tập hợp, hoặc tìm cặp (a[i], b[j]) có |a[i] - b[j]| nhỏ nhất: luôn tăng con trỏ đang đứng ở giá trị nhỏ hơn.',
      },
      {
        heading: '3. Đếm bộ ba (3SUM) hoặc đếm tam giác',
        content:
          'Sắp xếp dãy tăng dần. Cố định 1 phần tử (ví dụ cạnh lớn nhất c = a[k] với tam giác), dùng hai con trỏ l = 0, r = k - 1 để đếm mọi cặp (l, r) thỏa a[l] + a[r] > a[k]: mỗi lần thỏa thì cộng ngay (r - l) và r--! Tổng chỉ O(N²).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Đếm số cặp (i < j) có a[i] + a[j] ≤ K',
        description: 'Sắp xếp rồi đặt l = 0, r = n - 1: nếu a[l] + a[r] ≤ K thì mọi cặp (l, l+1..r) đều thỏa!',
        cpp: `sort(a.begin(), a.end());
long long ans = 0;
int l = 0, r = n - 1;
while (l < r) {
    if (a[l] + a[r] <= K) {
        ans += (r - l);
        l++;
    } else r--;
}`,
        python: `a.sort()
ans = 0
l, r = 0, n - 1
while l < r:
    if a[l] + a[r] <= K:
        ans += r - l
        l += 1
    else:
        r -= 1`,
      },
      {
        title: 'Trộn hai dãy tăng dần O(N + M)',
        description: 'Hai con trỏ i, j duyệt đồng thời trên A và B.',
        cpp: `int i = 0, j = 0;
while (i < n && j < m) {
    if (a[i] <= b[j]) c.push_back(a[i++]);
    else c.push_back(b[j++]);
}
while (i < n) c.push_back(a[i++]);
while (j < m) c.push_back(b[j++]);`,
        python: `i = j = 0
c = []
while i < n and j < m:
    if a[i] <= b[j]: c.append(a[i]); i += 1
    else: c.append(b[j]); j += 1
c.extend(a[i:])
c.extend(b[j:])`,
      },
    ],
    workedExample: {
      problemTitle: 'Ghép thuyền tối thiểu',
      statement: 'Có N học sinh có cân nặng w[i] và mỗi thuyền chở tối đa 2 người với tổng cân nặng không quá X (1 ≤ N ≤ 2×10^5). Tìm số thuyền ít nhất cần dùng.',
      sampleInput: '4 10\n7 2 3 9',
      sampleOutput: '3',
      analysis:
        'Sắp xếp cân nặng tăng dần: [2, 3, 7, 9]. Dùng hai con trỏ l = 0 (nhẹ nhất) và r = N - 1 (nặng nhất). Nếu w[l] + w[r] ≤ X thì ghép chung 1 thuyền (l++, r--), ngược lại người nặng nhất phải đi 1 mình (r--). Ví dụ: (9), (2+7), (3) → 3 thuyền.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long X;
    cin >> n >> X;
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
      python: `import sys
data = list(map(int, sys.stdin.read().split()))
n, X = data[0], data[1]
w = sorted(data[2:2 + n])
l, r, boats = 0, n - 1, 0
while l <= r:
    if l < r and w[l] + w[r] <= X:
        l += 1
    r -= 1
    boats += 1
print(boats)`,
    },
    commonPitfalls: [
      'Điều kiện l < r vs l <= r: khi ghép thuyền có thể còn 1 người ở giữa (l == r) nên cần l <= r; khi đếm cặp 2 người phân biệt phải dùng l < r.',
      'Quên kiểu long long cho biến đếm số cặp ans (có thể lên đến N*(N-1)/2).',
      'Khi mảng có phần tử trùng nhau và đếm cặp có tổng đúng bằng K, cần đếm số phần tử giống nhau ở hai đầu thay vì chỉ l++, r--.',
    ],
    complexityNote: 'Nếu mảng chưa sắp xếp tốn O(N log N) sắp xếp + O(N) hai con trỏ.',
  },
  {
    id: 'lt-tim-kiem-nhi-phan',
    slug: 'lt-tim-kiem-nhi-phan',
    order: 15,
    title: 'Chuyên đề tìm kiếm nhị phân (Binary Search)',
    shortTitle: 'Tìm kiếm nhị phân',
    level: 'nang_cao',
    summary:
      'Làm chủ cả hai nhánh quan trọng nhất của HSG THCS: tìm kiếm nhị phân trên mảng có thứ tự (lower_bound, upper_bound) và Tìm kiếm nhị phân trên tập đáp án (Binary Search on Answer) cho các bài toán tối ưu Min-Max / Max-Min.',
    objectives: [
      'Cài đặt tìm kiếm nhị phân không bao giờ bị lặp vô hạn, nắm rõ lower_bound và upper_bound.',
      'Nhận diện tính đơn điệu của hàm check(mid) để áp dụng Tìm kiếm nhị phân trên đáp án.',
      'Giải chuẩn các bài kinh điển: cắt gỗ/dây, chia mảng thành K đoạn tổng cực đại nhỏ nhất, xếp bò cách xa nhau nhất và tìm số thứ K.',
    ],
    coreConcepts: [
      {
        heading: '1. Tìm kiếm nhị phân trên mảng đã sắp xếp',
        content:
          'Dùng lower_bound(a, x) tìm vị trí đầu tiên ≥ x và upper_bound(a, x) tìm vị trí đầu tiên > x. Số lượng phần tử nằm trong đoạn [L, R] đơn giản là upper_bound(R) - lower_bound(L) trong O(log N)!',
      },
      {
        heading: '2. Tìm kiếm nhị phân trên đáp án (Bí kíp ăn điểm tuyệt đối)',
        content:
          'Khi đề hỏi "Tìm giá trị LỚN NHẤT thỏa điều kiện P(x)" (hoặc NHỎ NHẤT), và nếu x thỏa thì mọi giá trị nhỏ hơn (hoặc lớn hơn) đều thỏa → ta nhị phân trực tiếp trên [lo, hi] của đáp án! Mỗi bước chỉ cần viết hàm check(mid) chạy O(N). Tổng độ phức tạp O(N log(MAX)).',
      },
      {
        heading: '3. Mẹo chống lặp vô hạn và chống tràn mid',
        content:
          'Luôn dùng mẫu lưu biến ans riêng: while (lo <= hi) { long long mid = lo + (hi - lo) / 2; if (check(mid)) { ans = mid; lo = mid + 1; /* hoặc hi = mid - 1 */ } else ... }. Mẫu này đảm bảo mỗi vòng lặp khoảng [lo, hi] giảm thực sự và không bao giờ kẹt!',
      },
    ],
    syntaxComparison: [
      {
        title: 'Mẫu nhị phân tìm giá trị LỚN NHẤT thỏa check(mid)',
        description: 'An toàn tuyệt đối, không bao giờ lặp vô hạn.',
        cpp: `long long lo = 0, hi = 1e14, ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (check(mid)) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}`,
        python: `lo, hi, ans = 0, 10**14, 0
while lo <= hi:
    mid = (lo + hi) // 2
    if check(mid):
        ans = mid
        lo = mid + 1
    else:
        hi = mid - 1`,
      },
      {
        title: 'Đếm số phần tử trong đoạn [L, R] trên mảng đã sắp xếp',
        description: 'Dùng hàm chuẩn STL / bisect.',
        cpp: `int cnt = upper_bound(a.begin(), a.end(), R)
        - lower_bound(a.begin(), a.end(), L);`,
        python: `from bisect import bisect_left, bisect_right
cnt = bisect_right(a, R) - bisect_left(a, L)`,
      },
    ],
    workedExample: {
      problemTitle: 'Cắt dây được ít nhất K đoạn dài nhất',
      statement: 'Cho N sợi dây có độ dài a[i] (1 ≤ N ≤ 10^5). Cần cắt thành ít nhất K đoạn có cùng độ dài nguyên dương L lớn nhất có thể. Nếu không thể cắt, in 0.',
      sampleInput: '4 11\n802 743 457 539',
      sampleOutput: '200',
      analysis:
        'Nếu cắt được độ dài L thì chắc chắn cắt được mọi độ dài nhỏ hơn L. Đặt lo = 1, hi = max(a). Với mỗi mid, tổng số đoạn cắt được là sum(a[i] // mid). Nếu ≥ K thì lưu ans = mid và tăng lo = mid + 1, ngược lại giảm hi = mid - 1.',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long k;
    cin >> n >> k;
    vector<long long> a(n);
    long long hi = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; hi = max(hi, a[i]); }
    long long lo = 1, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long pieces = 0;
        for (long long x : a) pieces += x / mid;
        if (pieces >= k) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans;
    return 0;
}`,
      python: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
lo, hi, ans = 1, max(a), 0
while lo <= hi:
    mid = (lo + hi) // 2
    if sum(x // mid for x in a) >= k:
        ans = mid
        lo = mid + 1
    else:
        hi = mid - 1
print(ans)`,
    },
    commonPitfalls: [
      'Chọn cận trên hi quá nhỏ (ví dụ đặt hi = 10^9 trong khi tổng mảng có thể lên 10^14).',
      'Chia cho 0 khi lo = 0 và check(mid) thực hiện phép a[i] / mid.',
      'Quên rằng mảng phải ĐƯỢC SẮP XẾP trước khi gọi lower_bound / bisect.',
    ],
    complexityNote: 'Truy vấn mảng: O(log N); Nhị phân trên đáp án: O(N log(MAX_ANS)).',
  },
  {
    id: 'lt-so-lon',
    slug: 'lt-so-lon',
    order: 16,
    title: 'Chuyên đề số lớn (Big Integer)',
    shortTitle: 'Số lớn (BigInt)',
    level: 'nang_cao',
    summary:
      'Xử lý các số nguyên hàng trăm đến hàng nghìn chữ số vượt giới hạn long long (10^18): so sánh, cộng, trừ, nhân số lớn với số nhỏ/số lớn, chia lấy dư số lớn và tính giai thừa/Fibonacci số lớn.',
    objectives: [
      'Hiểu ưu thế của Python (hỗ trợ int độ dài tùy ý sẵn) và biết tự cài đặt xử lý xâu số lớn chuẩn chỉnh trong C++.',
      'Thành thạo cộng, trừ, nhân, chia dư số lớn (mod M) theo quy tắc đặt tính hàng dọc.',
      'Áp dụng chia dư số lớn để kiểm tra chia hết và tính toán số học với số có tới 10^5 chữ số.',
    ],
    coreConcepts: [
      {
        heading: '1. Khi nào phải dùng kỹ thuật Số lớn?',
        content:
          'Kiểu long long trong C++ chỉ lưu được tối đa ~9.22 × 10^18 (19 chữ số). Khi đề cho số nguyên N có tới 100, 1000 hay 10^5 chữ số (hoặc tính 100!, F(500)), C++ bắt buộc lưu số dưới dạng xâu string và thực hiện phép toán từng chữ số.',
      },
      {
        heading: '2. Quy tắc đặt tính từ phải sang trái (Cộng, Trừ, Nhân)',
        content:
          'Cộng hai xâu A, B: duyệt từ cuối về đầu, duy trì biến nhớ carry. Trừ A - B (với A ≥ B): duyệt từ cuối về đầu, nếu hiệu âm thì cộng 10 và nhớ mượn borrow = 1, cuối cùng xóa các số 0 vô nghĩa ở đầu (giữ lại ít nhất 1 chữ số "0").',
      },
      {
        heading: '3. Phép chia lấy dư số cực lớn cho số nhỏ M (O(L))',
        content:
          'Cho số nguyên dương A có tới 10^5 chữ số và số nguyên M ≤ 10^9. Tính A mod M bằng sơ đồ Horner từ trái sang phải: rem = (rem * 10 + (c - "0")) % M. Siêu ngắn gọn, chỉ 3 dòng code trong C++!',
      },
    ],
    syntaxComparison: [
      {
        title: 'Cộng hai số nguyên dương lớn',
        description: 'C++ cài đặt đặt tính từ cuối xâu; Python cộng trực tiếp.',
        cpp: `string addBig(string a, string b) {
    string res;
    int i = a.size() - 1, j = b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int s = carry;
        if (i >= 0) s += a[i--] - '0';
        if (j >= 0) s += b[j--] - '0';
        res.push_back(char('0' + s % 10));
        carry = s / 10;
    }
    reverse(res.begin(), res.end());
    return res;
}`,
        python: `# Python hỗ trợ số nguyên lớn tự nhiên
a = int(input())
b = int(input())
print(a + b)`,
      },
      {
        title: 'Tính A mod M với A có 10^5 chữ số',
        description: 'Duyệt từng chữ số từ trái sang phải trong O(|A|).',
        cpp: `long long rem = 0;
for (char c : A) rem = (rem * 10 + (c - '0')) % M;`,
        python: `rem = 0
for c in A:
    rem = (rem * 10 + ord(c) - 48) % M`,
      },
    ],
    workedExample: {
      problemTitle: 'Cộng hai số nguyên cực lớn',
      statement: 'Cho hai số nguyên không âm A và B có tối đa 1000 chữ số. Tính và in ra tổng A + B.',
      sampleInput: '99999999999999999999\n123456789012345678901',
      sampleOutput: '223456789012345678900',
      analysis:
        'Duyệt đồng thời từ chữ số hàng đơn vị của A và B sang trái, cộng kèm biến nhớ carry. Ghi chữ số (s % 10) vào kết quả rồi đảo ngược xâu kết quả. Độ phức tạp O(max(|A|, |B|)).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string a, b, res;
    cin >> a >> b;
    int i = a.size() - 1, j = b.size() - 1, carry = 0;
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
      python: `import sys
sys.set_int_max_str_digits(200000)
a, b = sys.stdin.read().split()
print(int(a) + int(b))`,
    },
    commonPitfalls: [
      'Trong Python 3.11+, chuyển đổi số > 4300 chữ số giữa int và str sẽ báo lỗi ValueError nếu quên sys.set_int_max_str_digits(200000).',
      'Quên loại bỏ các chữ số 0 thừa ở đầu sau phép trừ hoặc phép nhân với số 0 (nhưng phải giữ lại một số "0" nếu kết quả bằng 0).',
      'So sánh hai xâu số lớn bằng toán tử < trực tiếp sẽ SAI nếu độ dài khác nhau ("9" > "100") — luôn so sánh ĐỘ DÀI trước, bằng độ dài mới so sánh từ điển.',
    ],
    complexityNote: 'Cộng/Trừ/Chia số nhỏ: O(L); Nhân 2 số dài L: O(L²); Chia dư Horner: O(L).',
  },
  {
    id: 'lt-so-nguyen-to',
    slug: 'lt-so-nguyen-to',
    order: 17,
    title: 'Chuyên đề số nguyên tố',
    shortTitle: 'Số nguyên tố',
    level: 'co_ban',
    summary:
      'Chuyên đề xuất hiện trong hầu hết mọi đề thi HSG Tin học THCS: kiểm tra nguyên tố O(√N), Sàng Eratosthenes O(N log log N), phân tích thừa số nguyên tố, đếm ước qua số mũ, số siêu nguyên tố, cặp số nguyên tố sinh đôi và sàng trên đoạn [L, R].',
    objectives: [
      'Viết hàm kiểm tra số nguyên tố chuẩn O(√N) và Sàng Eratosthenes tới 10^6–10^7 không bị TLE.',
      'Thành thạo phân tích thừa số nguyên tố O(√N) và công thức đếm số ước (e1+1)(e2+1)...',
      'Kết hợp Sàng Eratosthenes với mảng cộng dồn để trả lời Q = 10^5 truy vấn đếm nguyên tố trong [L, R] chỉ trong O(1) mỗi truy vấn.',
    ],
    coreConcepts: [
      {
        heading: '1. Kiểm tra số nguyên tố trong O(√N)',
        content:
          'Số nguyên tố là số tự nhiên lớn hơn 1 chỉ chia hết cho 1 và chính nó. Với n < 2 trả về false; n == 2 hoặc 3 trả về true; nếu n chia hết cho 2 hoặc 3 trả về false; sau đó chỉ cần thử ước dạng 6k - 1 và 6k + 1 với i*i ≤ n.',
      },
      {
        heading: '2. Sàng nguyên tố Eratosthenes O(N log log N)',
        content:
          'Khi cần kiểm tra rất nhiều số ≤ N (N ≤ 10^6), đánh dấu mảng isPrime[0..N] = true, bỏ 0 và 1. Với mỗi i từ 2 đến √N, nếu isPrime[i] đúng thì đánh dấu mọi bội j = i*i, i*i + i, ... ≤ N là false.',
      },
      {
        heading: '3. Phân tích thừa số nguyên tố & Đếm ước',
        content:
          'Duyệt p từ 2 đến √N: chừng nào N % p == 0 thì đếm số mũ e++ và chia N /= p. Sau vòng lặp, nếu N > 1 thì phần còn lại chính là một thừa số nguyên tố với số mũ 1! Số ước của N bằng tích (e_i + 1).',
      },
    ],
    syntaxComparison: [
      {
        title: 'Sàng Eratosthenes tới N',
        description: 'Đánh dấu tất cả số nguyên tố từ 2 đến N trong vài mili-giây.',
        cpp: `vector<bool> isP(N + 1, true);
isP[0] = isP[1] = false;
for (int i = 2; 1LL * i * i <= N; i++) {
    if (isP[i]) {
        for (int j = i * i; j <= N; j += i) isP[j] = false;
    }
}`,
        python: `is_p = bytearray([1]) * (N + 1)
is_p[0] = is_p[1] = 0
for i in range(2, int(N**0.5) + 1):
    if is_p[i]:
        is_p[i*i:N+1:i] = bytearray(len(range(i*i, N + 1, i)))`,
      },
      {
        title: 'Phân tích thừa số nguyên tố O(√N)',
        description: 'Tách N thành tích các lũy thừa nguyên tố.',
        cpp: `for (long long p = 2; p * p <= n; p++) {
    if (n % p == 0) {
        int e = 0;
        while (n % p == 0) { n /= p; e++; }
        // thừa số p với số mũ e
    }
}
if (n > 1) { /* thừa số n với số mũ 1 */ }`,
        python: `p = 2
while p * p <= n:
    if n % p == 0:
        e = 0
        while n % p == 0:
            n //= p; e += 1
        # thừa số p với số mũ e
    p += 1
if n > 1:
    pass  # thừa số n với số mũ 1`,
      },
    ],
    workedExample: {
      problemTitle: 'Đếm số nguyên tố trong Q đoạn [L, R]',
      statement: 'Cho Q truy vấn (1 ≤ Q ≤ 10^5), mỗi truy vấn gồm L, R (1 ≤ L ≤ R ≤ 10^6). Đếm số lượng số nguyên tố trong đoạn [L, R].',
      sampleInput: '2\n1 10\n10 20',
      sampleOutput: '4\n4',
      analysis:
        'Dùng Sàng Eratosthenes lập mảng isPrime[0..10^6], sau đó xây dựng mảng cộng dồn pref[i] là số lượng số nguyên tố từ 1 đến i. Mỗi truy vấn chỉ cần in pref[R] - pref[L - 1] trong O(1).',
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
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
      python: `import sys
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
    l, r = data[idx], data[idx + 1]
    idx += 2
    out.append(str(pref[r] - pref[l - 1]))
print("\\n".join(out))`,
    },
    commonPitfalls: [
      'Coi số 1 là số nguyên tố (SAI — số nguyên tố nhỏ nhất là 2).',
      'Khi phân tích thừa số nguyên tố, quên xử lý phần dư n > 1 sau vòng lặp.',
      'Trong sàng Python, dùng list[bool] và vòng lặp for j in range(...) khá chậm — dùng bytearray + slice assignment nhanh gấp 10 lần!',
    ],
    complexityNote: 'Kiểm tra lẻ: O(√N); Sàng Eratosthenes: O(N log log N); Sàng + Prefix Sum: O(1) mỗi truy vấn.',
  },
];
