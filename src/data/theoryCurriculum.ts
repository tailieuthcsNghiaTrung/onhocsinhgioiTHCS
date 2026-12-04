import { THEORY_MODULES_PART2 } from './theoryCurriculumPart2';

export interface TheorySyntaxBlock {
  title: string;
  summary: string;
  pythonCode: string;
  cppCode: string;
}

export interface TheoryReferenceRow {
  syntax: string;
  pythonForm: string;
  cppForm: string;
  meaning: string;
}

export interface TraceStep {
  stepLabel: string;
  stateSummary: string;
  explanation: string;
  highlightLine: string;
}

export interface TheoryModule {
  topicId: string;
  orderLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  levelLabel: string;
  estimatedMinutes: number;
  objectives: string[];
  conceptIntro: string;
  syntaxBlocks: TheorySyntaxBlock[];
  referenceTableTitle: string;
  referenceRows: TheoryReferenceRow[];
  traceTitle: string;
  traceInput: string;
  traceSteps: TraceStep[];
  examTips: string[];
}

export const THEORY_MODULES: TheoryModule[] = [
  {
    topicId: 'cau-lenh-if-then',
    orderLabel: '01',
    title: 'Câu lệnh rẽ nhánh if..then',
    shortTitle: 'Câu lệnh if..then',
    subtitle: 'Kiểm tra điều kiện, phân chia trường hợp và xử lý biểu thức logic chính xác trong Python 3 & C++ 17.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 25,
    objectives: [
      'Phân biệt và vận dụng thành thạo cấu trúc if đơn, if..else và nhánh bậc thang if..elif..else.',
      'Kết hợp chính xác các toán tử so sánh và logic (and/or/not trong Python, &&/||/! trong C++).',
      'Sắp xếp thứ tự điều kiện hợp lý, tránh sót trường hợp biên và tránh tràn số khi kiểm tra biểu thức.',
    ],
    conceptIntro:
      'Cấu trúc rẽ nhánh (if..then) cho phép chương trình đưa ra quyết định khác nhau tùy thuộc vào giá trị Đúng (True) hoặc Sai (False) của một biểu thức điều kiện. Trong kỳ thi HSG Tin học THCS, phần lớn lỗi mất điểm ở dạng bài rẽ nhánh xuất phát từ việc thiếu dấu bằng (<=, >=), đặt sai thứ tự nhánh ưu tiên hoặc tràn kiểu int 32-bit khi bình phương cạnh tam giác.',
    syntaxBlocks: [
      {
        title: '1. Dạng thiếu (if) và Dạng đủ (if .. else)',
        summary:
          'Python dùng dấu hai chấm (:) và thụt lề 4 dấu cách để xác định khối lệnh; C++ đặt điều kiện trong ngoặc tròn () và nhóm nhiều lệnh trong ngoặc nhọn { }.',
        pythonCode: `# Kiểm tra số nguyên n chẵn hay lẻ
n = int(input())
if n % 2 == 0:
    print("CHAN")
else:
    print("LE")`,
        cppCode: `// Kiểm tra số nguyên n chẵn hay lẻ
long long n;
cin >> n;
if (n % 2 == 0) {
    cout << "CHAN";
} else {
    cout << "LE";
}`,
      },
      {
        title: '2. Rẽ nhánh nhiều trường hợp (if .. elif .. else)',
        summary:
          'Khi có từ 3 trường hợp loại trừ nhau trở lên (ví dụ xếp loại học lực, tính tiền điện bậc thang), luôn kiểm tra từ điều kiện hẹp nhất đến rộng nhất.',
        pythonCode: `# Xếp loại học lực theo điểm trung bình d
d = float(input())
if d >= 8.0:
    print("GIOI")
elif d >= 6.5:
    print("KHA")
elif d >= 5.0:
    print("TRUNG BINH")
else:
    print("YEU")`,
        cppCode: `// Xếp loại học lực theo điểm trung bình d
double d;
cin >> d;
if (d >= 8.0) {
    cout << "GIOI";
} else if (d >= 6.5) {
    cout << "KHA";
} else if (d >= 5.0) {
    cout << "TRUNG BINH";
} else {
    cout << "YEU";
}`,
      },
      {
        title: '3. Biểu thức logic ghép & Rẽ nhánh lồng nhau',
        summary:
          'Kết hợp điều kiện giúp code ngắn gọn, rõ ràng. Khi có dấu "và" cùng dấu "hoặc", hãy đặt ngoặc tròn tường minh để không bị nhầm độ ưu tiên.',
        pythonCode: `# Kiểm tra năm nhuận: chia hết 400 HOẶC (chia hết 4 VÀ không chia hết 100)
y = int(input())
if (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0):
    print("YES")
else:
    print("NO")`,
        cppCode: `// Kiểm tra năm nhuận
long long y;
cin >> y;
if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)) {
    cout << "YES";
} else {
    cout << "NO";
}`,
      },
    ],
    referenceTableTitle: 'Bảng đối chiếu toán tử so sánh và logic',
    referenceRows: [
      { syntax: 'So sánh bằng', pythonForm: 'a == b', cppForm: 'a == b', meaning: 'Đúng khi a bằng b (chú ý khác phép gán =)' },
      { syntax: 'So sánh khác', pythonForm: 'a != b', cppForm: 'a != b', meaning: 'Đúng khi a khác b' },
      { syntax: 'So sánh kép', pythonForm: '1 <= x <= 10', cppForm: '1 <= x && x <= 10', meaning: 'C++ KHÔNG viết gộp 1 <= x <= 10' },
      { syntax: 'Phép VÀ (AND)', pythonForm: 'dk1 and dk2', cppForm: 'dk1 && dk2', meaning: 'Đúng khi cả hai điều kiện đều đúng' },
      { syntax: 'Phép HOẶC (OR)', pythonForm: 'dk1 or dk2', cppForm: 'dk1 || dk2', meaning: 'Đúng khi ít nhất một điều kiện đúng' },
      { syntax: 'Phép PHỦ ĐỊNH', pythonForm: 'not dk', cppForm: '!dk', meaning: 'Đảo ngược giá trị Đúng/Sai' },
    ],
    traceTitle: 'Mô phỏng từng bước: Phân loại tam giác với 3 cạnh a = 3, b = 4, c = 5',
    traceInput: 'Input: 3 4 5',
    traceSteps: [
      {
        stepLabel: 'Bước 1',
        stateSummary: 'a = 3, b = 4, c = 5 (đã sắp xếp a ≤ b ≤ c)',
        explanation: 'Sắp xếp 3 cạnh tăng dần giúp cạnh lớn nhất luôn là c, rút gọn công thức kiểm tra tam giác chỉ còn a + b > c và Pytago chỉ còn a² + b² == c².',
        highlightLine: 'a, b, c = sorted([3, 4, 5])  # -> 3, 4, 5',
      },
      {
        stepLabel: 'Bước 2',
        stateSummary: 'Kiểm tra a + b > c  ⇔  3 + 4 > 5 (Đúng)',
        explanation: 'Tổng hai cạnh nhỏ hơn lớn hơn cạnh lớn nhất (7 > 5) nên 3 đoạn thẳng chắc chắn lập thành một tam giác hợp lệ.',
        highlightLine: 'if a <= 0 or a + b <= c:  # False -> đi tiếp',
      },
      {
        stepLabel: 'Bước 3',
        stateSummary: 'Kiểm tra tam giác đều: a == c  ⇔  3 == 5 (Sai)',
        explanation: 'Không phải tam giác đều, chương trình chuyển sang nhánh kiểm tra vuông / cân.',
        highlightLine: 'elif a == c:  # False',
      },
      {
        stepLabel: 'Bước 4',
        stateSummary: 'Kiểm tra Pytago: 3² + 4² == 5²  ⇔  9 + 16 == 25 (Đúng)',
        explanation: 'Đẳng thức Pytago đúng và a != b nên đây là tam giác vuông (không cân). Chương trình in ra VUONG và kết thúc.',
        highlightLine: 'elif a*a + b*b == c*c: print("VUONG")',
      },
    ],
    examTips: [
      'Trong C++, tuyệt đối không viết điều kiện kép kiểu 0 <= x <= 100 vì máy sẽ hiểu thành (0 <= x) <= 100 (luôn đúng). Luôn tách thành 0 <= x && x <= 100.',
      'Khi kiểm tra a*a + b*b == c*c với cạnh lên tới 10⁹, nhớ ép kiểu long long (trong C++) để a*a không bị tràn 32-bit int.',
      'Luôn kiểm tra các trường hợp đặc biệt (biên) trước: số 0, số âm, trường hợp vô nghiệm / vô số nghiệm, năm chia hết cho 100 và 400.',
      'Với bài tính bậc thang (tiền điện, cước taxi), hãy tách thành các khoảng cộng dồn rõ ràng để tránh tính trùng hoặc thiếu phần vượt bậc.',
    ],
  },
  {
    topicId: 'vong-lap-for-while',
    orderLabel: '02',
    title: 'Vòng lặp for, while',
    shortTitle: 'Vòng lặp for, while',
    subtitle: 'Lặp có đếm số bước, lặp theo điều kiện dừng, tách chữ số, thuật toán Euclid và tối ưu vòng lặp O(√N).',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 30,
    objectives: [
      'Chọn đúng vòng lặp for (biết trước số lần lặp) hoặc while (chưa biết trước số lần lặp).',
      'Thành thạo kỹ thuật biến tích lũy (tổng, tích, đếm), tách chữ số bằng phép chia 10 và thuật toán Euclid tìm UCLN.',
      'Biết cách dùng break, continue và rút gọn vòng lặp từ O(N) xuống O(√N) hoặc O(log N) để không bị quá thời gian (TLE).',
    ],
    conceptIntro:
      'Vòng lặp giúp máy tính thực hiện lặp đi lặp lại một khối lệnh hàng triệu lần chỉ trong vài mili-giây. Để đạt điểm tuyệt đối trong kỳ thi HSG THCS, ngoài việc viết đúng vòng lặp for/while, học sinh cần ước lượng số phép tính: thông thường 1 giây chạy được khoảng 10⁸ phép toán cơ bản ở C++ và khoảng 10⁷ phép toán ở Python.',
    syntaxBlocks: [
      {
        title: '1. Vòng lặp for với biến đếm và bước nhảy',
        summary:
          'Trong Python, range(a, b, step) chạy từ a đến trước b (không bao gồm b), vì vậy để duyệt đến n phải viết range(1, n + 1).',
        pythonCode: `# Tính tổng các số lẻ từ 1 đến n
n = int(input())
s = 0
for i in range(1, n + 1, 2):
    s += i
print(s)`,
        cppCode: `// Tính tổng các số lẻ từ 1 đến n
long long n, s = 0;
cin >> n;
for (long long i = 1; i <= n; i += 2) {
    s += i;
}
cout << s;`,
      },
      {
        title: '2. Vòng lặp while tách chữ số của số nguyên dương',
        summary:
          'Khi không biết trước số lượng chữ số của n, dùng while n > 0: lấy chữ số cuối bằng n % 10 rồi bỏ chữ số cuối bằng phép chia nguyên cho 10.',
        pythonCode: `# Tính tổng các chữ số của n
n = int(input())
tong = 0
while n > 0:
    tong += n % 10
    n //= 10
print(tong)`,
        cppCode: `// Tính tổng các chữ số của n
long long n, tong = 0;
cin >> n;
while (n > 0) {
    tong += n % 10;
    n /= 10;
}
cout << tong;`,
      },
      {
        title: '3. Tối ưu vòng lặp O(√N) — Kiểm tra số nguyên tố',
        summary:
          'Thay vì duyệt i từ 2 đến n - 1 (O(N)), chỉ cần duyệt khi i * i <= n (O(√N)) và dừng sớm bằng break khi tìm thấy ước.',
        pythonCode: `# Kiểm tra n có phải số nguyên tố hay không
def la_nt(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,
        cppCode: `// Kiểm tra n có phải số nguyên tố hay không
bool laNT(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}`,
      },
    ],
    referenceTableTitle: 'Các mẫu vòng lặp kinh điển trong thi HSG THCS',
    referenceRows: [
      { syntax: 'Duyệt 1 → n', pythonForm: 'for i in range(1, n + 1):', cppForm: 'for (int i = 1; i <= n; i++)', meaning: 'Lặp đủ n bước từ 1 đến n' },
      { syntax: 'Duyệt ngược n → 1', pythonForm: 'for i in range(n, 0, -1):', cppForm: 'for (int i = n; i >= 1; i--)', meaning: 'Giảm biến đếm mỗi bước 1 đơn vị' },
      { syntax: 'Lặp đến √n', pythonForm: 'while i * i <= n:', cppForm: 'for (long long i = 2; i * i <= n; i++)', meaning: 'Tránh sai số hàm căn thực sqrt()' },
      { syntax: 'Thuật toán Euclid', pythonForm: 'while b != 0: a, b = b, a % b', cppForm: 'while (b != 0) { long long r = a % b; a = b; b = r; }', meaning: 'Tìm UCLN trong O(log min(a, b))' },
      { syntax: 'Thoát vòng lặp', pythonForm: 'break', cppForm: 'break;', meaning: 'Dừng ngay vòng lặp gần nhất chứa nó' },
      { syntax: 'Bỏ qua lượt hiện tại', pythonForm: 'continue', cppForm: 'continue;', meaning: 'Chuyển thẳng sang lần lặp kế tiếp' },
    ],
    traceTitle: 'Mô phỏng từng bước: Tìm UCLN(48, 18) bằng vòng lặp while (Euclid)',
    traceInput: 'Input: a = 48, b = 18',
    traceSteps: [
      {
        stepLabel: 'Khởi tạo',
        stateSummary: 'a = 48, b = 18',
        explanation: 'Kiểm tra điều kiện b != 0 (18 != 0 là Đúng), bắt đầu vòng lặp thứ nhất.',
        highlightLine: 'while b != 0:  # b = 18 != 0',
      },
      {
        stepLabel: 'Lượt 1',
        stateSummary: 'r = 48 % 18 = 12  →  a = 18, b = 12',
        explanation: 'Theo tính chất UCLN(a, b) = UCLN(b, a mod b), bài toán thu gọn về cặp nhỏ hơn (18, 12).',
        highlightLine: 'a, b = b, a % b  # (18, 12)',
      },
      {
        stepLabel: 'Lượt 2',
        stateSummary: 'r = 18 % 12 = 6  →  a = 12, b = 6',
        explanation: 'Điều kiện b != 0 vẫn đúng (12 != 0), cập nhật tiếp thành (12, 6).',
        highlightLine: 'a, b = b, a % b  # (12, 6)',
      },
      {
        stepLabel: 'Lượt 3 & Kết thúc',
        stateSummary: 'r = 12 % 6 = 0  →  a = 6, b = 0  →  Dừng!',
        explanation: 'Khi b == 0, điều kiện while sai và vòng lặp kết thúc. Giá trị a = 6 chính là UCLN(48, 18).',
        highlightLine: 'print(a)  # Kết quả: 6',
      },
    ],
    examTips: [
      'Luôn đảm bảo biến điều kiện trong vòng while có thay đổi theo hướng tiến tới điểm dừng (ví dụ n //= 10 hoặc b = a % b) để không bị lặp vô hạn (TLE).',
      'Khi tính BCNN(a, b), hãy viết (a / gcd) * b thay vì (a * b) / gcd để tránh tràn số 64-bit khi a, b tới 10⁹.',
      'Với vòng lặp lồng nhau O(N²), nếu N > 5000 thường sẽ bị quá thời gian 1 giây — hãy nghĩ tới giảm xuống O(N√N), O(N log N) hoặc O(N).',
      'Khi tính số lớn theo modulo (ví dụ Fibonacci mod 10⁹+7), nhớ chia lấy dư ngay bên trong vòng lặp ở mỗi phép cộng.',
    ],
  },
  {
    topicId: 'mang-1-chieu-list',
    orderLabel: '03',
    title: 'Mảng 1 chiều (list)',
    shortTitle: 'Mảng 1 chiều (list)',
    subtitle: 'Lưu trữ dãy số, thao tác trên list/vector, mảng cộng dồn (Prefix Sum) và duyệt tuyến tính O(N) tối ưu.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Khai báo, nhập xuất nhanh và truy xuất an toàn các phần tử của list (Python) và vector (C++).',
      'Áp dụng thành thạo kỹ thuật tìm max/min, đảo đoạn, xoay mảng, lọc trùng và tìm dãy con liên tiếp.',
      'Làm chủ hai kỹ thuật ăn điểm tuyệt đối trên mảng: Mảng cộng dồn (Prefix Sum) và duyệt 1 lượt O(N) theo dõi cực trị.',
    ],
    conceptIntro:
      'Mảng 1 chiều (trong Python là list, trong C++ là vector hoặc mảng tĩnh) lưu trữ một dãy nhiều phần tử cùng loại theo thứ tự chỉ số 0, 1, ..., n - 1. Đây là cấu trúc dữ liệu xuất hiện trong hầu hết mọi đề thi HSG Tin học THCS. Viết code gọn bằng vector/list kết hợp độ phức tạp O(N) giúp bài làm vừa ngắn, vừa dễ kiểm soát lỗi và đạt điểm tối đa trên Themis.',
    syntaxBlocks: [
      {
        title: '1. Đọc nhanh dãy N số nguyên và duyệt mảng',
        summary:
          'Dùng sys.stdin.read().split() trong Python và ios::sync_with_stdio(false) + vector<long long> trong C++ để đọc 200.000 số chỉ trong vài chục mili-giây.',
        pythonCode: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:n + 1]

# Tìm giá trị lớn nhất và vị trí đầu tiên (1-indexed)
best = a[0]
pos = 1
for i in range(1, n):
    if a[i] > best:
        best = a[i]
        pos = i + 1
print(best, pos)`,
        cppCode: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    long long best = a[0];
    int pos = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] > best) { best = a[i]; pos = i + 1; }
    }
    cout << best << " " << pos;
}`,
      },
      {
        title: '2. Kỹ thuật mảng cộng dồn (Prefix Sum) trả lời Q truy vấn',
        summary:
          'Xây dựng pref[i] = a[1] + ... + a[i] một lần trong O(N). Sau đó tổng mọi đoạn [L, R] tính ngay trong O(1) bằng pref[R] - pref[L - 1].',
        pythonCode: `# pref[0] = 0, pref[i] = tổng i phần tử đầu
