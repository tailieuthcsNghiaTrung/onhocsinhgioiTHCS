import type { TheoryModule } from './theoryCurriculum';

export const THEORY_MODULES_PART2: TheoryModule[] = [
  {
    topicId: 'chuyen-de-mang-cong-don',
    orderLabel: '08',
    title: 'Chuyên đề Mảng cộng dồn (Prefix Sum)',
    shortTitle: 'Mảng cộng dồn',
    subtitle:
      'Tính tổng đoạn [L, R] trong O(1), mảng hiệu (Difference Array) cập nhật đoạn, cộng dồn 2 chiều và ứng dụng giải đề HSG THCS.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Xây dựng mảng cộng dồn 1 chiều P[i] = P[i-1] + a[i] để trả lời Q truy vấn tổng đoạn [L, R] chỉ trong O(1).',
      'Vận dụng mảng hiệu (Difference Array) D[L] += v, D[R+1] -= v để tăng/giảm hàng loạt đoạn [L, R] trong O(N + Q).',
      'Mở rộng sang mảng cộng dồn 2 chiều (Prefix Sum 2D) cho bảng số và kết hợp với bảng băm/tìm min tiền tố.',
    ],
    conceptIntro:
      'Khi đề bài yêu cầu tính tổng nhiều đoạn [L, R] liên tiếp trên mảng độ dài N ≤ 2×10⁵ với Q ≤ 2×10⁵ truy vấn, cách cộng trực tiếp mỗi truy vấn tốn O(N×Q) sẽ bị Quá thời gian (TLE). Mảng cộng dồn (Prefix Sum) tính trước tổng từ đầu mảng đến vị trí i vào P[i], từ đó mọi tổng đoạn [L, R] chỉ còn một phép trừ duy nhất: P[R] - P[L - 1] trong O(1).',
    syntaxBlocks: [
      {
        title: '1. Mảng cộng dồn 1 chiều (1-indexed) trả lời Q truy vấn O(1)',
        summary:
          'Luôn dùng mảng P có kích thước N + 1 với P[0] = 0 để không cần viết câu lệnh if (L == 1).',
        pythonCode: `import sys

data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
p = [0] * (n + 1)
for i in range(1, n + 1):
    p[i] = p[i - 1] + data[1 + i]

idx = 2 + n
out = []
for _ in range(q):
    l, r = data[idx], data[idx + 1]
    idx += 2
    out.append(str(p[r] - p[l - 1]))
print("\\n".join(out))`,
        cppCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        p[i] = p[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << p[r] - p[l - 1] << '\\n';
    }
}`,
      },
      {
        title: '2. Mảng hiệu (Difference Array) cập nhật đoạn [L, R] trong O(1)',
        summary:
          'Muốn cộng thêm giá trị v cho mọi phần tử từ L đến R: chỉ cần tăng D[L] += v và giảm D[R + 1] -= v, sau đó cộng dồn mảng D một lần duy nhất ở cuối.',
        pythonCode: `# Ban đầu mảng a toàn 0, thực hiện Q lần cộng v vào đoạn [l, r]
diff = [0] * (n + 2)
for l, r, v in queries:
    diff[l] += v
    diff[r + 1] -= v

# Cộng dồn lại để lấy giá trị cuối cùng tại từng vị trí
a = [0] * (n + 1)
for i in range(1, n + 1):
    a[i] = a[i - 1] + diff[i]`,
        cppCode: `// Ban đầu mảng a toàn 0, thực hiện Q lần cộng v vào đoạn [l, r]
vector<long long> diff(n + 2, 0);
for (auto [l, r, v] : queries) {
    diff[l] += v;
    diff[r + 1] -= v;
}
// Cộng dồn lại để lấy giá trị cuối cùng
vector<long long> a(n + 1, 0);
for (int i = 1; i <= n; i++) {
    a[i] = a[i - 1] + diff[i];
}`,
      },
      {
        title: '3. Mảng cộng dồn 2 chiều (Prefix Sum 2D) trên bảng M × N',
        summary:
          'Áp dụng nguyên lý bù trừ: P[i][j] là tổng hình chữ nhật từ (1,1) đến (i,j). Tổng hình chữ nhật con (r1, c1) → (r2, c2) được tính chỉ với 4 phép cộng trừ.',
        pythonCode: `# Xây dựng bảng cộng dồn 2D kích thước (m+1) x (n+1)
p = [[0] * (n + 1) for _ in range(m + 1)]
for i in range(1, m + 1):
    for j in range(1, n + 1):
        p[i][j] = a[i][j] + p[i - 1][j] + p[i][j - 1] - p[i - 1][j - 1]

# Tổng hình chữ nhật từ (r1, c1) đến (r2, c2)
tong = p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1]`,
        cppCode: `// Xây dựng bảng cộng dồn 2D
vector<vector<long long>> p(m + 1, vector<long long>(n + 1, 0));
for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
        p[i][j] = a[i][j] + p[i-1][j] + p[i][j-1] - p[i-1][j-1];

// Tổng hình chữ nhật từ (r1, c1) đến (r2, c2)
long long tong = p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1];`,
      },
    ],
    referenceTableTitle: 'Bảng tra nhanh công thức Mảng cộng dồn & Mảng hiệu',
    referenceRows: [
      {
        syntax: 'Tổng đoạn [L, R] 1D',
        pythonForm: 'p[r] - p[l - 1]',
        cppForm: 'p[r] - p[l - 1]',
        meaning: 'Với p[0] = 0, p[i] = p[i-1] + a[i] (1-indexed)',
      },
      {
        syntax: 'Đếm số thỏa mãn trong [L, R]',
        pythonForm: 'cnt[r] - cnt[l - 1]',
        cppForm: 'cnt[r] - cnt[l - 1]',
        meaning: 'Gán b[i] = 1 nếu a[i] thỏa điều kiện, ngược lại 0',
      },
      {
        syntax: 'Cộng v vào đoạn [L, R]',
        pythonForm: 'd[l] += v; d[r + 1] -= v',
        cppForm: 'd[l] += v; d[r + 1] -= v;',
        meaning: 'Mảng hiệu kích thước N + 2, sau cùng cộng dồn',
      },
      {
        syntax: 'Tổng hình chữ nhật 2D',
        pythonForm: 'p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1]',
        cppForm: 'p[r2][c2] - p[r1-1][c2] - p[r2][c1-1] + p[r1-1][c1-1]',
        meaning: 'Áp dụng nguyên lý bù trừ trong O(1)',
      },
    ],
    traceTitle: 'Mô phỏng từng bước: Tính mảng cộng dồn & trả lời truy vấn [2, 5]',
    traceInput: 'Mảng a = [3, -1, 4, 2, 5] (1-indexed: a[1..5]), truy vấn [L, R] = [2, 5]',
    traceSteps: [
      {
        stepLabel: 'Bước 1: Khởi tạo',
        stateSummary: 'P = [0, 0, 0, 0, 0, 0]',
        highlightLine: 'P[0] = 0 (phần tử mốc giúp tránh trường hợp L = 1)',
        explanation: 'Tạo mảng cộng dồn P có N + 1 phần tử với P[0] = 0.',
      },
      {
        stepLabel: 'Bước 2: Tính P[1..3]',
        stateSummary: 'P[1]=3, P[2]=2, P[3]=6',
        highlightLine: 'P[1]=0+3=3; P[2]=3+(-1)=2; P[3]=2+4=6',
        explanation: 'Mỗi phần tử P[i] lưu tổng từ đầu mảng đến vị trí i.',
      },
      {
        stepLabel: 'Bước 3: Tính P[4..5]',
        stateSummary: 'P = [0, 3, 2, 6, 8, 13]',
        highlightLine: 'P[4]=6+2=8; P[5]=8+5=13',
        explanation: 'Hoàn tất xây dựng mảng cộng dồn chỉ trong 1 vòng lặp O(N).',
      },
      {
        stepLabel: 'Bước 4: Truy vấn [2, 5]',
        stateSummary: 'Sum(2, 5) = P[5] - P[1] = 13 - 3 = 10',
        highlightLine: 'ans = P[5] - P[2 - 1] = 13 - 3 = 10',
        explanation: 'Kiểm tra lại: (-1) + 4 + 2 + 5 = 10. Tính tức thì trong O(1)!',
      },
    ],
    examTips: [
      'Tổng cộng dồn của 2×10⁵ số 10⁹ lên tới 2×10¹⁴ — C++ BẮT BUỘC dùng long long cho mảng P và mảng hiệu D.',
      'Mảng hiệu luôn cấp phát kích thước N + 2 để khi R = N thì truy cập D[R + 1] = D[N + 1] không bị lỗi tràn mảng (RE).',
      'Với Q truy vấn lớn (10⁵ dòng kết quả), Python nên gom kết quả vào list rồi in một lần bằng "\\n".join(out), C++ dùng "\\n" thay cho endl.',
    ],
  },
  {
    topicId: 'chuyen-de-so-truot-linh-hoat',
    orderLabel: '09',
    title: 'Chuyên đề Cửa sổ trượt linh hoạt (Sliding Window)',
    shortTitle: 'Số trượt linh hoạt',
    subtitle:
      'Kỹ thuật cửa sổ trượt kích thước thay đổi [L..R]: mở rộng đầu phải, thu hẹp đầu trái khi vi phạm điều kiện để đạt độ phức tạp tuyến tính O(N).',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Hiểu bản chất cửa sổ trượt linh hoạt: con trỏ R chạy 1 lượt từ trái sang phải, con trỏ L chỉ tăng dần nên tổng số bước tối đa 2N.',
      'Áp dụng khuôn mẫu chuẩn cho 3 dạng kinh điển: đoạn dài nhất thỏa điều kiện, đoạn ngắn nhất thỏa điều kiện, và đếm số đoạn con thỏa điều kiện.',
      'Kết hợp cửa sổ trượt với mảng đếm tần suất / dict để quản lý số lượng phần tử phân biệt trong cửa sổ.',
    ],
    conceptIntro:
      'Khác với cửa sổ trượt cố định kích thước K, cửa sổ trượt linh hoạt (Variable-size Sliding Window) có độ dài co giãn tự do theo điều kiện của đề bài (như tổng ≤ S, nhiều nhất K số 0, tối đa K giá trị khác nhau...). Khi tính chất của cửa sổ có tính đơn điệu (mở rộng càng dễ vi phạm hoặc càng dễ đạt yêu cầu), ta chỉ cần đẩy R tăng dần và kéo L lên khi cần thiết để giải quyết bài toán trong O(N).',
    syntaxBlocks: [
      {
        title: '1. Khuôn mẫu tìm đoạn DÀI NHẤT (ví dụ: tổng ≤ S với dãy không âm)',
        summary:
          'Mỗi bước thêm a[r] vào cửa sổ; chừng nào cửa sổ vi phạm điều kiện thì đẩy l sang phải và trừ a[l]. Khi cửa sổ hợp lệ, cập nhật độ dài lớn nhất (r - l + 1).',
        pythonCode: `l = 0
