import type { SeedProblem } from './seedCatalog';

export const CHUONG_TRINH_CON_PROBLEMS: SeedProblem[] = [
  {
    id: 'CTC01',
    themisCode: 'CTC01',
    title: 'Bài 01: Viết hàm tổng chữ số tìm số có tổng chữ số lớn nhất',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho N số nguyên dương a₁, a₂, ..., aₙ. Hãy viết chương trình con tongChuSo(x) tính tổng các chữ số của x, từ đó tìm số có tổng các chữ số LỚN NHẤT trong dãy.\n\nNếu có nhiều số cùng có tổng chữ số lớn nhất, hãy chọn số có giá trị LỚN HƠN.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp CTC01.INP).',
    outputFormat: 'Ghi hai số nguyên cách nhau một dấu cách: giá trị số tìm được và tổng các chữ số của nó.',
    constraintsText: '1 ≤ N ≤ 10⁵; 1 ≤ aᵢ ≤ 10¹⁸.',
    sampleInput: '5\n29 45 198 99 78',
    sampleOutput: '198 18',
    solutionPython: `import sys

def tong_chu_so(x):
    s = 0
    while x > 0:
        s += x % 10
        x //= 10
    return s

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    best_num = -1
    best_sum = -1
    for x in data[1 : n + 1]:
        ts = tong_chu_so(x)
        if ts > best_sum or (ts == best_sum and x > best_num):
            best_sum = ts
            best_num = x
    print(best_num, best_sum)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int tongChuSo(long long x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long bestNum = -1;
    int bestSum = -1;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int ts = tongChuSo(x);
        if (ts > bestSum || (ts == bestSum && x > bestNum)) {
            bestSum = ts;
            bestNum = x;
        }
    }
    cout << bestNum << " " << bestSum << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tách riêng hàm tongChuSo(x) dùng vòng lặp while x > 0 để tính tổng các chữ số của x.
- Trong hàm chính, duyệt từng số x, gọi ts = tongChuSo(x) và so sánh theo 2 tiêu chí: ưu tiên ts lớn hơn, nếu bằng nhau ưu tiên giá trị x lớn hơn.

2. Các bước thực hiện
- Bước 1: Định nghĩa hàm tongChuSo(x) nhận số nguyên 64-bit và trả về tổng chữ số.
- Bước 2: Đọc N và lần lượt duyệt các số a[i], cập nhật (bestNum, bestSum).
- Bước 3: In ra bestNum và bestSum.

3. Minh họa trên ví dụ
- Các số [29, 45, 198, 99, 78] có tổng chữ số lần lượt: 11, 9, 18, 18, 15.
- Cả 198 và 99 đều có tổng chữ số là 18, chọn giá trị lớn hơn là 198 → in "198 18".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N log₁₀ A), bộ nhớ O(1).
- Lưu ý: Tham số của tongChuSo phải là long long trong C++ vì aᵢ ≤ 10¹⁸.`,
    tests: [
      { orderIndex: 1, inputData: '5\n29 45 198 99 78\n', expectedOutput: '198 18', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '3\n100 10 1\n', expectedOutput: '100 1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n999 888 777 998\n', expectedOutput: '999 27', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2\n999999999999999999 1000000000000000000\n', expectedOutput: '999999999999999999 162', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1\n5\n', expectedOutput: '5 5', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC02',
    themisCode: 'CTC02',
    title: 'Bài 02: Viết hàm kiểm tra nguyên tố — Đếm và tính tổng số nguyên tố',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên a₁, a₂, ..., aₙ. Hãy viết hàm laNguyenTo(x) để đếm số lượng các số nguyên tố có trong mảng và tính tổng của chúng.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp CTC02.INP).',
    outputFormat: 'Ghi hai số nguyên cách nhau một dấu cách: số lượng và tổng các số nguyên tố trong mảng.',
    constraintsText: '1 ≤ N ≤ 10⁴; -10⁹ ≤ aᵢ ≤ 10⁹.',
    sampleInput: '6\n-3 2 4 7 11 1',
    sampleOutput: '3 20',
    solutionPython: `import sys

def la_nguyen_to(x):
    if x < 2:
        return False
    if x == 2:
        return True
    if x % 2 == 0:
        return False
    i = 3
    while i * i <= x:
        if x % i == 0:
            return False
        i += 2
    return True

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = 0
    total = 0
    for x in data[1 : n + 1]:
        if la_nguyen_to(x):
            cnt += 1
            total += x
    print(cnt, total)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool laNguyenTo(long long x) {
    if (x < 2) return false;
    if (x == 2) return true;
    if (x % 2 == 0) return false;
    for (long long i = 3; i * i <= x; i += 2) {
        if (x % i == 0) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    int cnt = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (laNguyenTo(x)) {
            cnt++;
            total += x;
        }
    }
    cout << cnt << " " << total << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Viết hàm laNguyenTo(x) tối ưu bước nhảy lẻ: loại ngay x < 2, trả True cho x == 2, loại số chẵn > 2, sau đó chỉ kiểm tra các ước lẻ từ 3 đến √x (giảm một nửa số bước lặp!).
- Gọi hàm laNguyenTo(x) cho từng phần tử trong mảng để đếm và cộng dồn.

2. Các bước thực hiện
- Bước 1: Xây dựng hàm laNguyenTo(x) chạy O(√x).
- Bước 2: Đọc N và duyệt từng phần tử x: nếu laNguyenTo(x) đúng thì tăng cnt và cộng x vào total.
- Bước 3: In cnt và total.

3. Minh họa trên ví dụ
- Mảng [-3, 2, 4, 7, 11, 1]: số âm -3 và số 1 đều không phải nguyên tố; các số nguyên tố là 2, 7, 11 → số lượng 3, tổng 20.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N√A), bộ nhớ O(1).
- Lưu ý: Số 1, số 0 và số âm đều có x < 2 nên trả về False ngay dòng đầu hàm.`,
    tests: [
      { orderIndex: 1, inputData: '6\n-3 2 4 7 11 1\n', expectedOutput: '3 20', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n0 1 -5 9\n', expectedOutput: '0 0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n1000000007 1000000009 4\n', expectedOutput: '2 2000000016', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5\n2 2 3 3 5\n', expectedOutput: '5 15', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4\n97 99 101 103\n', expectedOutput: '3 301', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC03',
    themisCode: 'CTC03',
    title: 'Bài 03: Viết hàm đảo số — Đếm số đối xứng trong đoạn [A, B]',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên dương A và B (A ≤ B). Hãy viết hàm daoSo(x) trả về số đảo ngược của x, từ đó đếm số lượng các số đối xứng (x == daoSo(x)) nằm trong đoạn [A, B].',
    inputFormat: 'Một dòng chứa hai số nguyên dương A và B (hoặc tệp CTC03.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng số đối xứng trong đoạn [A, B].',
    constraintsText: '1 ≤ A ≤ B ≤ 10⁵.',
    sampleInput: '10 100',
    sampleOutput: '9',
    solutionPython: `import sys

def dao_so(x):
    rev = 0
    while x > 0:
        rev = rev * 10 + x % 10
        x //= 10
    return rev

data = list(map(int, sys.stdin.read().split()))
if len(data) >= 2:
    a, b = data[0], data[1]
    cnt = 0
    for x in range(a, b + 1):
        if x == dao_so(x):
            cnt += 1
    print(cnt)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int daoSo(int x) {
    int rev = 0;
    while (x > 0) {
        rev = rev * 10 + x % 10;
        x /= 10;
    }
    return rev;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    if (!(cin >> a >> b)) return 0;
    int cnt = 0;
    for (int x = a; x <= b; x++) {
        if (x == daoSo(x)) cnt++;
    }
    cout << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tách hàm daoSo(x) đảo ngược các chữ số của x bằng vòng lặp while x > 0 (vì x truyền theo tham trị nên biến x ở hàm chính không bị thay đổi!).
- Duyệt từng số x trong [A, B], nếu x == daoSo(x) thì tăng biến đếm.

2. Các bước thực hiện
- Bước 1: Định nghĩa hàm daoSo(x).
- Bước 2: Đọc A, B và duyệt x từ A đến B, đếm các số thỏa x == daoSo(x).
- Bước 3: In kết quả.

3. Minh họa trên ví dụ
- Trong [10, 100], các số đối xứng là: 11, 22, 33, 44, 55, 66, 77, 88, 99 → đúng 9 số.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O((B - A) log₁₀ B), với B ≤ 10⁵ chỉ tốn ~5×10⁵ phép tính.
- Lưu ý: Mọi số có 1 chữ số (1..9) đều là số đối xứng.`,
    tests: [
      { orderIndex: 1, inputData: '10 100\n', expectedOutput: '9', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1 9\n', expectedOutput: '9', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '100 200\n', expectedOutput: '10', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '121 121\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 100000\n', expectedOutput: '1098', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC04',
    themisCode: 'CTC04',
    title: 'Bài 04: Viết hàm kiểm tra số hoàn hảo',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một số nguyên dương x được gọi là "số hoàn hảo" nếu tổng tất cả các ước nguyên dương thực sự (nhỏ hơn x) của nó bằng chính x. Ví dụ: 6 = 1 + 2 + 3 và 28 = 1 + 2 + 4 + 7 + 14.\n\nCho N số nguyên dương, hãy viết hàm laSoHoanHao(x) và đếm xem có bao nhiêu số hoàn hảo trong danh sách.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp CTC04.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng số hoàn hảo trong mảng.',
    constraintsText: '1 ≤ N ≤ 10⁴; 1 ≤ aᵢ ≤ 10⁹.',
    sampleInput: '5\n6 12 28 496 10',
    sampleOutput: '3',
    solutionPython: `import sys

def la_so_hoan_hao(x):
    if x < 6:
        return False
    s = 1
    i = 2
    while i * i <= x:
        if x % i == 0:
            s += i
            if i * i != x:
                s += x // i
            if s > x:
                return False
        i += 1
    return s == x

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = 0
    for x in data[1 : n + 1]:
        if la_so_hoan_hao(x):
            cnt += 1
    print(cnt)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool laSoHoanHao(long long x) {
    if (x < 6) return false;
    long long s = 1;
    for (long long i = 2; i * i <= x; i++) {
        if (x % i == 0) {
            s += i;
            if (i * i != x) s += x / i;
            if (s > x) return false;
        }
    }
    return s == x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (laSoHoanHao(x)) cnt++;
    }
    cout << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Viết hàm laSoHoanHao(x) tính tổng ước thực sự bằng cách duyệt cặp ước (i, x / i) với 2 ≤ i ≤ √x (khởi tạo tổng s = 1 vì 1 luôn là ước thực sự của mọi x ≥ 2).
- Khi i * i == x (số chính phương), chỉ cộng i một lần. Nếu tổng s vượt quá x thì dừng sớm trả về False ngay!

2. Các bước thực hiện
- Bước 1: Xây dựng hàm laSoHoanHao(x): nếu x < 6 trả False; cộng các cặp ước tới √x.
- Bước 2: Đọc N và gọi hàm kiểm tra cho từng phần tử, đếm số lượng thỏa mãn.
- Bước 3: In kết quả.

3. Minh họa trên ví dụ
- Trong [6, 12, 28, 496, 10]: có 3 số hoàn hảo là 6, 28 và 496 → in 3.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N√A), bộ nhớ O(1).
- Lưu ý: Số 1 KHÔNG phải số hoàn hảo (vì không có ước thực sự nhỏ hơn nó); và trong vòng lặp nhớ kiểm tra i * i != x để không cộng trùng căn bậc hai.`,
    tests: [
      { orderIndex: 1, inputData: '5\n6 12 28 496 10\n', expectedOutput: '3', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n1 2 3 4\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n8128 33550336 100000000\n', expectedOutput: '2', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3\n6 6 28\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '2\n25 36\n', expectedOutput: '0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC05',
    themisCode: 'CTC05',
    title: 'Bài 05: Viết hàm rút gọn phân số tối giản',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một phân số a/b với tử số nguyên a và mẫu số nguyên khác 0 là b. Hãy viết hàm ucln(x, y) và thủ tục/hàm rutGon(a, b) để đưa phân số về dạng tối giản sao cho mẫu số luôn DƯƠNG (b > 0). (Nếu tử số a = 0 thì dạng tối giản là 0 1).',
    inputFormat: 'Một dòng chứa hai số nguyên a và b (b ≠ 0) (hoặc tệp CTC05.INP).',
    outputFormat: 'Ghi hai số nguyên là tử số và mẫu số sau khi rút gọn, cách nhau một dấu cách.',
    constraintsText: '-10¹⁸ ≤ a, b ≤ 10¹⁸; b ≠ 0.',
    sampleInput: '18 -24',
    sampleOutput: '-3 4',
    solutionPython: `import sys

def ucln(x, y):
    x, y = abs(x), abs(y)
    while y != 0:
        x, y = y, x % y
    return x

def rut_gon(a, b):
    if b < 0:
        a, b = -a, -b
    g = ucln(a, b)
    return a // g, b // g

data = list(map(int, sys.stdin.read().split()))
if len(data) >= 2:
    tu, mau = rut_gon(data[0], data[1])
    print(tu, mau)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

long long ucln(long long x, long long y) {
    x = llabs(x);
    y = llabs(y);
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

void rutGon(long long &a, long long &b) {
    if (b < 0) {
        a = -a;
        b = -b;
    }
    long long g = ucln(a, b);
    a /= g;
    b /= g;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    rutGon(a, b);
    cout << a << " " << b << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tách hai chương trình con sạch sẽ:
  + Hàm ucln(x, y) lấy trị tuyệt đối rồi chạy thuật toán Euclid.
  + Thủ tục rutGon(a, b) (dùng tham chiếu & trong C++ hoặc trả tuple trong Python): nếu mẫu b < 0 thì đổi dấu cả a và b, rồi chia cả hai cho g = ucln(a, b).

2. Các bước thực hiện
- Bước 1: Đọc a và b.
- Bước 2: Gọi rutGon(a, b): đổi dấu nếu b < 0, tính g = ucln(|a|, |b|), chia a /= g và b /= g.
- Bước 3: In a và b.

3. Minh họa trên ví dụ
- a = 18, b = -24: đổi dấu thành (-18, 24), ucln(18, 24) = 6 → chia cho 6 được (-3, 4).
- a = 0, b = -7: đổi dấu thành (0, 7), ucln(0, 7) = 7 → chia cho 7 được (0, 1)!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log min(|a|, |b|)), bộ nhớ O(1).
- Lưu ý: Dùng llabs() (không dùng abs() 32-bit) trong C++ khi làm việc với kiểu long long.`,
    tests: [
      { orderIndex: 1, inputData: '18 -24\n', expectedOutput: '-3 4', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0 -15\n', expectedOutput: '0 1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '-12 -18\n', expectedOutput: '2 3', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '17 19\n', expectedOutput: '17 19', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000000000000000 250000000000000000\n', expectedOutput: '4 1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC06',
    themisCode: 'CTC06',
    title: 'Bài 06: Viết hàm kiểm tra số chính phương — Đếm và tìm lớn nhất',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một số nguyên x được gọi là số chính phương nếu tồn tại số nguyên k ≥ 0 sao cho k² = x (số âm không phải số chính phương; 0 = 0² là số chính phương).\n\nCho mảng N số nguyên, hãy viết hàm laChinhPhuong(x) để đếm số lượng số chính phương và tìm số chính phương LỚN NHẤT trong mảng (nếu không có số chính phương nào, ghi "0 -1").',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a₁, a₂, ..., aₙ (hoặc tệp CTC06.INP).',
    outputFormat: 'Ghi hai số nguyên: số lượng số chính phương và số chính phương lớn nhất (hoặc -1 nếu không có).',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; -10¹² ≤ aᵢ ≤ 10¹².',
    sampleInput: '6\n-4 0 9 15 25 16',
    sampleOutput: '4 25',
    solutionPython: `import sys
from math import isqrt

def la_chinh_phuong(x):
    if x < 0:
        return False
    r = isqrt(x)
    return r * r == x

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = 0
    best = -1
    for x in data[1 : n + 1]:
        if la_chinh_phuong(x):
            cnt += 1
            if x > best:
                best = x
    print(cnt, best)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool laChinhPhuong(long long x) {
    if (x < 0) return false;
    long long r = static_cast<long long>(llround(sqrt((long double)x)));
    return r * r == x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    int cnt = 0;
    long long best = -1;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (laChinhPhuong(x)) {
            cnt++;
            if (x > best) best = x;
        }
    }
    cout << cnt << " " << best << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Viết hàm laChinhPhuong(x) kiểm tra số âm (trả False ngay), sau đó lấy căn nguyên chính xác r = isqrt(x) (Python) hoặc llround(sqrt((long double)x)) (C++) rồi kiểm chứng lại bằng phép nhân nguyên r * r == x.
- Dùng hàm đó để duyệt mảng đếm số lượng và cập nhật giá trị lớn nhất best (khởi tạo -1).

2. Các bước thực hiện
- Bước 1: Xây dựng hàm laChinhPhuong(x) an toàn cho số tới 10¹².
- Bước 2: Đọc N và duyệt mảng: nếu laChinhPhuong(x) đúng thì tăng cnt và cập nhật best = max(best, x).
- Bước 3: In cnt và best.

3. Minh họa trên ví dụ
- Mảng [-4, 0, 9, 15, 25, 16]: các số chính phương là 0, 9, 25, 16 (4 số), lớn nhất là 25 → in "4 25".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N), bộ nhớ O(1).
- Lưu ý: Trong Python dùng math.isqrt(x) (căn nguyên chính xác tuyệt đối, không bị sai số dấu phẩy động của math.sqrt!); trong C++ ép (long double) rồi kiểm tra r * r == x.`,
    tests: [
      { orderIndex: 1, inputData: '6\n-4 0 9 15 25 16\n', expectedOutput: '4 25', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '4\n-9 -1 2 3\n', expectedOutput: '0 -1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3\n1000000000000 999999999999 0\n', expectedOutput: '2 1000000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '4\n1 1 4 4\n', expectedOutput: '4 4', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3\n0 0 -16\n', expectedOutput: '2 0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC07',
    themisCode: 'CTC07',
    title: 'Bài 07: Viết hàm lồng hàm — Đếm số siêu nguyên tố',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một số nguyên dương x được gọi là "số siêu nguyên tố" nếu bản thân x là số nguyên tố, và khi ta xóa lần lượt từng chữ số từ bên phải sang trái thì mọi số còn lại đều là số nguyên tố.\n\nVí dụ: 233 là số siêu nguyên tố vì 233, 23 và 2 đều là số nguyên tố; còn 13 không phải vì sau khi bỏ chữ số 3 còn lại 1 (không phải số nguyên tố).\n\nCho N số nguyên dương, hãy viết hai hàm laNguyenTo(x) và laSieuNguyenTo(x) để đếm số lượng số siêu nguyên tố trong mảng.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp CTC07.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng số siêu nguyên tố trong mảng.',
    constraintsText: '1 ≤ N ≤ 10⁴; 1 ≤ aᵢ ≤ 10⁹.',
    sampleInput: '6\n233 13 73 29 37 739397',
    sampleOutput: '5',
    solutionPython: `import sys

def la_nguyen_to(x):
    if x < 2:
        return False
    if x == 2:
        return True
    if x % 2 == 0:
        return False
    i = 3
    while i * i <= x:
        if x % i == 0:
            return False
        i += 2
    return True

def la_sieu_nguyen_to(x):
    if x < 2:
        return False
    while x > 0:
        if not la_nguyen_to(x):
            return False
        x //= 10
    return True

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    cnt = 0
    for x in data[1 : n + 1]:
        if la_sieu_nguyen_to(x):
            cnt += 1
    print(cnt)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool laNguyenTo(long long x) {
    if (x < 2) return false;
    if (x == 2) return true;
    if (x % 2 == 0) return false;
    for (long long i = 3; i * i <= x; i += 2) {
        if (x % i == 0) return false;
    }
    return true;
}

bool laSieuNguyenTo(long long x) {
    if (x < 2) return false;
    while (x > 0) {
        if (!laNguyenTo(x)) return false;
        x /= 10;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (laSieuNguyenTo(x)) cnt++;
    }
    cout << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Minh họa rõ sức mạnh của "Hàm gọi hàm":
  + Hàm laNguyenTo(x) kiểm tra số nguyên tố trong O(√x).
  + Hàm laSieuNguyenTo(x) dùng vòng while x > 0, liên tục gọi laNguyenTo(x) rồi cắt bỏ chữ số cuối x //= 10. Chỉ cần một tiền tố không nguyên tố là dừng và trả False ngay!

2. Các bước thực hiện
- Bước 1: Viết hàm laNguyenTo(x).
- Bước 2: Viết hàm laSieuNguyenTo(x) gọi laNguyenTo(x) trong vòng while x > 0.
- Bước 3: Duyệt N số trong mảng, đếm số lượng thỏa laSieuNguyenTo(x) và in ra.

3. Minh họa trên ví dụ
- 233 (233,23,2 ✓), 13 (13, 1 ✗), 73 (73,7 ✓), 29 (29,2 ✓), 37 (37,3 ✓), 739397 (739397,73939,7393,739,73,7 ✓) → có 5 số.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Mỗi số gọi laNguyenTo tối đa 9 lần (theo số chữ số), tổng chạy rất nhanh O(N√A).
- Lưu ý: Kiểm tra x < 2 ở đầu hàm laSieuNguyenTo để tránh số 0 lọt qua vòng while x > 0.`,
    tests: [
      { orderIndex: 1, inputData: '6\n233 13 73 29 37 739397\n', expectedOutput: '5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n1 2 3 5 7\n', expectedOutput: '4', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4\n11 19 41 61\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3\n73939133 7393913 2333\n', expectedOutput: '3', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3\n20 30 50\n', expectedOutput: '0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC08',
    themisCode: 'CTC08',
    title: 'Bài 08: Kết hợp nhiều hàm — Đếm số nguyên tố đối xứng trong [A, B]',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên dương A và B (A ≤ B). Hãy viết hai hàm daoSo(x) và laNguyenTo(x) để đếm số lượng các số trong đoạn [A, B] thỏa mãn ĐỒNG THỜI hai điều kiện: vừa là số đối xứng, vừa là số nguyên tố.',
    inputFormat: 'Một dòng chứa hai số nguyên dương A và B (hoặc tệp CTC08.INP).',
    outputFormat: 'Một số nguyên duy nhất là số lượng số nguyên tố đối xứng trong đoạn [A, B].',
    constraintsText: '1 ≤ A ≤ B ≤ 2 × 10⁵.',
    sampleInput: '1 200',
    sampleOutput: '10',
    solutionPython: `import sys

def dao_so(x):
    rev = 0
    while x > 0:
        rev = rev * 10 + x % 10
        x //= 10
    return rev

def la_nguyen_to(x):
    if x < 2:
        return False
    if x == 2:
        return True
    if x % 2 == 0:
        return False
    i = 3
    while i * i <= x:
        if x % i == 0:
            return False
        i += 2
    return True

data = list(map(int, sys.stdin.read().split()))
if len(data) >= 2:
    a, b = data[0], data[1]
    cnt = 0
    for x in range(a, b + 1):
        if x == dao_so(x) and la_nguyen_to(x):
            cnt += 1
    print(cnt)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int daoSo(int x) {
    int rev = 0;
    while (x > 0) {
        rev = rev * 10 + x % 10;
        x /= 10;
    }
    return rev;
}

bool laNguyenTo(int x) {
    if (x < 2) return false;
    if (x == 2) return true;
    if (x % 2 == 0) return false;
    for (int i = 3; i * i <= x; i += 2) {
        if (x % i == 0) return false;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    if (!(cin >> a >> b)) return 0;
    int cnt = 0;
    for (int x = a; x <= b; x++) {
        if (x == daoSo(x) && laNguyenTo(x)) cnt++;
    }
    cout << cnt << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tối ưu thứ tự gọi hàm kết hợp ngắn mạch (short-circuit): viết "x == daoSo(x) && laNguyenTo(x)"!
- Trong đoạn [1, 200.000] chỉ có hơn 1.000 số đối xứng, nên việc kiểm tra đối xứng O(log₁₀ x) TRƯỚC sẽ loại ngay 99.5% các số trước khi phải gọi hàm laNguyenTo(x) O(√x) → chạy siêu nhanh!

2. Các bước thực hiện
- Bước 1: Viết hai hàm độc lập daoSo(x) và laNguyenTo(x).
- Bước 2: Duyệt x từ A đến B, kiểm tra x == daoSo(x) trước rồi mới kiểm tra laNguyenTo(x).
- Bước 3: Đếm và in kết quả.

3. Minh họa trên ví dụ
- Trong [1, 200], 10 số nguyên tố đối xứng là: 2, 3, 5, 7, 11, 101, 131, 151, 181, 191.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Nhờ kiểm tra đối xứng trước, số lần gọi laNguyenTo rất ít → chạy trong ~20ms kể cả với Python trên B = 2×10⁵!
- Lưu ý: Nếu đảo ngược viết laNguyenTo(x) trước daoSo(x), Python có thể chạy chậm hơn gấp 10 lần.`,
    tests: [
      { orderIndex: 1, inputData: '1 200\n', expectedOutput: '10', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '10 100\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1000 9999\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1 1000\n', expectedOutput: '20', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1 200000\n', expectedOutput: '113', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC09',
    themisCode: 'CTC09',
    title: 'Bài 09: Hàm ƯCLN kết hợp mảng — Tìm ƯCLN của N số nguyên dương',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho mảng gồm N số nguyên dương a₁, a₂, ..., aₙ. Hãy viết hàm ucln(x, y) và áp dụng tính chất kết hợp để tìm Ước chung lớn nhất của TẤT CẢ N số trong mảng.',
    inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên dương a₁, a₂, ..., aₙ (hoặc tệp CTC09.INP).',
    outputFormat: 'Một số nguyên dương duy nhất là ƯCLN của cả N số.',
    constraintsText: '1 ≤ N ≤ 2 × 10⁵; 1 ≤ aᵢ ≤ 10¹⁸.',
    sampleInput: '4\n24 36 60 48',
    sampleOutput: '12',
    solutionPython: `import sys

def ucln(x, y):
    while y != 0:
        x, y = y, x % y
    return x

data = list(map(int, sys.stdin.read().split()))
if data:
    n = data[0]
    g = data[1]
    for x in data[2 : n + 1]:
        g = ucln(g, x)
        if g == 1:
            break
    print(g)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

long long ucln(long long x, long long y) {
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    long long g;
    cin >> g;
    for (int i = 1; i < n; i++) {
        long long x;
        cin >> x;
        g = ucln(g, x);
        if (g == 1) break;
    }
    cout << g << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sử dụng tính chất kết hợp của phép toán ƯCLN:
  ƯCLN(a₁, a₂, ..., aₙ) = ƯCLN(...ƯCLN(ƯCLN(a₁, a₂), a₃)..., aₙ).
- Mẹo tối ưu cực hay: ngay khi g giảm xuống bằng 1, ta dùng lệnh break dừng luôn vì ƯCLN của 1 với mọi số đều là 1!

2. Các bước thực hiện
- Bước 1: Định nghĩa hàm ucln(x, y) bằng thuật toán Euclid.
- Bước 2: Khởi tạo g = a[0].
- Bước 3: Lần lượt duyệt phần tử x còn lại, gán g = ucln(g, x); nếu g == 1 thì thoát vòng lặp sớm.
- Bước 4: In ra g.

3. Minh họa trên ví dụ
- Mảng [24, 36, 60, 48]:
  g = 24 → ucln(24, 36) = 12 → ucln(12, 60) = 12 → ucln(12, 48) = 12 → kết quả 12.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(N + log(max A)), bộ nhớ O(1).
- Lưu ý: Kiểu dữ liệu phải là long long trong C++ vì aᵢ ≤ 10¹⁸.`,
    tests: [
      { orderIndex: 1, inputData: '4\n24 36 60 48\n', expectedOutput: '12', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5\n14 21 35 10 49\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n999999999999999999\n', expectedOutput: '999999999999999999', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3\n1000000000000000000 500000000000000000 250000000000000000\n', expectedOutput: '250000000000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '4\n18 18 18 18\n', expectedOutput: '18', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'CTC10',
    themisCode: 'CTC10',
    title: 'Bài 10: Hàm đệ quy Lũy thừa nhị phân (a^b mod m)',
    topicId: 'chuyen-de-chuong-trinh-con',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho ba số nguyên không âm a, b và số nguyên dương m. Hãy viết hàm đệ quy chia để trị luyThua(a, b, m) để tính số dư của aᵇ khi chia cho m (quy ước 0⁰ = 1).\n\nLưu ý: Với b lên tới 10¹⁸, nhân a đủ b lần sẽ quá thời gian (TLE). Hãy áp dụng công thức chia đôi số mũ: aᵇ = (a^(b/2))² (nếu b chẵn) và aᵇ = (a^(b/2))² × a (nếu b lẻ).',
    inputFormat: 'Một dòng chứa ba số nguyên a, b, m cách nhau dấu cách (hoặc tệp CTC10.INP).',
    outputFormat: 'Một số nguyên duy nhất là giá trị aᵇ mod m.',
    constraintsText: '0 ≤ a, b ≤ 10¹⁸; 1 ≤ m ≤ 10⁹.',
    sampleInput: '2 10 1000',
    sampleOutput: '24',
    solutionPython: `import sys

def luy_thua(a, b, m):
    if b == 0:
        return 1 % m
    half = luy_thua(a, b // 2, m)
    res = (half * half) % m
    if b % 2 == 1:
        res = (res * (a % m)) % m
    return res

data = list(map(int, sys.stdin.read().split()))
if len(data) >= 3:
    a, b, m = data[0], data[1], data[2]
    print(luy_thua(a % m, b, m))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

long long luyThua(long long a, long long b, long long m) {
    if (b == 0) return 1 % m;
    long long half = luyThua(a, b / 2, m);
    long long res = (half * half) % m;
    if (b % 2 == 1) res = (res * a) % m;
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, m;
    if (!(cin >> a >> b >> m)) return 0;
    cout << luyThua(a % m, b, m) << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Hàm đệ quy chia để trị (Lũy thừa nhị phân):
  + Điểm dừng (base case): khi b == 0 trả về 1 % m (chú ý xử lý cả m == 1 → kết quả là 0!).
  + Bước đệ quy: tính đúng 1 lần half = luyThua(a, b // 2, m).
  + Ghép kết quả: res = (half * half) % m; nếu b lẻ thì nhân thêm (a % m) rồi lấy dư % m.

2. Các bước thực hiện
- Bước 1: Đọc a, b, m và rút gọn cơ số a %= m ngay trước khi gọi hàm (tránh tràn số khi nhân res * a).
- Bước 2: Gọi hàm đệ quy luyThua(a % m, b, m).
- Bước 3: In kết quả.

3. Minh họa trên ví dụ
- a = 2, b = 10, m = 1000:
  2¹⁰ = (2⁵)²; 2⁵ = (2²)² × 2 = 32; 32² = 1024 ≡ 24 (mod 1000). Chỉ tốn đúng 4 bước gọi đệ quy!

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(log₂ b) (chỉ ~60 bước cho b = 10¹⁸!), bộ nhớ ngăn xếp đệ quy O(log₂ b).
- Lưu ý: Phải lưu biến half thay vì gọi luyThua(a, b/2, m) hai lần, và nhớ trả về 1 % m (chứ không phải 1) để đúng khi m = 1.`,
    tests: [
      { orderIndex: 1, inputData: '2 10 1000\n', expectedOutput: '24', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '5 0 1\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '3 1000000000000000000 1000000007\n', expectedOutput: '246336683', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '0 0 7\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '999999999999999999 999999999999999999 998244353\n', expectedOutput: '156363124', isSample: false, weight: 1 },
    ],
  },
];