pref = [0] * (n + 1)
for i in range(1, n + 1):
    pref[i] = pref[i - 1] + a[i - 1]

# Tổng đoạn [L, R] (chỉ số 1..n):
tong_doan = pref[R] - pref[L - 1]`,
        cppCode: `// pref[0] = 0, pref[i] = tổng i phần tử đầu
vector<long long> pref(n + 1, 0);
for (int i = 1; i <= n; i++) {
    pref[i] = pref[i - 1] + a[i - 1];
}

// Tổng đoạn [L, R] (chỉ số 1..n):
long long tongDoan = pref[R] - pref[L - 1];`,
      },
      {
        title: '3. Cắt lát (Slicing) & Thao tác chuẩn trên đoạn [L, R]',
        summary:
          'Python hỗ trợ cắt lát cực ngắn cho xoay mảng và đảo đoạn; C++ có sẵn hàm chuẩn reverse() và rotate() trong thư viện <algorithm>.',
        pythonCode: `# Đảo ngược đoạn [L, R] (1-indexed)
a[L - 1:R] = a[L - 1:R][::-1]

# Xoay phải mảng k vị trí (O(N))
k %= n
b = a[-k:] + a[:-k] if k > 0 else a`,
        cppCode: `// Đảo ngược đoạn [L, R] (1-indexed)