cur_sum = 0
best = 0
for r in range(n):
    cur_sum += a[r]
    while cur_sum > s:
        cur_sum -= a[l]
        l += 1
    if r - l + 1 > best:
        best = r - l + 1
print(best)`,
        cppCode: `int l = 0, best = 0;
long long curSum = 0;
for (int r = 0; r < n; r++) {
    curSum += a[r];
    while (curSum > s) {
        curSum -= a[l];
        l++;
    }
    best = max(best, r - l + 1);
}
cout << best << '\\n';`,
      },
      {
        title: '2. Khuôn mẫu tìm đoạn NGẮN NHẤT (ví dụ: tổng ≥ S với dãy dương)',
        summary:
          'Ngược với bài tìm dài nhất: chừng nào cửa sổ ĐÃ thỏa mãn (cur_sum >= S), ta cập nhật đáp án ngắn nhất rồi liên tục thu hẹp l để thử xem đoạn có thể ngắn hơn nữa không.',
        pythonCode: `l = 0
cur_sum = 0
ans = n + 1
for r in range(n):
    cur_sum += a[r]
    while cur_sum >= s:
        ans = min(ans, r - l + 1)
        cur_sum -= a[l]
        l += 1
print(0 if ans > n else ans)`,
        cppCode: `int l = 0, ans = n + 1;
long long curSum = 0;
for (int r = 0; r < n; r++) {
    curSum += a[r];
    while (curSum >= s) {
        ans = min(ans, r - l + 1);
        curSum -= a[l];
        l++;
    }
}
cout << (ans > n ? 0 : ans) << '\\n';`,
      },
      {
        title: '3. Cửa sổ trượt kết hợp bảng đếm tần suất (tối đa K giá trị khác nhau)',
        summary:
          'Dùng dict / unordered_map đếm số lần xuất hiện từng phần tử trong [l..r]. Khi giảm tần suất của a[l] về 0 thì xóa khỏi bảng đếm (hoặc giảm biến distinct).',
        pythonCode: `cnt = {}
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
    best = max(best, r - l + 1)`,
        cppCode: `unordered_map<int, int> cnt;