reverse(a.begin() + (L - 1), a.begin() + R);

// Xoay phải mảng k vị trí (O(N))
k %= n;
rotate(a.begin(), a.begin() + (n - k), a.end());`,
      },
    ],
    referenceTableTitle: 'Bảng đối chiếu thao tác phổ biến trên List (Python) & Vector (C++)',
    referenceRows: [
      { syntax: 'Tạo mảng N số 0', pythonForm: 'a = [0] * n', cppForm: 'vector<long long> a(n, 0);', meaning: 'Khởi tạo dãy gồm n phần tử bằng 0' },
      { syntax: 'Số phần tử', pythonForm: 'len(a)', cppForm: '(int)a.size()', meaning: 'Lấy độ dài hiện tại của mảng' },
      { syntax: 'Thêm vào cuối', pythonForm: 'a.append(x)', cppForm: 'a.push_back(x);', meaning: 'Thêm phần tử x ở cuối trong O(1)' },
      { syntax: 'Sắp xếp tăng dần', pythonForm: 'a.sort()', cppForm: 'sort(a.begin(), a.end());', meaning: 'Độ phức tạp O(N log N)' },
      { syntax: 'Đảo ngược mảng', pythonForm: 'a.reverse()', cppForm: 'reverse(a.begin(), a.end());', meaning: 'Đảo thứ tự toàn bộ mảng trong O(N)' },
      { syntax: 'Kiểm tra đã xuất hiện', pythonForm: 'x in seen  (set)', cppForm: 'seen.count(x)  (unordered_set)', meaning: 'Tra cứu trung bình O(1) thay vì O(N)' },
    ],
    traceTitle: 'Mô phỏng từng bước: Mảng cộng dồn Prefix Sum trên dãy a = [4, -1, 5, 2, 3]',
    traceInput: 'Input: a = [4, -1, 5, 2, 3], truy vấn tổng đoạn [2, 4]',
    traceSteps: [
      {
        stepLabel: 'Bước 1',
        stateSummary: 'pref = [0, 4, 3, 8, 10, 13]',
        explanation: 'Cộng dồn từ trái sang phải: pref[1]=4, pref[2]=4+(-1)=3, pref[3]=3+5=8, pref[4]=8+2=10, pref[5]=10+3=13.',
        highlightLine: 'pref[i] = pref[i - 1] + a[i - 1]',
      },
      {
        stepLabel: 'Bước 2',
        stateSummary: 'Truy vấn [L=2, R=4]  →  cần lấy pref[4] và pref[1]',
        explanation: 'pref[4] chứa tổng a[1]+a[2]+a[3]+a[4], còn pref[L-1] = pref[1] chứa phần dư phía trước là a[1].',
        highlightLine: 'pref[4] = 10, pref[2 - 1] = pref[1] = 4',
      },
      {
        stepLabel: 'Bước 3',
        stateSummary: 'Kết quả = pref[4] - pref[1] = 10 - 4 = 6',
        explanation: 'Kiểm chứng thủ công: a[2] + a[3] + a[4] = (-1) + 5 + 2 = 6. Mỗi truy vấn chỉ tốn đúng 1 phép trừ O(1)!',
        highlightLine: 'ans = pref[R] - pref[L - 1]  # -> 6',
      },
    ],
    examTips: [
      'Không bao giờ khởi tạo biến max = 0 khi mảng có thể chứa toàn số âm! Hãy gán max = a[0] (phần tử đầu tiên của mảng).',
      'Khi cần kiểm tra trùng lặp trên mảng N = 10⁵, tránh viết "if x not in result_list" trong Python vì tốn O(N²) → TLE. Hãy dùng một tập hợp seen = set() để kiểm tra trong O(1).',
      'Khi đề bài hỏi vị trí của phần tử (1-indexed), nhớ cộng thêm 1 vào chỉ số i (vì mảng trong Python/C++ đánh số từ 0).',
      'Với bài nhiều truy vấn (Q ≤ 10⁵), gom toàn bộ kết quả vào danh sách out rồi in 1 lần cuối cùng bằng "\\n".join(out) (Python) hoặc dùng "\\n" thay cho endl (C++) để không bị TLE do I/O.',
    ],
  },
  {
    topicId: 'chuyen-de-lua-bo-vao-chuong',
    orderLabel: '04',
    title: 'Chuyên đề Lùa bò vào chuồng',
    shortTitle: 'Lùa bò vào chuồng',
    subtitle: 'Kỹ thuật mảng đánh dấu, đếm phân phối, bảng băm và chia chuồng số dư O(N) giải nhanh bài toán đếm cặp & tần suất.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Hiểu bản chất kỹ thuật "Lùa bò vào chuồng" (mảng đếm cnt[x]) biến bài toán O(N²) thành O(N).',
      'Chọn đúng cấu trúc chuồng: mảng tĩnh cnt[] khi 0 ≤ x ≤ 10⁶, và dict / unordered_map khi |x| ≤ 10⁹.',
      'Vận dụng công thức tổ hợp C(c, 2) = c*(c-1)/2 để đếm cặp bằng nhau, cặp có tổng S hoặc cặp có tổng chia hết cho K.',
    ],
    conceptIntro:
      '"Lùa bò vào chuồng" là tên gọi thân quen trong bồi dưỡng HSG Tin học THCS của kỹ thuật mảng đánh dấu / đếm phân phối (Counting Array & Hashing). Ý tưởng vô cùng trực quan: coi mỗi giá trị x như số hiệu của một chiếc chuồng cnt[x]. Khi duyệt qua mảng dữ liệu, gặp con bò mang số x thì lùa nó vào chuồng thứ x (cnt[x] += 1). Sau đúng một lượt duyệt O(N), ta lập tức biết tần suất mọi giá trị, tìm số xuất hiện nhiều nhất, số bị thiếu nhỏ nhất (MEX), hay đếm số cặp thỏa mãn điều kiện mà không cần hai vòng lặp lồng nhau O(N²).',
    syntaxBlocks: [
      {
        title: '1. Lùa vào mảng đếm cnt[x] khi giá trị nhỏ (0 ≤ a[i] ≤ 10⁶)',
        summary:
          'Khi các phần tử đều không âm và nhỏ hơn hoặc bằng 10⁶, mảng cnt[] là chiếc chuồng nhanh nhất, tốn O(1) mỗi thao tác.',
        pythonCode: `# Đếm tần suất các số trong khoảng [0, 100000]