int l = 0, best = 0;
for (int r = 0; r < n; r++) {
    cnt[a[r]]++;
    while ((int)cnt.size() > k) {
        if (--cnt[a[l]] == 0) cnt.erase(a[l]);
        l++;
    }
    best = max(best, r - l + 1);
}`,
      },
    ],
    referenceTableTitle: '3 biến thể cốt lõi của Cửa sổ trượt linh hoạt',
    referenceRows: [
      {
        syntax: 'Tìm đoạn DÀI NHẤT hợp lệ',
        pythonForm: 'while vi_pham: thu_hep(l); best = max(best, r - l + 1)',
        cppForm: 'while (bad) { shrink(l++); } best = max(best, r - l + 1);',
        meaning: 'Cập nhật đáp án SAU vòng while khi cửa sổ hợp lệ',
      },
      {
        syntax: 'Tìm đoạn NGẮN NHẤT thỏa mãn',
        pythonForm: 'while thoa_man: ans = min(ans, r - l + 1); thu_hep(l)',
        cppForm: 'while (good) { ans = min(ans, r - l + 1); shrink(l++); }',
        meaning: 'Cập nhật đáp án TRONG vòng while khi còn thỏa mãn',
      },
      {
        syntax: 'Đếm số đoạn có tổng ≤ S',
        pythonForm: 'while cur > s: cur -= a[l]; l += 1; ans += r - l + 1',
        cppForm: 'while (cur > s) cur -= a[l++]; ans += (r - l + 1);',
        meaning: 'Mọi đoạn kết thúc tại r bắt đầu từ [l..r] đều hợp lệ',
      },
      {
        syntax: 'Đếm số đoạn có ĐÚNG K loại',
        pythonForm: 'atMost(K) - atMost(K - 1)',
        cppForm: 'atMost(k) - atMost(k - 1)',
        meaning: 'Mẹo kinh điển quy bài toán "đúng K" về 2 lần "tối đa K"',
      },
    ],
    traceTitle: 'Mô phỏng từng bước: Tìm đoạn con dài nhất có tổng ≤ 7',
    traceInput: 'a = [2, 3, 1, 2, 4, 3], S = 7',
    traceSteps: [
      {
        stepLabel: 'r = 0..2',
        stateSummary: 'Cửa sổ [2, 3, 1], l=0, r=2, sum=6 ≤ 7',
        highlightLine: 'best = max(0, 2 - 0 + 1) = 3',
        explanation: 'Thêm dần 2, 3, 1 thì tổng = 6 vẫn ≤ 7 nên mở rộng được độ dài 3.',
      },
      {
        stepLabel: 'r = 3 (a[3]=2)',
        stateSummary: 'sum = 8 > 7 → bỏ a[0]=2 → [3, 1, 2], sum = 6',
        highlightLine: 'while cur_sum > 7: cur_sum -= a[l]; l += 1 (l thành 1)',
        explanation: 'Tổng vượt 7 nên kéo l sang 1, cửa sổ mới [3, 1, 2] có độ dài 3.',
      },
      {
        stepLabel: 'r = 4 (a[4]=4)',
        stateSummary: 'sum = 10 > 7 → bỏ 3 rồi bỏ 1 → [2, 4], sum = 6',
        highlightLine: 'l tăng từ 1 → 2 → 3; độ dài cửa sổ = 4 - 3 + 1 = 2',
        explanation: 'Thu hẹp đầu trái 2 bước để tổng về 6 ≤ 7, best vẫn giữ 3.',
      },
      {
        stepLabel: 'r = 5 (a[5]=3)',
        stateSummary: 'sum = 9 > 7 → bỏ a[3]=2 → [4, 3], sum = 7 ≤ 7',
        highlightLine: 'l = 4, r = 5 → độ dài 2; Kết quả cuối: best = 3',
        explanation: 'Mỗi phần tử vào và ra cửa sổ tối đa 1 lần → tổng thời gian O(N).',
      },
    ],
    examTips: [
      'Cửa sổ trượt theo tổng chỉ đúng khi các phần tử KHÔNG ÂM (a[i] ≥ 0). Nếu có số âm, tổng không còn đơn điệu khi dịch l — phải dùng mảng cộng dồn + bảng băm/hàng đợi đơn điệu.',
      'Khi đếm số đoạn con thỏa mãn, số lượng đoạn có thể đạt N×(N+1)/2 ≈ 2×10¹⁰ → bắt buộc dùng long long trong C++.',
      'Kỹ thuật biến "đúng bằng K" thành atMost(K) - atMost(K - 1) cực kỳ hữu ích và giúp code ngắn đi một nửa.',
    ],
  },
  {
    topicId: 'chuyen-de-hai-con-tro',
    orderLabel: '10',
    title: 'Chuyên đề Hai con trỏ (Two Pointers)',
    shortTitle: 'Hai con trỏ',
    subtitle:
      'Làm chủ 3 mẫu hai con trỏ chuẩn thi HSG: hai con trỏ ngược chiều (đối đầu), hai con trỏ cùng chiều trên 2 mảng đã sắp xếp và kỹ thuật ghép cặp tham lam.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Phân biệt 3 dạng hai con trỏ: đối đầu (l = 0, r = n - 1), song song trên 2 mảng (i trên A, j trên B), và cùng chiều trên 1 mảng.',
      'Tối ưu các bài toán đếm cặp, tìm bộ ba, trộn mảng, tìm giao/hợp và ghép cặp tham lam từ O(N²) xuống O(N) hoặc O(N log N).',
      'Xử lý chuẩn xác trường hợp phần tử trùng nhau khi đếm cặp trên mảng đã sắp xếp.',
    ],
    conceptIntro:
      'Kỹ thuật Hai con trỏ (Two Pointers) dùng hai chỉ số di chuyển đơn điệu (chỉ tiến hoặc chỉ lùi) trên một hoặc hai mảng thường đã được sắp xếp. Nhờ khai thác tính chất tăng dần của dữ liệu, mỗi quyết định tăng l hay giảm r sẽ loại bỏ ngay hàng loạt cặp không cần xét, hạ độ phức tạp từ O(N²) xuống O(N) sau bước sắp xếp O(N log N).',
    syntaxBlocks: [
      {
        title: '1. Hai con trỏ ngược chiều (Đối đầu): Tìm cặp tổng bằng K trên mảng tăng dần',
        summary:
          'Đặt l = 0, r = n - 1. Nếu a[l] + a[r] < K thì cần tổng lớn hơn nên tăng l; nếu > K thì cần tổng nhỏ hơn nên giảm r.',
        pythonCode: `a.sort()