MAXV = 100000
cnt = [0] * (MAXV + 1)
for x in a:
    cnt[x] += 1

# Duyệt qua các chuồng theo thứ tự tăng dần
for val in range(MAXV + 1):
    if cnt[val] > 0:
        print(val, "xuất hiện", cnt[val], "lần")`,
        cppCode: `// Đếm tần suất các số trong khoảng [0, 100000]
const int MAXV = 100000;
vector<int> cnt(MAXV + 1, 0);
for (int x : a) {
    cnt[x]++;
}

// Duyệt qua các chuồng theo thứ tự tăng dần
for (int val = 0; val <= MAXV; val++) {
    if (cnt[val] > 0) {
        cout << val << " xuat hien " << cnt[val] << " lan\\n";
    }
}`,
      },
      {
        title: '2. Lùa vào bảng băm (dict / unordered_map) khi |a[i]| ≤ 10⁹',
        summary:
          'Khi giá trị có số âm hoặc lớn tới 10⁹, không thể mở mảng cnt[10⁹] (tràn RAM). Thay vào đó ta dùng dict/Counter (Python) hoặc unordered_map (C++).',
        pythonCode: `# Đếm số cặp (i < j) có a[i] + a[j] == S trong O(N)
freq = {}
ans = 0
for x in a:
    ans += freq.get(S - x, 0)
    freq[x] = freq.get(x, 0) + 1
print(ans)`,
        cppCode: `// Đếm số cặp (i < j) có a[i] + a[j] == S trong O(N)
unordered_map<long long, long long> freq;
freq.reserve(n * 2);
long long ans = 0;
for (long long x : a) {
    auto it = freq.find(S - x);
    if (it != freq.end()) ans += it->second;
    freq[x]++;
}
cout << ans << "\\n";`,
      },
      {
        title: '3. Lùa vào K chuồng số dư (mod K) để đếm cặp có tổng chia hết cho K',
        summary:
          'Hai số có tổng chia hết cho K khi và chỉ khi tổng hai số dư của chúng bằng 0 hoặc bằng K. Chú ý chuẩn hóa số dư dương cho số âm: ((x % K) + K) % K.',
        pythonCode: `# Đếm số cặp (i < j) có (a[i] + a[j]) % K == 0
rem = [0] * K
ans = 0
for x in a:
    r = x % K
    need = (K - r) % K
    ans += rem[need]
    rem[r] += 1
print(ans)`,
        cppCode: `// Đếm số cặp (i < j) có (a[i] + a[j]) % K == 0
vector<long long> rem(K, 0);
long long ans = 0;
for (long long x : a) {
    long long r = ((x % K) + K) % K;
    long long need = (K - r) % K;
    ans += rem[need];
    rem[r]++;
}
cout << ans << "\\n";`,
      },
    ],
    referenceTableTitle: 'Chọn đúng loại "chuồng" theo miền giá trị đầu vào',
    referenceRows: [
      { syntax: '0 ≤ a[i] ≤ 10⁶', pythonForm: 'cnt = [0] * (MAXV + 1)', cppForm: 'vector<int> cnt(MAXV + 1, 0);', meaning: 'Mảng đếm trực tiếp, tốc độ O(1) tuyệt đối' },
      { syntax: 'Chữ cái a..z', pythonForm: 'cnt = [0] * 26  # ord(c)-97', cppForm: 'int cnt[26] = {}; // c-\'a\'', meaning: '26 chuồng cho bài xâu ký tự / Anagram' },
      { syntax: '|a[i]| ≤ 10⁹ (bất kỳ)', pythonForm: 'freq = {}  # hoặc Counter', cppForm: 'unordered_map<long long, long long>', meaning: 'Chỉ tạo chuồng cho giá trị thực sự xuất hiện' },
      { syntax: 'Chia hết cho K', pythonForm: 'rem = [0] * K', cppForm: 'vector<long long> rem(K, 0);', meaning: 'Lùa vào đúng K chuồng số dư 0..K-1' },
      { syntax: 'Đếm cặp cùng chuồng', pythonForm: 'ans += c * (c - 1) // 2', cppForm: 'ans += c * (c - 1) / 2;', meaning: 'Mỗi chuồng có c phần tử tạo C(c, 2) cặp' },
    ],
    traceTitle: 'Mô phỏng từng bước: Lùa bò đếm cặp bằng nhau trên dãy a = [3, 1, 3, 2, 3, 1]',
    traceInput: 'Input: a = [3, 1, 3, 2, 3, 1]',
    traceSteps: [
      {
        stepLabel: 'Bước 1',
        stateSummary: 'Lùa toàn bộ 6 phần tử vào các chuồng cnt[]',
        explanation: 'Duyệt qua dãy: số 3 vào chuồng 3 ba lần, số 1 vào chuồng 1 hai lần, số 2 vào chuồng 2 một lần.',
        highlightLine: 'cnt[1] = 2, cnt[2] = 1, cnt[3] = 3',
      },
      {
        stepLabel: 'Bước 2',
        stateSummary: 'Tính số cặp trong từng chuồng bằng c × (c − 1) / 2',
        explanation: 'Chuồng 1 có 2×1/2 = 1 cặp; chuồng 2 có 1×0/2 = 0 cặp; chuồng 3 có 3×2/2 = 3 cặp.',
        highlightLine: 'ans = 1 + 0 + 3 = 4',
      },
      {
        stepLabel: 'Bước 3',
        stateSummary: 'Kết luận: có đúng 4 cặp (i < j) thỏa a[i] == a[j]',
        explanation: 'Không cần 2 vòng lặp O(N²)! Ngay cả khi N = 2×10⁵, tổng số cặp lên tới ~2×10¹⁰ vẫn tính ra chỉ trong vài mili-giây.',
        highlightLine: 'print(ans)  # -> 4',
      },
    ],
    examTips: [
      'Số cặp c*(c-1)/2 có thể lên tới 2×10¹⁰ khi N = 2×10⁵ (vượt int 32-bit!). Trong C++ luôn dùng long long cho biến đếm cặp ans và tần suất c.',
      'Trong C++, phép lấy dư số âm (-3) % 5 ra -3 (không ra 2 như Python!). Luôn chuẩn hóa r = ((x % K) + K) % K để tránh truy cập mảng ở chỉ số âm gây Runtime Error.',
      'Khi dùng mảng tĩnh lớn trong C++ (ví dụ cnt[1000005]), hãy khai báo ngoài hàm main() hoặc dùng vector để không bị tràn bộ nhớ Stack.',
      'Với bài đếm cặp (i < j) có a[i] + a[j] == S, cộng freq[S - x] TRƯỚC rồi mới tăng freq[x]++ để mỗi cặp được đếm đúng 1 lần và không tự ghép phần tử với chính nó.',
    ],
  },
  {
    topicId: 'chuyen-de-tim-doan-con',
    orderLabel: '05',
    title: 'Chuyên đề Tìm đoạn con',
    shortTitle: 'Tìm đoạn con',
    subtitle: 'Làm chủ Cửa sổ trượt cố định, Kỹ thuật Hai con trỏ co giãn và Mảng cộng dồn + Bảng băm giải mọi bài toán Subarray O(N).',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 40,
    objectives: [
      'Phân biệt chính xác "Đoạn con liên tiếp" (Subarray) với "Dãy con bất kỳ" (Subsequence).',
      'Vận dụng Cửa sổ trượt cố định độ dài K và kỹ thuật Hai con trỏ (L, R) trên dãy số dương trong O(N).',
      'Kết hợp Mảng cộng dồn (Prefix Sum) với Bảng băm để đếm đoạn con có tổng bằng S hoặc chia hết cho K ngay cả khi có số âm.',
    ],
    conceptIntro:
      'Đoạn con (Subarray) là một phần gồm các phần tử đứng LIÊN TIẾP nhau trong mảng từ chỉ số L đến chỉ số R (a[L], a[L+1], ..., a[R]). Nếu duyệt thử mọi cặp (L, R) sẽ tốn O(N²) hoặc O(N³) và chắc chắn quá thời gian (TLE) khi N = 10⁵. Chuyên đề này trang bị 3 công cụ vàng giúp giải gọn mọi dạng bài tìm đoạn con chỉ trong O(N): Cửa sổ trượt, Hai con trỏ và Mảng cộng dồn kết hợp bảng băm.',
    syntaxBlocks: [
      {
        title: '1. Cửa sổ trượt độ dài cố định K (Sliding Window)',
        summary:
          'Tính tổng K phần tử đầu tiên. Khi trượt khung sang phải 1 ô, chỉ cần cộng phần tử mới a[i] và trừ phần tử vừa rời khung a[i - K] trong O(1).',
        pythonCode: `# Tổng lớn nhất của đoạn con liên tiếp độ dài K
cur = sum(a[:k])
best = cur
for i in range(k, n):
    cur += a[i] - a[i - k]
    if cur > best:
        best = cur
print(best)`,
        cppCode: `// Tổng lớn nhất của đoạn con liên tiếp độ dài K
long long cur = 0;
for (int i = 0; i < k; i++) cur += a[i];
long long best = cur;
for (int i = k; i < n; i++) {
    cur += a[i] - a[i - k];
    if (cur > best) best = cur;
}
cout << best << "\\n";`,
      },
      {
        title: '2. Kỹ thuật Hai con trỏ (Two Pointers) trên dãy số nguyên dương',
        summary:
          'Mở rộng đầu phải R từng bước; chừng nào tổng đoạn [L, R] vượt quá S thì thu hẹp đầu trái L sang phải. Cả L và R đều chỉ tiến về phía trước nên tổng thời gian là O(N)!',
        pythonCode: `# Độ dài đoạn con dài nhất có tổng <= S (mảng số dương)
l = 0
cur = 0
best = 0
for r in range(n):
    cur += a[r]
    while cur > S:
        cur -= a[l]
        l += 1
    if r - l + 1 > best:
        best = r - l + 1
print(best)`,
        cppCode: `// Độ dài đoạn con dài nhất có tổng <= S (mảng số dương)
int l = 0, best = 0;
long long cur = 0;
for (int r = 0; r < n; r++) {
    cur += a[r];
    while (cur > S) {
        cur -= a[l];
        l++;
    }
    best = max(best, r - l + 1);
}
cout << best << "\\n";`,
      },
      {
        title: '3. Mảng cộng dồn + Bảng băm (có cả số âm): đếm đoạn có tổng bằng S',
        summary:
          'Tổng đoạn [L, R] bằng S ⇔ pref[R] - pref[L - 1] == S ⇔ pref[L - 1] == pref[R] - S. Chỉ cần đếm xem giá trị (pref - S) đã xuất hiện bao nhiêu lần trước đó!',
        pythonCode: `# Đếm số đoạn con có tổng đúng bằng S (có thể chứa số âm)
cnt = {0: 1}  # Khởi tạo pref[0] = 0 xuất hiện 1 lần!
pref = 0
ans = 0
for x in a:
    pref += x
    ans += cnt.get(pref - S, 0)
    cnt[pref] = cnt.get(pref, 0) + 1
print(ans)`,
        cppCode: `// Đếm số đoạn con có tổng đúng bằng S (có thể chứa số âm)