l, r = 0, n - 1
found = False
while l < r:
    s = a[l] + a[r]
    if s == k:
        found = True
        break
    elif s < k:
        l += 1
    else:
        r -= 1`,
        cppCode: `sort(a.begin(), a.end());
int l = 0, r = n - 1;
bool found = false;
while (l < r) {
    long long s = a[l] + a[r];
    if (s == k) { found = true; break; }
    else if (s < k) l++;
    else r--;
}`,
      },
      {
        title: '2. Hai con trỏ trên 2 mảng đã sắp xếp: Trộn mảng / Đếm phần tử nhỏ hơn',
        summary:
          'Với mỗi phần tử b[j] tăng dần, vị trí i đếm số phần tử a[i] < b[j] chỉ việc tiến tiếp mà không bao giờ quay lùi về 0.',
        pythonCode: `# Đếm với mỗi b[j] có bao nhiêu phần tử a[i] < b[j] (A, B đã tăng dần)
i = 0
res = []
for x in b:
    while i < n and a[i] < x:
        i += 1
    res.append(i)`,
        cppCode: `// Đếm với mỗi b[j] có bao nhiêu phần tử a[i] < b[j] (A, B đã tăng dần)
int i = 0;
vector<int> res(m);
for (int j = 0; j < m; j++) {
    while (i < n && a[i] < b[j]) i++;
    res[j] = i;
}`,
      },
      {
        title: '3. Đếm số cặp (i < j) có a[i] + a[j] ≤ S sau khi sắp xếp',
        summary:
          'Nếu a[l] + a[r] ≤ S thì toàn bộ các chỉ số từ l + 1 đến r ghép với a[l] đều có tổng ≤ S, ta cộng ngay (r - l) cặp và tăng l.',
        pythonCode: `a.sort()
l, r = 0, n - 1
ans = 0
while l < r:
    if a[l] + a[r] <= s:
        ans += r - l
        l += 1
    else:
        r -= 1
print(ans)`,
        cppCode: `sort(a.begin(), a.end());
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
cout << ans << '\\n';`,
      },
    ],
    referenceTableTitle: 'Bảng nhận diện mẫu Hai con trỏ trong đề thi HSG',
    referenceRows: [
      {
        syntax: 'Đối đầu (l = 0, r = n-1)',
        pythonForm: 'while l < r: ...',
        cppForm: 'while (l < r) { ... }',
        meaning: 'Kiểm tra xâu đối xứng, cặp tổng ≤ S, thuyền chở 2 người, chứa nước',
      },
      {
        syntax: 'Song song 2 mảng (i, j)',
        pythonForm: 'while i < n and j < m:',
        cppForm: 'while (i < n && j < m)',
        meaning: 'Trộn 2 dãy tăng dần, tìm giao 2 tập hợp, ghép áo cho học sinh',
      },
      {
        syntax: 'Cố định 1 số + đối đầu',
        pythonForm: 'for k in range(n-1, 1, -1): l, r = 0, k-1',
        cppForm: 'for (int k = n-1; k >= 2; k--) ...',
        meaning: 'Đếm bộ 3 tạo tam giác (a[l]+a[r] > a[k]), bộ 3 tổng bằng S (O(N²))',
      },
      {
        syntax: 'Cặp hiệu |a[j] - a[i]| ≤ D',
        pythonForm: 'for r in range(n): while a[r]-a[l] > d: l += 1',
        cppForm: 'for (int r = 0; r < n; r++) { while (a[r]-a[l] > d) l++; }',
        meaning: 'Đếm cặp chênh lệch không quá D, chọn nhóm đồng đều',
      },
    ],
    traceTitle: 'Mô phỏng từng bước: Đếm cặp có tổng ≤ 8 trên mảng đã sắp xếp',
    traceInput: 'a = [1, 2, 4, 5, 7], S = 8',
    traceSteps: [
      {
        stepLabel: 'Bước 1: l=0, r=4',
        stateSummary: 'a[0]+a[4] = 1 + 7 = 8 ≤ 8 → cộng (4 - 0) = 4 cặp',
        highlightLine: 'ans = 0 + 4 = 4; l tăng lên 1 (các cặp: (1,2),(1,4),(1,5),(1,7))',
        explanation: 'Vì 1 + 7 ≤ 8 nên 1 ghép với mọi số đứng giữa l và r đều ≤ 8.',
      },
      {
        stepLabel: 'Bước 2: l=1, r=4',
        stateSummary: 'a[1]+a[4] = 2 + 7 = 9 > 8 → giảm r',
        highlightLine: 'r giảm từ 4 xuống 3',
        explanation: 'Tổng lớn hơn 8 nên phần tử lớn nhất a[4]=7 không thể ghép với 2 hay số lớn hơn.',
      },
      {
        stepLabel: 'Bước 3: l=1, r=3',
        stateSummary: 'a[1]+a[3] = 2 + 5 = 7 ≤ 8 → cộng (3 - 1) = 2 cặp',
        highlightLine: 'ans = 4 + 2 = 6; l tăng lên 2 (các cặp: (2,4),(2,5))',
        explanation: 'Thêm 2 cặp nữa bắt đầu từ a[1]=2.',
      },
      {
        stepLabel: 'Bước 4: l=2, r=3',
        stateSummary: 'a[2]+a[3] = 4 + 5 = 9 > 8 → r giảm về 2 → dừng (l == r)',
        highlightLine: 'Vòng lặp kết thúc → Tổng số cặp hợp lệ: ans = 6',
        explanation: 'Chỉ tốn 4 bước thay vì duyệt 10 cặp.',
      },
    ],
    examTips: [
      'Đừng quên bước sắp xếp sort() trước khi áp dụng hai con trỏ nếu đề bài chưa đảm bảo dãy tăng dần.',
      'Với bài toán đếm bộ ba tam giác (a + b > c), luôn cố định cạnh LỚN NHẤT c = a[k] ở vòng ngoài rồi chạy hai con trỏ l = 0, r = k - 1 ở trong: nếu a[l] + a[r] > a[k] thì cộng (r - l) và giảm r.',
      'Chú ý điều kiện dừng l < r (chọn 2 phần tử khác vị trí) hay l <= r (cho phép 1 người đi 1 thuyền riêng).',
    ],
  },
  {
    topicId: 'chuyen-de-tim-kiem-nhi-phan',
    orderLabel: '11',
    title: 'Chuyên đề Tìm kiếm nhị phân (Binary Search)',
    shortTitle: 'Tìm kiếm nhị phân',
    subtitle:
      'Tìm kiếm trên mảng đã sắp xếp (lower_bound / upper_bound / bisect) và kỹ thuật Tìm kiếm nhị phân trên đáp án (Binary Search on Answer) chuẩn đề thi Tỉnh.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 40,
    objectives: [
      'Cài đặt chính xác tìm kiếm nhị phân tìm vị trí đầu tiên ≥ X (lower_bound) và vị trí đầu tiên > X (upper_bound) trong O(log N).',
      'Sử dụng thành thạo thư viện chuẩn (bisect_left/bisect_right trong Python; lower_bound/upper_bound trong C++).',
      'Nhận diện tính đơn điệu để áp dụng Tìm kiếm nhị phân trên đáp án cho các bài toán tối ưu (chặt gỗ, chia đoạn, xếp bò, nung bánh...).',
    ],
    conceptIntro:
      'Tìm kiếm nhị phân mỗi bước loại bỏ một nửa không gian tìm kiếm, giúp rút gọn từ 10⁹ phép thử xuống chỉ còn khoảng 30 bước (log₂(10⁹) ≈ 30). Trong kỳ thi HSG Tin học THCS, tìm kiếm nhị phân gồm hai trụ cột: (1) Tìm kiếm nhanh trên mảng đã sắp xếp và (2) Tìm kiếm nhị phân trên tập đáp án bằng hàm kiểm tra check(mid).',
    syntaxBlocks: [
      {
        title: '1. Tự viết tìm vị trí đầu tiên ≥ X và dùng thư viện chuẩn',
        summary:
          'Luôn dùng mid = lo + (hi - lo) // 2 để tránh tràn số ở C++. Kết quả ans lưu vị trí thỏa mãn tốt nhất hiện tại.',
        pythonCode: `from bisect import bisect_left, bisect_right