unordered_map<long long, long long> cnt;
cnt.reserve(n * 2);
cnt[0] = 1; // Khởi tạo pref[0] = 0 xuất hiện 1 lần!
long long pref = 0, ans = 0;
for (long long x : a) {
    pref += x;
    auto it = cnt.find(pref - S);
    if (it != cnt.end()) ans += it->second;
    cnt[pref]++;
}
cout << ans << "\\n";`,
      },
    ],
    referenceTableTitle: 'Bảng chọn nhanh thuật toán cho bài toán Tìm đoạn con',
    referenceRows: [
      { syntax: 'Đoạn độ dài cố định K', pythonForm: 'cur += a[i] - a[i - k]', cppForm: 'cur += a[i] - a[i - k];', meaning: 'Cửa sổ trượt cố định, chạy O(N)' },
      { syntax: 'Đoạn dài nhất / đếm đoạn ≤ S (a[i] > 0)', pythonForm: 'while cur > S: cur -= a[l]; l += 1', cppForm: 'while (cur > S) cur -= a[l++];', meaning: 'Hai con trỏ co giãn O(N), chỉ đúng khi a[i] ≥ 0' },
      { syntax: 'Đoạn ngắn nhất có tổng ≥ S (a[i] > 0)', pythonForm: 'while cur >= S: ans=min(...); l+=1', cppForm: 'while (cur >= S) { ans=min(...); cur-=a[l++]; }', meaning: 'Cập nhật đáp án ngay bên trong vòng while' },
      { syntax: 'Tổng bằng S (có cả số âm)', pythonForm: 'cnt = {0: 1}; ans += cnt.get(pref-S, 0)', cppForm: 'cnt[0] = 1; ans += cnt[pref - S];', meaning: 'Prefix Sum + Hash Map O(N)' },
      { syntax: 'Tổng chia hết cho K (có số âm)', pythonForm: 'rem[0] = 1; r = pref % K', cppForm: 'rem[0] = 1; r = ((pref % K) + K) % K;', meaning: 'Hai prefix cùng số dư mod K tạo 1 đoạn chia hết' },
    ],
    traceTitle: 'Mô phỏng từng bước: Hai con trỏ tìm đoạn dài nhất có tổng ≤ 7 trên [2, 1, 5, 1, 3, 2]',
    traceInput: 'Input: a = [2, 1, 5, 1, 3, 2], S = 7',
    traceSteps: [
      {
        stepLabel: 'Bước 1 (r=0,1)',
        stateSummary: 'L = 0, R = 1, đoạn [2, 1], cur = 3 ≤ 7, best = 2',
        explanation: 'Thêm 2 rồi 1: tổng là 3 ≤ 7, đoạn hợp lệ độ dài 2.',
        highlightLine: 'cur = 2 + 1 = 3  -> best = max(0, 1 - 0 + 1) = 2',
      },
      {
        stepLabel: 'Bước 2 (r=2)',
        stateSummary: 'Thêm 5 → cur = 8 > 7 → đẩy L lên 1 (bỏ 2) → cur = 6 ≤ 7',
        explanation: 'Tổng vượt 7 nên phải co đầu trái L từ 0 lên 1, còn đoạn [1, 5] tổng 6, độ dài 2.',
        highlightLine: 'while cur > 7: cur -= a[0] (2); l = 1  -> cur = 6',
      },
      {
        stepLabel: 'Bước 3 (r=3)',
        stateSummary: 'Thêm 1 → đoạn [1, 5, 1], cur = 7 ≤ 7, best = 3',
        explanation: 'Đoạn từ L=1 đến R=3 có tổng đúng bằng 7 ≤ 7, cập nhật kỷ lục độ dài best = 3!',
        highlightLine: 'cur = 6 + 1 = 7  -> best = max(2, 3 - 1 + 1) = 3',
      },
      {
        stepLabel: 'Bước 4 (r=4,5)',
        stateSummary: 'Lượt cuối đạt đoạn [1, 3, 2] tổng 6 (độ dài 3) → Kết quả = 3',
        explanation: 'Kết thúc duyệt mảng trong đúng O(N), độ dài lớn nhất tìm được là 3.',
        highlightLine: 'print(best)  # -> 3',
      },
    ],
    examTips: [
      'Khi dùng kỹ thuật Prefix Sum + Hash Map đếm đoạn con, TUYỆT ĐỐI KHÔNG QUÊN khởi tạo cnt[0] = 1 (tương ứng tiền tố rỗng pref[0] = 0 để đếm cả các đoạn bắt đầu từ phần tử đầu tiên a[0]).',
      'Kỹ thuật Hai con trỏ (co giãn L, R theo tổng) CHỈ ĐÚNG khi mọi phần tử đều không âm (a[i] ≥ 0). Nếu mảng có số âm, tổng không đơn điệu nên phải dùng Prefix Sum + Hash Map.',
      'Khi đếm số đoạn con có tổng ≤ S bằng hai con trỏ, với mỗi đầu phải R và đầu trái nhỏ nhất hợp lệ L, có đúng (R - L + 1) đoạn kết thúc tại R thỏa mãn (chú ý biến ans phải là long long vì số đoạn tới N(N+1)/2 ≈ 2×10¹⁰).',
      'Khi đếm số đoạn gồm toàn phần tử thỏa tính chất (ví dụ toàn số dương), một khối liên tiếp độ dài len tạo ra len × (len + 1) / 2 đoạn con.',
    ],
  },
  {
    topicId: 'chuyen-de-day-con-lon-nhat',
    orderLabel: '06',
    title: 'Chuyên đề Tìm dãy con lớn nhất',
    shortTitle: 'Tìm dãy con lớn nhất',
    subtitle: 'Thuật toán Kadane (cơ bản, truy vết, mảng vòng tròn) và Quy hoạch động tìm Dãy con tăng dài nhất (LIS O(N log N) & MSIS).',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 45,
    objectives: [
      'Nắm vững Thuật toán Kadane O(N) tìm đoạn con liên tiếp có tổng lớn nhất và mở rộng sang truy vết [L, R] và mảng vòng tròn.',
      'Hiểu tư duy Quy hoạch động 1 chiều cho bài toán Dãy con tăng dài nhất (LIS), Dãy con tăng có tổng lớn nhất (MSIS) và Dãy con không kề nhau.',
      'Tối ưu bài toán LIS từ O(N²) xuống O(N log N) bằng mảng tails và tìm kiếm nhị phân (bisect_left / lower_bound).',
    ],
    conceptIntro:
      'Trong các kỳ thi HSG Tin học THCS cấp Huyện và cấp Tỉnh, nhóm bài "Tìm dãy con lớn nhất" bao gồm hai nhánh kinh điển: (1) Đoạn con liên tiếp có tổng lớn nhất — giải gọn bằng Thuật toán Kadane O(N); và (2) Dãy con (không nhất thiết liên tiếp) tăng dài nhất hoặc có tổng lớn nhất — bài toán nhập môn quan trọng nhất của Quy hoạch động (DP). Nắm vững chuyên đề này giúp học sinh ăn trọn điểm ở câu 3 và câu 4 của đề thi.',
    syntaxBlocks: [
      {
        title: '1. Thuật toán Kadane O(N) tìm đoạn con liên tiếp tổng lớn nhất',
        summary:
          'Tại mỗi vị trí i, đoạn con tốt nhất kết thúc tại i chỉ có 2 lựa chọn: nối tiếp vào cur trước đó (cur + a[i]) hoặc bắt đầu lại từ chính a[i].',
        pythonCode: `# Kadane cơ bản (đúng cả khi mảng toàn số âm)
cur = a[0]
best = a[0]
for i in range(1, n):
    cur = a[i] if a[i] > cur + a[i] else cur + a[i]
    if cur > best:
        best = cur
print(best)`,
        cppCode: `// Kadane cơ bản (đúng cả khi mảng toàn số âm)