# Số lượng phần tử bằng x trong mảng đã sắp xếp a:
dem_x = bisect_right(a, x) - bisect_left(a, x)

# Số lượng phần tử nằm trong đoạn giá trị [L, R]:
dem_doan = bisect_right(a, R) - bisect_left(a, L)`,
        cppCode: `// Số lượng phần tử bằng x trong vector đã sắp xếp a:
auto it1 = lower_bound(a.begin(), a.end(), x);
auto it2 = upper_bound(a.begin(), a.end(), x);
int dem_x = it2 - it1;

// Số lượng phần tử nằm trong đoạn giá trị [L, R]:
int dem_doan = upper_bound(a.begin(), a.end(), R)
             - lower_bound(a.begin(), a.end(), L);`,
      },
      {
        title: '2. Khuôn mẫu Tìm kiếm nhị phân trên đáp án (Tìm giá trị LỚN NHẤT thỏa mãn)',
        summary:
          'Dùng khi đáp án thỏa tính chất: Đúng, Đúng, ..., Đúng, Sai, Sai, ... (ví dụ: chặt gỗ lấy ≥ M mét, đặt K con bò khoảng cách lớn nhất).',
        pythonCode: `lo, hi = 0, max_val
ans = 0
while lo <= hi:
    mid = (lo + hi) // 2
    if check(mid):      # mid thỏa mãn -> thử tăng lên
        ans = mid
        lo = mid + 1
    else:               # mid không thỏa -> phải giảm xuống
        hi = mid - 1
print(ans)`,
        cppCode: `long long lo = 0, hi = maxVal, ans = 0;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (check(mid)) {   // mid thỏa mãn -> thử tăng lên
        ans = mid;
        lo = mid + 1;
    } else {            // mid không thỏa -> giảm xuống
        hi = mid - 1;
    }
}
cout << ans << '\\n';`,
      },
      {
        title: '3. Khuôn mẫu Tìm kiếm nhị phân trên đáp án (Tìm giá trị NHỎ NHẤT thỏa mãn)',
        summary:
          'Dùng khi đáp án thỏa tính chất: Sai, Sai, ..., Sai, Đúng, Đúng, ... (ví dụ: thời gian ít nhất sản xuất K sản phẩm, chia mảng thành ≤ K đoạn có tổng lớn nhất nhỏ nhất).',
        pythonCode: `lo, hi = min_val, max_val
ans = hi
while lo <= hi:
    mid = (lo + hi) // 2
    if check(mid):      # mid đã đủ tốt -> thử giảm xuống nữa
        ans = mid
        hi = mid - 1
    else:               # mid chưa đủ -> phải tăng lên
        lo = mid + 1