long long cur = a[0], best = a[0];
for (int i = 1; i < n; i++) {
    cur = max(a[i], cur + a[i]);
    best = max(best, cur);
}
cout << best << "\\n";`,
      },
      {
        title: '2. Dãy con tăng ngặt dài nhất (LIS) tối ưu O(N log N)',
        summary:
          'Mảng tails[k] lưu giá trị kết thúc nhỏ nhất có thể của một dãy con tăng độ dài k + 1. Vì tails luôn tăng dần, ta tìm vị trí thay thế bằng tìm kiếm nhị phân.',
        pythonCode: `from bisect import bisect_left

tails = []
for x in a:
    pos = bisect_left(tails, x)  # Dùng bisect_right nếu không giảm
    if pos == len(tails):
        tails.append(x)
    else:
        tails[pos] = x
print(len(tails))`,
        cppCode: `vector<long long> tails;
for (long long x : a) {
    // Dùng upper_bound nếu dãy không giảm (a[i] <= a[j])
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x);
    else *it = x;
}
cout << tails.size() << "\\n";`,
      },
      {
        title: '3. Quy hoạch động Dãy con không kề nhau có tổng lớn nhất',
        summary:
          'Tại phần tử thứ i, ta có thể BỎ QUA a[i] (giữ prev1) hoặc CHỌN a[i] cộng với kết quả tốt nhất trước vị trí i - 1 (max(0, prev2) + a[i]).',
        pythonCode: `# Chọn tập phần tử không đứng kề nhau có tổng lớn nhất (khác rỗng)
prev2 = a[0]
prev1 = max(a[0], a[1]) if n >= 2 else a[0]
for i in range(2, n):
    take = max(0, prev2) + a[i]
    cur = max(prev1, take)
    prev2, prev1 = prev1, cur
print(prev1)`,
        cppCode: `// Chọn tập phần tử không đứng kề nhau có tổng lớn nhất (khác rỗng)