print(ans)`,
        cppCode: `long long lo = minVal, hi = maxVal, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (check(mid)) {   // mid đã thỏa -> thử thu nhỏ tiếp
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
cout << ans << '\\n';`,
      },
    ],
    referenceTableTitle: 'Bảng so sánh thao tác Tìm kiếm nhị phân Python 3 & C++ 17',
    referenceRows: [
      {
        syntax: 'Vị trí đầu tiên ≥ X',
        pythonForm: 'bisect_left(a, x)',
        cppForm: 'lower_bound(a.begin(), a.end(), x) - a.begin()',
        meaning: 'Trả về N nếu mọi phần tử đều < X',
      },
      {
        syntax: 'Vị trí đầu tiên > X',
        pythonForm: 'bisect_right(a, x)',
        cppForm: 'upper_bound(a.begin(), a.end(), x) - a.begin()',
        meaning: 'Trả về N nếu mọi phần tử đều ≤ X',
      },
      {
        syntax: 'Đếm số phần tử trong [L, R]',
        pythonForm: 'bisect_right(a, R) - bisect_left(a, L)',
        cppForm: 'upper_bound(..., R) - lower_bound(..., L)',
        meaning: 'O(log N) cho mỗi truy vấn sau khi sắp xếp',
      },
      {
        syntax: 'Tránh tràn số khi tính mid',
        pythonForm: 'mid = (lo + hi) // 2',
        cppForm: 'long long mid = lo + (hi - lo) / 2;',
        meaning: 'Quan trọng trong C++ khi hi gần 10¹⁸',
      },
    ],
    traceTitle: 'Mô phỏng từng bước: Tìm thời gian T nhỏ nhất để 2 máy (tốc độ 2s, 3s) làm xong 5 sản phẩm',
    traceInput: 't = [2, 3], mục tiêu K = 5 sản phẩm, khoảng tìm kiếm [lo=1, hi=10]',
    traceSteps: [
      {
        stepLabel: 'Bước 1: mid = 5',
        stateSummary: 'lo=1, hi=10, mid=5 → làm được 5//2 + 5//3 = 2 + 1 = 3 < 5',
        highlightLine: '3 < 5 (chưa đủ) → tăng lo = 5 + 1 = 6',
        explanation: '5 giây chỉ làm được 3 sản phẩm, cần nhiều thời gian hơn.',
      },
      {
        stepLabel: 'Bước 2: mid = 8',
        stateSummary: 'lo=6, hi=10, mid=8 → làm được 8//2 + 8//3 = 4 + 2 = 6 ≥ 5',
        highlightLine: '6 ≥ 5 (đủ!) → lưu ans = 8, thử nhỏ hơn: hi = 7',
        explanation: '8 giây làm được 6 sản phẩm (đủ), ta thử kiểm tra [6, 7].',
      },
      {
        stepLabel: 'Bước 3: mid = 6',
        stateSummary: 'lo=6, hi=7, mid=6 → làm được 6//2 + 6//3 = 3 + 2 = 5 ≥ 5',
        highlightLine: '5 ≥ 5 (đủ!) → lưu ans = 6, thử nhỏ hơn: hi = 5',
        explanation: '6 giây làm được đúng 5 sản phẩm! Cập nhật ans = 6 và hi = 5.',
      },
      {
        stepLabel: 'Bước 4: Kết thúc',
        stateSummary: 'lo = 6 > hi = 5 → dừng vòng lặp, in ans = 6',
        highlightLine: 'Kết quả chính xác: T = 6 giây',
        explanation: 'Chỉ cần 3 bước chia đôi đã tìm được đáp án tối ưu.',
      },
    ],
    examTips: [
      'Trong hàm check(mid) của bài toán tổng sản phẩm/tổng gỗ, ngay khi tổng vượt quá K hãy thoát vòng lặp (break / return true) để tránh tràn kiểu long long khi hi lên tới 10¹⁸.',
      'Luôn chọn cận trên hi thật chắc chắn (ví dụ: min(t) * K cho bài máy sản xuất, sum(a) cho bài chia mảng) nhưng đừng lớn quá mức gây tràn số.',
      'Khi dùng lower_bound / upper_bound trong C++, tuyệt đối KHÔNG dùng std::lower_bound(s.begin(), s.end(), x) trên std::set vì sẽ chạy O(N) — hãy dùng s.lower_bound(x).',
    ],
  },
  {
    topicId: 'chuyen-de-so-lon',
    orderLabel: '12',
    title: 'Chuyên đề Xử lý Số nguyên lớn (BigNum)',
    shortTitle: 'Số lớn',
    subtitle:
      'Tính toán với số nguyên hàng trăm đến hàng nghìn chữ số vượt quá 64-bit: so sánh, cộng, trừ, nhân, chia lấy dư trên xâu (C++) và tận dụng BigInt tốc độ cao (Python).',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Hiểu giới hạn kiểu nguyên 64-bit (~9×10¹⁸) trong C++ và cách biểu diễn số nguyên lớn bằng chuỗi ký tự string.',
      'Cài đặt gọn gàng, chính xác các phép so sánh, cộng, trừ, nhân số lớn với số nhỏ/số lớn và tính A mod M (M ≤ 10⁹) trong C++.',
      'Biết lưu ý giới hạn sys.set_int_max_str_digits trong Python 3.11+ khi nhập/xuất số có trên 4300 chữ số.',
    ],
    conceptIntro:
      'Kiểu long long trong C++ chỉ lưu tối đa khoảng 9.2 × 10¹⁸ (19 chữ số). Khi đề thi HSG cho số nguyên có 100, 1000 hay 10⁵ chữ số (như tính N!, Fibonacci thứ 500, tổng hai số 1000 chữ số hoặc chia dư số 10⁵ chữ số cho M), học sinh C++ cần biểu diễn số lớn bằng xâu ký tự và thực hiện phép tính theo đúng quy tắc đặt tính tiểu học từ phải sang trái; còn học sinh Python cần biết cách tránh lỗi giới hạn chữ số và tối ưu độ phức tạp.',
    syntaxBlocks: [
      {
        title: '1. So sánh và Cộng hai số nguyên lớn không âm',
        summary:
          'So sánh hai số nguyên dương biểu diễn bằng xâu (không có số 0 vô nghĩa ở đầu): số nhiều chữ số hơn thì lớn hơn; nếu bằng độ dài thì so sánh từ điển trực tiếp.',
        pythonCode: `import sys
sys.set_int_max_str_digits(0)  # Cho phép số > 4300 chữ số

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])
print(a + b)`,
        cppCode: `string addBig(string a, string b) {
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;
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
      },
      {
        title: '2. Trừ hai số lớn không âm (A ≥ B) và Nhân số lớn với số nhỏ',
        summary:
          'Phép trừ dùng biến mượn borrow; luôn xóa các chữ số 0 thừa ở đầu kết quả (giữ lại ít nhất 1 chữ số "0"). Phép nhân số lớn với số nhỏ k dùng nhớ carry = prod / 10.',
        pythonCode: `# Trong Python, các phép trừ và nhân hỗ trợ số lớn trực tiếp:
a, b = int(data[0]), int(data[1])
print(a - b)
print(a * b)`,
        cppCode: `string subBig(string a, string b) { // Yêu cầu a >= b
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, borrow = 0;
    while (i >= 0) {
        int d = (a[i--] - '0') - (j >= 0 ? b[j--] - '0' : 0) - borrow;
        if (d < 0) { d += 10; borrow = 1; } else borrow = 0;
        res.push_back(char('0' + d));
    }
    while (res.size() > 1 && res.back() == '0') res.pop_back();
    reverse(res.begin(), res.end());
    return res;
}`,
      },
      {
        title: '3. Tính số dư của số nguyên lớn A (lên tới 10⁵ chữ số) chia cho M',
        summary:
          'Duyệt từng chữ số từ trái sang phải theo quy tắc Horner: rem = (rem * 10 + digit) % M. Cách này đạt O(|A|) ở cả Python lẫn C++ (nhanh hơn nhiều so với chuyển cả xâu 10⁵ chữ số sang BigInt).',
        pythonCode: `s = data[0]
m = int(data[1])
rem = 0
for ch in s:
    rem = (rem * 10 + (ord(ch) - 48)) % m
print(rem)`,
        cppCode: `string s;
long long m;
cin >> s >> m;
long long rem = 0;
for (char ch : s) {
    rem = (rem * 10 + (ch - '0')) % m;
}
cout << rem << '\\n';`,
      },
    ],
    referenceTableTitle: 'Bảng tra nhanh thao tác xử lý Số lớn trong Python 3 & C++ 17',
    referenceRows: [
      {
        syntax: 'Xóa số 0 vô nghĩa ở đầu',
        pythonForm: "s.lstrip('0') or '0'",
        cppForm: 's.erase(0, s.find_first_not_of(\'0\')); if(s.empty()) s="0";',
        meaning: 'Giữ lại đúng "0" nếu toàn bộ xâu là số 0',
      },
      {
        syntax: 'So sánh 2 số dương (xâu)',
        pythonForm: '(len(a), a) < (len(b), b)',
        cppForm: 'a.size() != b.size() ? a.size() < b.size() : a < b',
        meaning: 'So độ dài trước, bằng độ dài mới so thứ tự từ điển',
      },
      {
        syntax: 'Chia số lớn A lấy dư M',
        pythonForm: 'rem = (rem * 10 + d) % m',
        cppForm: 'rem = (rem * 10 + (ch - \'0\')) % m;',
        meaning: 'Tốc độ tuyến tính O(|A|), dùng được cho GCD(A lớn, B nhỏ)',
      },
      {
        syntax: 'Gỡ giới hạn chữ số Python',
        pythonForm: 'sys.set_int_max_str_digits(0)',
        cppForm: '(Không cần — tự cài bằng string)',
        meaning: 'Tránh ValueError trong Python 3.11+ khi số > 4300 chữ số',
      },
    ],
    traceTitle: 'Mô phỏng từng bước: Cộng hai số lớn "987" + "65" trên xâu',
    traceInput: 'a = "987", b = "65"',
    traceSteps: [
      {
        stepLabel: 'Bước 1: Hàng đơn vị',
        stateSummary: '7 + 5 + 0 = 12 → ghi 2, nhớ carry = 1',
        highlightLine: 'res = "2", carry = 1',
        explanation: 'Cộng từ chữ số cuối cùng bên phải của hai xâu.',
      },
      {
        stepLabel: 'Bước 2: Hàng chục',
        stateSummary: '8 + 6 + 1 = 15 → ghi 5, nhớ carry = 1',
        highlightLine: 'res = "25", carry = 1',
        explanation: 'Cộng tiếp hai chữ số hàng chục kèm biến nhớ carry = 1.',
      },
      {
        stepLabel: 'Bước 3: Hàng trăm',
        stateSummary: '9 + 0 + 1 = 10 → ghi 0, nhớ carry = 1',
        highlightLine: 'res = "250", carry = 1',
        explanation: 'Xâu b đã hết nên coi chữ số của b là 0.',
      },
      {
        stepLabel: 'Bước 4: Ghi nhớ cuối & Đảo xâu',
        stateSummary: 'carry = 1 → ghi 1 → res = "2501" → đảo ngược thành "1052"',
        highlightLine: 'reverse(res) → "1052"',
        explanation: 'Kiểm tra: 987 + 65 = 1052. Không bao giờ bị tràn số!',
      },
    ],
    examTips: [
      'Trong C++, khi nhân hai số lớn độ dài M và N (≤ 2000), dùng mảng vector<int> prod(M + N, 0) với prod[i + j + 1] += (a[i]-48)*(b[j]-48) rồi mới dồn nhớ một lần từ phải sang trái — code cực ngắn và chạy nhanh gấp nhiều lần cộng dồn xâu.',
      'Trong Python, int hỗ trợ số nguyên lớn tự nhiên nhưng phép int(s) trên xâu 10⁵ chữ số vẫn tốn thời gian O(|s|²/log); với bài toán tính A mod M hãy duyệt từng chữ số bằng Horner để chạy tức thì.',
      'Khi bài yêu cầu xóa các chữ số 0 ở đầu, luôn kiểm tra trường hợp kết quả bằng 0 để không in ra xâu rỗng.',
    ],
  },
  {
    topicId: 'chuyen-de-so-nguyen-to',
    orderLabel: '13',
    title: 'Chuyên đề Số nguyên tố (Prime Numbers)',
    shortTitle: 'Số nguyên tố',
    subtitle:
      'Kiểm tra số nguyên tố O(√N), sàng Eratosthenes O(N log log N), sàng ước nguyên tố nhỏ nhất (SPF), phân tích thừa số nguyên tố và sàng trên đoạn [L, R].',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 40,
    objectives: [
      'Kiểm tra số nguyên tố tối ưu O(√N) (bước nhảy 6k ± 1 hoặc lẻ từ 3) không sai trường hợp n ≤ 1.',
      'Cài đặt thành thạo Sàng Eratosthenes để lọc toàn bộ số nguyên tố đến 10⁶–10⁷ trong chưa đầy 0.1 giây.',
      'Sử dụng mảng ước nguyên tố nhỏ nhất (SPF) và kỹ thuật sàng trên đoạn [L, R] (R ≤ 10¹², R - L ≤ 10⁶) cho các bài phân loại HSG cấp Tỉnh.',
    ],
    conceptIntro:
      'Số nguyên tố là xương sống của phần Số học trong mọi kỳ thi HSG Tin học THCS. Tùy vào giới hạn đề bài, học sinh cần chọn đúng vũ khí: kiểm tra đơn lẻ (N ≤ 10¹²) dùng O(√N); nhiều truy vấn đến N ≤ 10⁶ dùng Sàng Eratosthenes kết hợp cộng dồn; phân tích thừa số nhiều số dùng mảng ước nguyên tố nhỏ nhất (SPF); còn đếm số nguyên tố trong đoạn [L, R] rất lớn dùng Sàng phân đoạn (Segmented Sieve).',
    syntaxBlocks: [
      {
        title: '1. Kiểm tra số nguyên tố O(√N) gọn và nhanh',
        summary:
          'Mọi số nguyên tố > 3 đều có dạng 6k ± 1. Chỉ cần loại n < 2, n % 2 == 0, n % 3 == 0 rồi duyệt i = 5, 11, 17... kiểm tra i và i + 2.',
        pythonCode: `def is_prime(n: int) -> bool:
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
    return True`,
        cppCode: `bool isPrime(long long n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}`,
      },
      {
        title: '2. Sàng Eratosthenes O(N log log N) lọc nguyên tố đến MAXN',
        summary:
          'Bắt đầu gạch bội của p từ p * p (vì các bội nhỏ hơn p * p đã bị các số nguyên tố nhỏ hơn p gạch trước đó). Python dùng bytearray + slice chạy cực nhanh.',
        pythonCode: `def sieve(limit: int) -> bytearray:
    is_p = bytearray(b"\\x01") * (limit + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, int(limit ** 0.5) + 1):
        if is_p[i]:
            is_p[i * i : limit + 1 : i] = bytearray(len(range(i * i, limit + 1, i)))
    return is_p`,
        cppCode: `vector<bool> sieve(int limit) {
    vector<bool> isP(limit + 1, true);
    isP[0] = isP[1] = false;
    for (int i = 2; 1LL * i * i <= limit; i++) {
        if (isP[i]) {
            for (int j = i * i; j <= limit; j += i)
                isP[j] = false;
        }
    }
    return isP;
}`,
      },
      {
        title: '3. Phân tích thừa số nguyên tố (O(√N) cho 1 số & SPF O(log N) cho nhiều số)',
        summary:
          'Duyệt ước i từ 2 đến √N: mỗi khi n chia hết cho i thì chia triệt để. Sau vòng lặp, nếu n > 1 thì phần còn lại chắc chắn là một thừa số nguyên tố.',
        pythonCode: `# Phân tích 1 số n <= 10^12 thành danh sách (p, số mũ)
factors = []
d = 2
while d * d <= n:
    if n % d == 0:
        cnt = 0
        while n % d == 0:
            n //= d
            cnt += 1
        factors.append((d, cnt))
    d += 1
if n > 1:
    factors.append((n, 1))`,
        cppCode: `// Phân tích 1 số n <= 10^12 thành vector (p, số mũ)
vector<pair<long long, int>> factors;
for (long long d = 2; d * d <= n; d++) {
    if (n % d == 0) {
        int cnt = 0;
        while (n % d == 0) { n /= d; cnt++; }
        factors.push_back({d, cnt});
    }
}
if (n > 1) factors.push_back({n, 1});`,
      },
    ],
    referenceTableTitle: 'Chọn thuật toán Số nguyên tố theo giới hạn đề bài',
    referenceRows: [
      {
        syntax: 'Kiểm tra 1 số N ≤ 10¹²',
        pythonForm: 'while i * i <= n: ...',
        cppForm: 'for (long long i = 5; i * i <= n; i += 6)',
        meaning: 'O(√N) — tối đa ~3×10⁵ bước',
      },
      {
        syntax: 'Q truy vấn trên [1..10⁶]',
        pythonForm: 'Sàng Eratosthenes + prefix sum',
        cppForm: 'Sàng Eratosthenes + mảng cộng dồn',
        meaning: 'Tiền xử lý O(N log log N), mỗi truy vấn O(1)',
      },
      {
        syntax: 'Phân tích Q số ≤ 10⁶',
        pythonForm: 'Mảng ước nguyên tố nhỏ nhất (SPF)',
        cppForm: 'while (x > 1) { p = spf[x]; ... }',
        meaning: 'Phân tích mỗi số chỉ tốn O(log X)',
      },
      {
        syntax: 'Nguyên tố trong [L, R] lớn',
        pythonForm: 'Sàng phân đoạn (Segmented Sieve)',
        cppForm: 'Sàng đoạn trên mảng kích thước R - L + 1',
        meaning: 'Giải quyết L, R ≤ 10¹² với R - L ≤ 10⁶',
      },
    ],
    traceTitle: 'Mô phỏng từng bước: Sàng Eratosthenes tìm các số nguyên tố ≤ 20',
    traceInput: 'N = 20, ban đầu đánh dấu tất cả các số từ 2 đến 20 là nguyên tố',
    traceSteps: [
      {
        stepLabel: 'p = 2',
        stateSummary: 'Gạch bội của 2 từ 2×2 = 4: {4, 6, 8, 10, 12, 14, 16, 18, 20}',
        highlightLine: 'Còn lại chưa gạch: 2, 3, 5, 7, 9, 11, 13, 15, 17, 19',
        explanation: '2 là số nguyên tố nên gạch mọi bội của 2 bắt đầu từ 4.',
      },
      {
        stepLabel: 'p = 3',
        stateSummary: 'Gạch bội của 3 từ 3×3 = 9: {9, 12, 15, 18}',
        highlightLine: 'Còn lại chưa gạch: 2, 3, 5, 7, 11, 13, 17, 19',
        explanation: '6 đã bị gạch bởi 2 nên bắt đầu ngay từ 9, gạch thêm 9 và 15.',
      },
      {
        stepLabel: 'p = 4',
        stateSummary: '4 đã bị gạch → bỏ qua',
        highlightLine: 'if (isP[4]) là Sai → bỏ qua',
        explanation: 'Các hợp số không cần sàng lại vì bội của chúng đã bị ước nguyên tố gạch.',
      },
      {
        stepLabel: 'p = 5 (5² = 25 > 20)',
        stateSummary: 'Dừng sàng → Các số nguyên tố ≤ 20 là: 2, 3, 5, 7, 11, 13, 17, 19',
        highlightLine: 'Có tất cả 8 số nguyên tố ≤ 20',
        explanation: 'Chỉ cần duyệt p ≤ √N là đã gạch sạch toàn bộ hợp số ≤ N.',
      },
    ],
    examTips: [
      'Số 1 KHÔNG phải là số nguyên tố! Luôn gán is_prime[0] = is_prime[1] = False ngay đầu hàm sàng và xử lý n < 2 trong hàm kiểm tra.',
      'Trong C++, khi tính i * i với i có thể lớn hơn 46340, hãy viết 1LL * i * i <= limit (hoặc dùng long long) để không bị tràn int.',
      'Trong sàng trên đoạn [L, R], bội đầu tiên của p trong đoạn là max(p * p, ((L + p - 1) // p) * p); đừng quên đánh dấu số 1 (nếu L == 1) là không nguyên tố!',
    ],
  },
];