long long prev2 = a[0];
long long prev1 = (n >= 2) ? max(a[0], a[1]) : a[0];
for (int i = 2; i < n; i++) {
    long long take = max(0LL, prev2) + a[i];
    long long cur = max(prev1, take);
    prev2 = prev1;
    prev1 = cur;
}
cout << prev1 << "\\n";`,
      },
    ],
    referenceTableTitle: 'So sánh nhanh các biến thể Dãy con lớn nhất',
    referenceRows: [
      { syntax: 'Đoạn con tổng lớn nhất', pythonForm: 'cur = max(x, cur + x)', cppForm: 'cur = max(x, cur + x);', meaning: 'Thuật toán Kadane — O(N), O(1) bộ nhớ' },
      { syntax: 'Mảng vòng tròn', pythonForm: 'max(max_k, total - min_k)', cppForm: 'max(maxK, total - minK);', meaning: 'Nếu maxK < 0 (toàn số âm) thì đáp án là maxK' },
      { syntax: 'Dãy tăng ngặt dài nhất (LIS)', pythonForm: 'bisect_left(tails, x)', cppForm: 'lower_bound(tails.begin(), ...)', meaning: 'Tối ưu O(N log N) chạy mượt N = 2×10⁵' },
      { syntax: 'Dãy không giảm dài nhất', pythonForm: 'bisect_right(tails, x)', cppForm: 'upper_bound(tails.begin(), ...)', meaning: 'Cho phép các phần tử bằng nhau (≤)' },
      { syntax: 'Dãy tăng có tổng lớn nhất', pythonForm: 'dp[i] = max(dp[j] + a[i])', cppForm: 'if (a[j] < a[i]) dp[i]=max(dp[i], dp[j]+a[i]);', meaning: 'Quy hoạch động O(N²) cho N ≤ 2000' },
    ],
    traceTitle: 'Mô phỏng từng bước: Thuật toán Kadane trên dãy a = [-2, 4, -1, 3, -5, 2]',
    traceInput: 'Input: a = [-2, 4, -1, 3, -5, 2]',
    traceSteps: [
      {
        stepLabel: 'Khởi tạo',
        stateSummary: 'i = 0 (a[0] = -2)  →  cur = -2, best = -2',
        explanation: 'Luôn khởi tạo cur = best = a[0] để thuật toán hoạt động chính xác ngay cả khi toàn bộ mảng là số âm.',
        highlightLine: 'cur = -2, best = -2',
      },
      {
        stepLabel: 'i = 1 (x = 4)',
        stateSummary: 'cur = max(4, -2 + 4) = 4  →  best = 4',
        explanation: 'Vì tổng cũ (-2) < 0 làm giảm tổng, nên bỏ đoạn cũ và mở đoạn mới ngay tại phần tử 4.',
        highlightLine: 'cur = 4, best = 4  # đoạn [4]',
      },
      {
        stepLabel: 'i = 2, 3 (x = -1, 3)',
        stateSummary: 'i=2: cur = 3;  i=3: cur = 3 + 3 = 6  →  best = 6',
        explanation: 'Tại x = -1, cur giảm còn 3 (> 0 nên vẫn giữ lại); sang x = 3 ta được đoạn [4, -1, 3] tổng 6 là kỷ lục mới!',
        highlightLine: 'cur = 6, best = 6  # đoạn [4, -1, 3]',
      },
      {
        stepLabel: 'i = 4, 5 (x = -5, 2)',
        stateSummary: 'i=4: cur = 1;  i=5: cur = 3  →  Kết quả best = 6',
        explanation: 'Không vượt qua 6. Đáp án cuối cùng là 6 (từ vị trí 2 đến vị trí 4).',
        highlightLine: 'print(best)  # -> 6',
      },
    ],
    examTips: [
      'Với bài Kadane đoạn con KHÁC RỖNG, không bao giờ khởi tạo best = 0! Nếu mảng toàn số âm (ví dụ [-5, -2, -8]), khởi tạo best = 0 sẽ in sai thành 0 thay vì -2.',
      'Ở bài Kadane mảng vòng tròn: nếu mọi phần tử đều âm thì total == minKadane, khiến total - minKadane == 0 (đoạn rỗng — SAI!). Phải kiểm tra nếu maxKadane < 0 thì in maxKadane.',
      'Phân biệt cực kỳ cẩn thận giữa lower_bound / bisect_left (dãy TĂNG NGẶT a[i] < a[j]) và upper_bound / bisect_right (dãy KHÔNG GIẢM a[i] ≤ a[j]).',
      'Khi truy vết đoạn [L, R] trong Kadane: nếu cur + a[i] < a[i] thì đặt lại start = i và cur = a[i]; còn khi cur > best thì cập nhật best = cur, bestL = start, bestR = i.',
    ],
  },
  {
    topicId: 'chuyen-de-chuong-trinh-con',
    orderLabel: '07',
    title: 'Chuyên đề Chương trình con',
    shortTitle: 'Chương trình con',
    subtitle: 'Thiết kế hàm (Function), thủ tục (void), tái sử dụng khối xử lý số học và hàm đệ quy chia để trị trong Python 3 & C++ 17.',
    levelLabel: 'Cơ bản → Nâng cao',
    estimatedMinutes: 35,
    objectives: [
      'Thành thạo cách định nghĩa và gọi hàm có giá trị trả về (def trong Python, kiểu hàm + return trong C++).',
      'Chia nhỏ bài toán HSG phức tạp thành các hàm độc lập sạch sẽ: laNT(x), daoSo(x), tongCS(x), ucln(a, b), laChinhPhuong(x).',
      'Biết viết hàm đệ quy chuẩn có điều kiện dừng rõ ràng (như thuật toán Lũy thừa nhị phân O(log B)).',
    ],
    conceptIntro:
      'Chương trình con (Hàm và Thủ tục) giúp tách một bài toán phức tạp thành nhiều khối xử lý nhỏ gọn, có tên gọi rõ nghĩa và có thể gọi lại nhiều lần. Trong phòng thi HSG Tin học THCS, viết chương trình con không chỉ giúp bài làm ngắn đi một nửa, cực dễ gỡ lỗi mà còn là chìa khóa để cài đặt các thuật toán kết hợp nhiều điều kiện (như Số siêu nguyên tố, Số nguyên tố đối xứng, Rút gọn phân số) và các thuật toán đệ quy chia để trị (Lũy thừa nhanh O(log B)).',
    syntaxBlocks: [
      {
        title: '1. Hàm kiểm tra tính chất & kết hợp nhiều hàm con',
        summary:
          'Mỗi hàm làm tròn đúng một nhiệm vụ (kiểm tra nguyên tố, đảo ngược số). Khi kết hợp lại, thân chương trình chính đọc lên tự nhiên như tiếng Việt.',
        pythonCode: `def la_nguyen_to(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

def dao_so(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev

# Kết hợp 2 hàm: kiểm tra số nguyên tố đối xứng
def la_nt_doi_xung(n):
    return n == dao_so(n) and la_nguyen_to(n)`,
        cppCode: `bool laNguyenTo(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

long long daoSo(long long n) {
    long long rev = 0;
    while (n > 0) {
        rev = rev * 10 + n % 10;
        n /= 10;
    }
    return rev;
}

// Kết hợp 2 hàm: kiểm tra số nguyên tố đối xứng
bool laNTDoiXung(long long n) {
    return n == daoSo(n) && laNguyenTo(n);
}`,
      },
      {
        title: '2. Tham trị và Tham chiếu (& trong C++ / trả về tuple trong Python)',
        summary:
          'Khi cần thay đổi hoặc trả về nhiều giá trị cùng lúc (ví dụ rút gọn phân số trả về cả tử và mẫu), Python trả về tuple (tu, mau), còn C++ có thể dùng tham chiếu (&).',
        pythonCode: `def ucln(a, b):
    a, b = abs(a), abs(b)
    while b != 0:
        a, b = b, a % b
    return a

def rut_gon(tu, mau):
    if mau < 0:
        tu, mau = -tu, -mau
    g = ucln(tu, mau)
    return tu // g, mau // g`,
        cppCode: `long long ucln(long long a, long long b) {
    a = llabs(a); b = llabs(b);
    while (b != 0) { long long r = a % b; a = b; b = r; }
    return a;
}

void rutGon(long long &tu, long long &mau) {
    if (mau < 0) { tu = -tu; mau = -mau; }
    long long g = ucln(tu, mau);
    tu /= g; mau /= g;
}`,
      },
      {
        title: '3. Hàm đệ quy chia để trị: Lũy thừa nhị phân a^b mod m',
        summary:
          'Thay vì nhân a đủ b lần (O(b) → TLE khi b = 10¹⁸), hàm đệ quy chia đôi số mũ b // 2 ở mỗi bước chỉ tốn O(log b) ≈ 60 bước!',
        pythonCode: `def luy_thua(a, b, m):
    if b == 0:
        return 1 % m
    half = luy_thua(a, b // 2, m)
    res = (half * half) % m
    if b % 2 == 1:
        res = (res * (a % m)) % m
    return res`,
        cppCode: `long long luyThua(long long a, long long b, long long m) {
    if (b == 0) return 1 % m;
    long long half = luyThua(a, b / 2, m);
    long long res = (half * half) % m;
    if (b % 2 == 1) res = (res * (a % m)) % m;
    return res;
}`,
      },
    ],
    referenceTableTitle: 'Các thành phần cốt lõi khi viết Chương trình con',
    referenceRows: [
      { syntax: 'Hàm trả về giá trị', pythonForm: 'def ten(x): return kq', cppForm: 'long long ten(long long x) { return kq; }', meaning: 'Tính toán và trả kết quả về nơi gọi' },
      { syntax: 'Thủ tục (không trả về)', pythonForm: 'def in_kq(x): print(x)', cppForm: 'void inKQ(long long x) { cout << x; }', meaning: 'Thực hiện tác vụ hoặc sửa tham chiếu' },
      { syntax: 'Truyền tham chiếu', pythonForm: 'return a, b  (trả tuple)', cppForm: 'void f(long long &a, long long &b)', meaning: 'Thay đổi trực tiếp biến gốc trong C++' },
      { syntax: 'Truyền mảng lớn (C++)', pythonForm: 'def f(a): ...', cppForm: 'long long f(const vector<long long>& a)', meaning: 'Luôn thêm & ở C++ để không sao chép mảng tốn O(N)!' },
      { syntax: 'Đệ quy an toàn', pythonForm: 'if b == 0: return 1', cppForm: 'if (b == 0) return 1 % m;', meaning: 'Luôn đặt điều kiện dừng (base case) ở dòng đầu' },
    ],
    traceTitle: 'Mô phỏng từng bước: Hàm laSieuNguyenTo(233) gọi hàm con laNguyenTo(x)',
    traceInput: 'Input: n = 233',
    traceSteps: [
      {
        stepLabel: 'Lần gọi 1',
        stateSummary: 'n = 233  →  gọi laNguyenTo(233) = True',
        explanation: '233 không chia hết cho số nào từ 2 đến 15 nên 233 là số nguyên tố. Tiếp tục cắt bỏ chữ số cuối: n = 233 // 10 = 23.',
        highlightLine: 'laNguyenTo(233) == True  -> n = 23',
      },
      {
        stepLabel: 'Lần gọi 2',
        stateSummary: 'n = 23  →  gọi laNguyenTo(23) = True',
        explanation: '23 là số nguyên tố. Cắt bỏ chữ số cuối: n = 23 // 10 = 2.',
        highlightLine: 'laNguyenTo(23) == True  -> n = 2',
      },
      {
        stepLabel: 'Lần gọi 3',
        stateSummary: 'n = 2  →  gọi laNguyenTo(2) = True  →  n = 0',
        explanation: '2 là số nguyên tố. Cắt tiếp n = 2 // 10 = 0, vòng lặp kết thúc không phát hiện lỗi nào → trả về True!',
        highlightLine: 'return True  # 233 là số siêu nguyên tố',
      },
    ],
    examTips: [
      'Trong C++, khi truyền vector hoặc string vào hàm, LUÔN truyền bằng tham chiếu (const vector<long long>& a). Nếu quên dấu &, mỗi lần gọi hàm sẽ sao chép toàn bộ mảng làm chậm chương trình và gây TLE!',
      'Kiểm tra điều kiện NHANH hơn trước khi kết hợp với phép && / and: ví dụ viết (n == daoSo(n) && laNguyenTo(n)) nhanh hơn gấp nhiều lần so với kiểm tra nguyên tố trước rồi mới kiểm tra đối xứng.',
      'Trong hàm kiểm tra số chính phương với x ≤ 10¹², lấy r = isqrt(x) (Python) hoặc r = round(sqrt((long double)x)) rồi kiểm tra chính xác r * r == x để tránh sai số làm tròn của hàm sqrt().',
      'Khi viết hàm đệ quy Lũy thừa nhị phân luyThua(a, b, m), luôn lưu biến half = luyThua(a, b/2, m) và nhân half * half — tuyệt đối không viết luyThua(a, b/2, m) * luyThua(a, b/2, m) vì sẽ gọi lặp 2 lần làm độ phức tạp bung thành O(b)!',
    ],
  },
  ...THEORY_MODULES_PART2,
];

