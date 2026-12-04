import { buildTopicProblems, type CurriculumProblem } from './types.ts';

export const PROBLEMS_01_04: CurriculumProblem[] = [
  // =========================================================================
  // 1. CÂU LỆNH IF..THEN (IF01 -> IF10)
  // =========================================================================
  ...buildTopicProblems('lt-if-then', [
    {
      code: 'IF01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Kiểm tra số chẵn lẻ và dấu',
      statement:
        'Cho một số nguyên N. Hãy in ra trạng thái của N: nếu N = 0 in "ZERO"; nếu N dương và chẵn in "DUONG CHAN"; nếu N dương và lẻ in "DUONG LE"; nếu N âm và chẵn in "AM CHAN"; nếu N âm và lẻ in "AM LE".',
      inputFormat: 'Một dòng chứa số nguyên N.',
      outputFormat: 'Một dòng duy nhất ghi kết quả theo đúng định dạng.',
      constraints: '|N| ≤ 10^18.',
      tests: [
        ['14', 'DUONG CHAN'],
        ['0', 'ZERO'],
        ['-7', 'AM LE'],
        ['-1000000000000', 'AM CHAN'],
        ['99999999999999999', 'DUONG LE'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    if (n == 0) cout << "ZERO";
    else {
        cout << (n > 0 ? "DUONG " : "AM ");
        cout << (n % 2 == 0 ? "CHAN" : "LE");
    }
    return 0;
}`,
      py: `n = int(input())
if n == 0:
    print("ZERO")
else:
    print(("DUONG " if n > 0 else "AM ") + ("CHAN" if n % 2 == 0 else "LE"))`,
      idea: 'Kiểm tra riêng trường hợp N = 0 trước, sau đó tách độc lập dấu (n > 0 hay n < 0) và tính chẵn lẻ (n % 2 == 0).',
      steps: 'Bước 1: Đọc số nguyên 64-bit n.\nBước 2: Nếu n == 0 thì in ZERO và dừng.\nBước 3: Ngược lại, in DUONG nếu n > 0 (AM nếu n < 0), tiếp theo in CHAN nếu n % 2 == 0 (LE nếu khác 0).',
      trace: 'Với N = -7: n ≠ 0, n < 0 → "AM ", (-7) % 2 ≠ 0 → "LE". Kết quả: "AM LE".',
      complexity: 'Thời gian O(1), bộ nhớ O(1). Lưu ý dùng long long vì |N| ≤ 10^18 và kiểm tra n % 2 == 0 (không kiểm tra n % 2 == 1 vì trong C++ (-7) % 2 == -1).',
    },
    {
      code: 'IF02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Tìm số lớn nhất và nhỏ nhất trong 4 số',
      statement: 'Cho 4 số nguyên a, b, c, d. Hãy tìm và in ra giá trị nhỏ nhất và giá trị lớn nhất trong 4 số đó.',
      inputFormat: 'Một dòng chứa 4 số nguyên a, b, c, d cách nhau bởi dấu cách.',
      outputFormat: 'Hai số nguyên là giá trị nhỏ nhất và lớn nhất, cách nhau 1 dấu cách.',
      constraints: '|a|, |b|, |c|, |d| ≤ 10^18.',
      tests: [
        ['5 -2 9 3', '-2 9'],
        ['7 7 7 7', '7 7'],
        ['-10 -20 -5 -30', '-30 -5'],
        ['1000000000000 -1000000000000 0 42', '-1000000000000 1000000000000'],
        ['0 1 2 3', '0 3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b, c, d;
    cin >> a >> b >> c >> d;
    cout << min({a, b, c, d}) << ' ' << max({a, b, c, d});
    return 0;
}`,
      py: `a, b, c, d = map(int, input().split())
print(min(a, b, c, d), max(a, b, c, d))`,
      idea: 'Khởi tạo mn = mx = a rồi lần lượt so sánh cập nhật với b, c, d (hoặc dùng hàm chuẩn min/max trên danh sách).',
      steps: 'Bước 1: Đọc 4 số nguyên a, b, c, d.\nBước 2: Tính mn = min(a, b, c, d) và mx = max(a, b, c, d).\nBước 3: In mn và mx cách nhau một dấu cách.',
      trace: 'Với 5 -2 9 3: nhỏ nhất là -2, lớn nhất là 9 → in "-2 9".',
      complexity: 'Thời gian O(1), bộ nhớ O(1). Dùng long long để không tràn số khi giá trị tới 10^18.',
    },
    {
      code: 'IF03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Kiểm tra và phân loại tam giác',
      statement:
        'Cho 3 số nguyên dương a, b, c là độ dài 3 đoạn thẳng. Nếu không tạo thành tam giác in "NO". Nếu tạo thành tam giác, in loại chính xác nhất theo thứ tự ưu tiên: "DEU" (đều), "VUONG CAN" (không có số nguyên nào vừa vuông vừa cân nhưng ưu tiên kiểm tra), "VUONG" (vuông), "CAN" (cân), "THUONG" (thường).',
      inputFormat: 'Một dòng gồm 3 số nguyên dương a, b, c.',
      outputFormat: 'Một dòng in kết quả phân loại.',
      constraints: '1 ≤ a, b, c ≤ 10^9.',
      tests: [
        ['3 4 5', 'VUONG'],
        ['5 5 5', 'DEU'],
        ['5 5 8', 'CAN'],
        ['1 2 3', 'NO'],
        ['6 7 8', 'THUONG'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    if (a > b) swap(a, b);
    if (b > c) swap(b, c);
    if (a > b) swap(a, b);
    if (a + b <= c) { cout << "NO"; return 0; }
    if (a == c) cout << "DEU";
    else if (a * a + b * b == c * c) cout << "VUONG";
    else if (a == b || b == c) cout << "CAN";
    else cout << "THUONG";
    return 0;
}`,
      py: `a, b, c = sorted(map(int, input().split()))
if a + b <= c:
    print("NO")
elif a == c:
    print("DEU")
elif a * a + b * b == c * c:
    print("VUONG")
elif a == b or b == c:
    print("CAN")
else:
    print("THUONG")`,
      idea: 'Sắp xếp 3 cạnh tăng dần a ≤ b ≤ c giúp giảm toàn bộ điều kiện xuống rất gọn: điều kiện tam giác chỉ là a + b > c, tam giác đều là a == c, tam giác vuông là a² + b² == c².',
      steps: 'Bước 1: Đọc a, b, c và sắp xếp tăng dần a ≤ b ≤ c.\nBước 2: Nếu a + b ≤ c in NO.\nBước 3: Xét lần lượt a == c (DEU), a² + b² == c² (VUONG), a == b hoặc b == c (CAN), còn lại THUONG.',
      trace: 'Với 3 4 5: đã tăng dần, 3 + 4 > 5, 3 ≠ 5, 9 + 16 == 25 → VUONG.',
      complexity: 'O(1). Bắt buộc dùng long long (hoặc __int128 nếu c > 10^9) vì a² + b² có thể lên tới 2×10^18.',
    },
    {
      code: 'IF04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Số ngày của một tháng bất kỳ',
      statement: 'Cho tháng M và năm Y. Hãy cho biết tháng M của năm Y có bao nhiêu ngày. Nếu tháng không hợp lệ (ngoài đoạn [1, 12]), in -1.',
      inputFormat: 'Một dòng gồm hai số nguyên M và Y.',
      outputFormat: 'Một số nguyên là số ngày của tháng (hoặc -1 nếu không hợp lệ).',
      constraints: '-100 ≤ M ≤ 100, 1 ≤ Y ≤ 10^9.',
      tests: [
        ['2 2024', '29'],
        ['2 1900', '28'],
        ['2 2000', '29'],
        ['4 2025', '30'],
        ['13 2025', '-1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long m, y; cin >> m >> y;
    if (m < 1 || m > 12) cout << -1;
    else if (m == 2) cout << ((y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)) ? 29 : 28);
    else if (m == 4 || m == 6 || m == 9 || m == 11) cout << 30;
    else cout << 31;
    return 0;
}`,
      py: `m, y = map(int, input().split())
if m < 1 or m > 12:
    print(-1)
elif m == 2:
    print(29 if (y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)) else 28)
elif m in (4, 6, 9, 11):
    print(30)
else:
    print(31)`,
      idea: 'Kiểm tra tính hợp lệ của M trước, sau đó phân 3 nhóm: tháng 2 (xét năm nhuận), nhóm 30 ngày (4, 6, 9, 11) và nhóm 31 ngày (còn lại).',
      steps: 'Bước 1: Đọc m, y.\nBước 2: Nếu m < 1 hoặc m > 12 in -1.\nBước 3: Nếu m == 2 kiểm tra năm nhuận (chia hết 400 hoặc chia hết 4 mà không chia hết 100).\nBước 4: Tháng 4, 6, 9, 11 in 30; còn lại in 31.',
      trace: 'Với M = 2, Y = 1900: 1900 chia hết 100 nhưng không chia hết 400 → không nhuận → 28 ngày.',
      complexity: 'Thời gian O(1), bộ nhớ O(1). Đừng quên trường hợp năm chia hết cho 100 như 1900.',
    },
    {
      code: 'IF05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Tính tiền điện theo biểu giá bậc thang',
      statement:
        'Biểu giá điện sinh hoạt được tính lũy tiến theo số kWh tiêu thụ K: 50 kWh đầu tiên giá 1500đ/kWh; từ kWh thứ 51 đến 100 giá 2000đ/kWh; từ kWh thứ 101 đến 200 giá 2500đ/kWh; từ kWh thứ 201 trở đi giá 3000đ/kWh. Tính tổng số tiền phải trả.',
      inputFormat: 'Một số nguyên không âm K.',
      outputFormat: 'Một số nguyên duy nhất là tổng số tiền phải trả.',
      constraints: '0 ≤ K ≤ 10^9.',
      tests: [
        ['120', '225000'],
        ['0', '0'],
        ['50', '75000'],
        ['100', '175000'],
        ['250', '575000'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long k, ans = 0; cin >> k;
    if (k <= 50) ans = k * 1500;
    else if (k <= 100) ans = 50LL * 1500 + (k - 50) * 2000;
    else if (k <= 200) ans = 50LL * 1500 + 50LL * 2000 + (k - 100) * 2500;
    else ans = 50LL * 1500 + 50LL * 2000 + 100LL * 2500 + (k - 200) * 3000;
    cout << ans;
    return 0;
}`,
      py: `k = int(input())
if k <= 50:
    ans = k * 1500
elif k <= 100:
    ans = 50 * 1500 + (k - 50) * 2000
elif k <= 200:
    ans = 50 * 1500 + 50 * 2000 + (k - 100) * 2500
else:
    ans = 50 * 1500 + 50 * 2000 + 100 * 2500 + (k - 200) * 3000
print(ans)`,
      idea: 'Phân chia K vào đúng 4 ngưỡng lũy tiến ≤ 50, ≤ 100, ≤ 200 và > 200, cộng dồn đầy đủ tiền các bậc trước đó rồi nhân phần dư với đơn giá bậc hiện tại.',
      steps: 'Bước 1: Đọc K.\nBước 2: Kiểm tra lần lượt các ngưỡng 50, 100, 200 bằng chuỗi if..else if..else.\nBước 3: In tổng tiền ans.',
      trace: 'Với K = 120: 50×1500 + 50×2000 + 20×2500 = 75000 + 100000 + 50000 = 225000.',
      complexity: 'O(1). Dùng long long vì khi K = 10^9, tổng tiền lên tới ~3×10^12 vượt giới hạn int 32-bit.',
    },
    {
      code: 'IF06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Tìm ngày kế tiếp trên lịch Dương',
      statement: 'Cho ngày D, tháng M, năm Y hợp lệ trên lịch Dương. Hãy tìm và in ra ngày kế tiếp theo định dạng D M Y.',
      inputFormat: 'Một dòng chứa 3 số nguyên D, M, Y.',
      outputFormat: 'Ba số nguyên D M Y của ngày hôm sau.',
      constraints: '1 ≤ Y ≤ 10^6, ngày D/M/Y luôn hợp lệ.',
      tests: [
        ['28 2 2024', '29 2 2024'],
        ['28 2 2025', '1 3 2025'],
        ['31 12 2025', '1 1 2026'],
        ['30 4 2025', '1 5 2025'],
        ['15 8 2026', '16 8 2026'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int d, m, y; cin >> d >> m >> y;
    int maxD = 31;
    if (m == 4 || m == 6 || m == 9 || m == 11) maxD = 30;
    else if (m == 2) maxD = (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)) ? 29 : 28;
    d++;
    if (d > maxD) {
        d = 1; m++;
        if (m > 12) { m = 1; y++; }
    }
    cout << d << ' ' << m << ' ' << y;
    return 0;
}`,
      py: `d, m, y = map(int, input().split())
if m in (4, 6, 9, 11): max_d = 30
elif m == 2: max_d = 29 if (y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)) else 28
else: max_d = 31
d += 1
if d > max_d:
    d = 1; m += 1
    if m > 12:
        m = 1; y += 1
print(d, m, y)`,
      idea: 'Xác định số ngày tối đa maxD của tháng M năm Y. Tăng D lên 1; nếu vượt maxD thì đặt D = 1 và tăng M; nếu M > 12 thì đặt M = 1 và tăng Y.',
      steps: 'Bước 1: Tính maxD của tháng M năm Y.\nBước 2: Tăng d thêm 1.\nBước 3: Nếu d > maxD thì gán d = 1, m++. Nếu m > 12 thì gán m = 1, y++.\nBước 4: In d m y.',
      trace: 'Với 31 12 2025: maxD = 31 → d = 32 > 31 → d = 1, m = 13 > 12 → m = 1, y = 2026.',
      complexity: 'Thời gian O(1), bộ nhớ O(1). Cách cộng dồn tràn ngày/tháng gọn hơn rất nhiều so với liệt kê từng trường hợp.',
    },
    {
      code: 'IF07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Biện luận số nghiệm nguyên của phương trình bậc nhất',
      statement:
        'Cho hai số nguyên a, b. Xét phương trình ax + b = 0 với ẩn x là SỐ NGUYÊN. In "VSN" nếu phương trình có vô số nghiệm nguyên, "VN" nếu không có nghiệm nguyên nào, ngược lại in ra nghiệm nguyên duy nhất đó.',
      inputFormat: 'Một dòng chứa hai số nguyên a, b.',
      outputFormat: 'In "VSN", "VN" hoặc một số nguyên duy nhất là nghiệm x.',
      constraints: '|a|, |b| ≤ 10^18.',
      tests: [
        ['2 -6', '3'],
        ['0 0', 'VSN'],
        ['0 5', 'VN'],
        ['4 6', 'VN'],
        ['-3 12', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b; cin >> a >> b;
    if (a == 0) cout << (b == 0 ? "VSN" : "VN");
    else if ((-b) % a == 0) cout << (-b) / a;
    else cout << "VN";
    return 0;
}`,
      py: `a, b = map(int, input().split())
if a == 0:
    print("VSN" if b == 0 else "VN")
elif (-b) % a == 0:
    print((-b) // a)
else:
    print("VN")`,
      idea: 'Phương trình ax = -b: nếu a = 0 thì phụ thuộc b = 0 (VSN) hay b ≠ 0 (VN). Nếu a ≠ 0 thì có nghiệm nguyên khi và chỉ khi (-b) chia hết cho a.',
      steps: 'Bước 1: Nếu a == 0: in VSN nếu b == 0, ngược lại VN.\nBước 2: Nếu a ≠ 0 và (-b) % a == 0: in (-b) / a.\nBước 3: Ngược lại in VN.',
      trace: 'Với a = 4, b = 6: a ≠ 0 nhưng -6 không chia hết cho 4 → không có nghiệm nguyên → in VN.',
      complexity: 'O(1). Chú ý yêu cầu nghiệm NGUYÊN nên phải kiểm tra chia hết trước khi chia.',
    },
    {
      code: 'IF08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Độ dài phần giao của hai đoạn thẳng',
      statement:
        'Trên trục số Ox cho hai đoạn thẳng [a, b] và [c, d] (không đảm bảo a ≤ b hay c ≤ d). Hãy tính độ dài phần giao chung của hai đoạn thẳng đó. Nếu hai đoạn không giao nhau hoặc chỉ chạm tại 1 điểm, in 0.',
      inputFormat: 'Một dòng chứa 4 số nguyên a, b, c, d.',
      outputFormat: 'Một số nguyên là độ dài phần giao.',
      constraints: '|a|, |b|, |c|, |d| ≤ 10^15.',
      tests: [
        ['1 5 3 8', '2'],
        ['10 2 6 4', '2'],
        ['1 3 5 9', '0'],
        ['1 4 4 7', '0'],
        ['-10 10 -5 15', '15'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b, c, d;
    cin >> a >> b >> c >> d;
    if (a > b) swap(a, b);
    if (c > d) swap(c, d);
    long long L = max(a, c), R = min(b, d);
    cout << max(0LL, R - L);
    return 0;
}`,
      py: `a, b, c, d = map(int, input().split())
if a > b: a, b = b, a
if c > d: c, d = d, c
print(max(0, min(b, d) - max(a, c)))`,
      idea: 'Chuẩn hóa a ≤ b và c ≤ d. Khi đó phần giao là đoạn [max(a, c), min(b, d)] với độ dài bằng max(0, min(b, d) - max(a, c)).',
      steps: 'Bước 1: Đổi chỗ nếu a > b hoặc c > d.\nBước 2: Tính L = max(a, c) và R = min(b, d).\nBước 3: In max(0, R - L).',
      trace: 'Với [10, 2] và [6, 4]: chuẩn hóa thành [2, 10] và [4, 6] → L = 4, R = 6 → R - L = 2.',
      complexity: 'O(1). Không cần chia nhiều trường hợp giao nhau/lồng nhau/rời nhau, công thức max(0, R - L) bao trọn mọi tình huống.',
    },
    {
      code: 'IF09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Chiến thuật mua nước tiết kiệm nhất',
      statement:
        'An cần mua đúng N lít nước. Cửa hàng bán chai 1 lít giá A đồng và chai 2 lít giá B đồng. Hãy tính số tiền ít nhất An cần trả để mua ĐÚNG N lít nước.',
      inputFormat: 'Một dòng chứa 3 số nguyên dương N, A, B.',
      outputFormat: 'Số tiền tối thiểu phải trả.',
      constraints: '1 ≤ N, A, B ≤ 10^9.',
      tests: [
        ['10 1 3', '10'],
        ['7 3 5', '18'],
        ['1 5 2', '5'],
        ['1000000000 1000000000 1500000000', '750000000000000000'],
        ['5 4 8', '20'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n, a, b;
    cin >> n >> a >> b;
    if (2 * a <= b) cout << n * a;
    else cout << (n / 2) * b + (n % 2) * a;
    return 0;
}`,
      py: `n, a, b = map(int, input().split())
if 2 * a <= b:
    print(n * a)
else:
    print((n // 2) * b + (n % 2) * a)`,
      idea: 'So sánh giá của 2 chai 1 lít (2*A) với 1 chai 2 lít (B). Nếu 2*A ≤ B thì mua toàn chai 1 lít; ngược lại mua tối đa (N // 2) chai 2 lít và nếu N lẻ thì mua thêm 1 chai 1 lít.',
      steps: 'Bước 1: Đọc N, A, B bằng kiểu 64-bit.\nBước 2: Nếu 2*A ≤ B in N * A.\nBước 3: Ngược lại in (N / 2) * B + (N % 2) * A.',
      trace: 'Với N = 7, A = 3, B = 5: 2*3 = 6 > 5 → mua 3 chai 2 lít (15đ) + 1 chai 1 lít (3đ) = 18đ.',
      complexity: 'O(1). Luôn dùng long long vì tích N * A có thể lên tới 10^18.',
    },
    {
      code: 'IF10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Diện tích phần giao hai hình chữ nhật',
      statement:
        'Trên mặt phẳng tọa độ Oxy cho 2 hình chữ nhật có các cạnh song song với trục tọa độ. Hình thứ nhất có hai đỉnh đối diện (x1, y1) và (x2, y2); hình thứ hai có hai đỉnh đối diện (x3, y3) và (x4, y4). Tính diện tích phần giao nhau của hai hình chữ nhật đó.',
      inputFormat: 'Dòng 1: x1 y1 x2 y2.\nDòng 2: x3 y3 x4 y4.',
      outputFormat: 'Một số nguyên là diện tích phần giao.',
      constraints: 'Mọi tọa độ có trị tuyệt đối ≤ 10^9.',
      tests: [
        ['0 0 4 4\n2 2 6 6', '4'],
        ['0 0 2 2\n3 3 5 5', '0'],
        ['4 4 0 0\n1 1 3 3', '4'],
        ['-5 -5 5 5\n-2 -10 2 10', '40'],
        ['0 0 1000000000 1000000000\n0 0 1000000000 1000000000', '1000000000000000000'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long x1, y1, x2, y2, x3, y3, x4, y4;
    cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3 >> x4 >> y4;
    long long dx = max(0LL, min(max(x1, x2), max(x3, x4)) - max(min(x1, x2), min(x3, x4)));
    long long dy = max(0LL, min(max(y1, y2), max(y3, y4)) - max(min(y1, y2), min(y3, y4)));
    cout << dx * dy;
    return 0;
}`,
      py: `x1, y1, x2, y2 = map(int, input().split())
x3, y3, x4, y4 = map(int, input().split())
dx = max(0, min(max(x1, x2), max(x3, x4)) - max(min(x1, x2), min(x3, x4)))
dy = max(0, min(max(y1, y2), max(y3, y4)) - max(min(y1, y2), min(y3, y4)))
print(dx * dy)`,
      idea: 'Tách độc lập 2 trục Ox và Oy: tính độ dài phần giao dx trên trục hoành và dy trên trục tung. Diện tích giao chính là dx * dy.',
      steps: 'Bước 1: Tìm đoạn chiếu [min(x1,x2), max(x1,x2)] và [min(x3,x4), max(x3,x4)] để tính dx.\nBước 2: Làm tương tự trên trục Oy để tính dy.\nBước 3: In dx * dy.',
      trace: 'Với [0,4]×[0,4] và [2,6]×[2,6]: dx = 4 - 2 = 2, dy = 4 - 2 = 2 → diện tích = 4.',
      complexity: 'O(1). Dùng long long vì dx * dy có thể đạt 10^18.',
    },
  ]),

  // =========================================================================
  // 2. VÒNG LẶP FOR, WHILE (LP01 -> LP10)
  // =========================================================================
  ...buildTopicProblems('lt-for-while', [
    {
      code: 'LP01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Tổng chữ số và số chữ số của N',
      statement: 'Cho số nguyên không âm N. Hãy tính số lượng chữ số và tổng các chữ số của N.',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Hai số nguyên: số lượng chữ số và tổng các chữ số, cách nhau bởi dấu cách.',
      constraints: '0 ≤ N ≤ 10^18.',
      tests: [
        ['12345', '5 15'],
        ['0', '1 0'],
        ['900000000000000009', '18 18'],
        ['7', '1 7'],
        ['999999999999999999', '18 162'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    if (n == 0) { cout << "1 0"; return 0; }
    int cnt = 0, sum = 0;
    while (n > 0) { sum += n % 10; cnt++; n /= 10; }
    cout << cnt << ' ' << sum;
    return 0;
}`,
      py: `n = int(input())
if n == 0:
    print(1, 0)
else:
    cnt = s = 0
    while n > 0:
        s += n % 10
        cnt += 1
        n //= 10
    print(cnt, s)`,
      idea: 'Tách riêng trường hợp biên N = 0 (có 1 chữ số, tổng 0). Với N > 0, lặp while (n > 0) để lấy từng chữ số tận cùng n % 10 rồi chia nguyên cho 10.',
      steps: 'Bước 1: Đọc N.\nBước 2: Nếu N == 0 in "1 0" và kết thúc.\nBước 3: Lặp while (n > 0): cộng n % 10 vào sum, tăng cnt, gán n /= 10.\nBước 4: In cnt và sum.',
      trace: 'Với N = 12345: tách lần lượt 5, 4, 3, 2, 1 → cnt = 5, sum = 15.',
      complexity: 'Thời gian O(log10 N) ≤ 18 bước, bộ nhớ O(1). Đừng quên xử lý N = 0!',
    },
    {
      code: 'LP02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Kiểm tra số đối xứng (Palindrome)',
      statement: 'Cho số nguyên dương N. Kiểm tra xem N có phải là số đối xứng (đọc xuôi hay ngược đều giống nhau) hay không. In "YES" hoặc "NO".',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: '"YES" nếu N đối xứng, ngược lại "NO".',
      constraints: '1 ≤ N ≤ 10^17.',
      tests: [
        ['12321', 'YES'],
        ['12345', 'NO'],
        ['7', 'YES'],
        ['1001', 'YES'],
        ['10', 'NO'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    long long orig = n, rev = 0;
    while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }
    cout << (rev == orig ? "YES" : "NO");
    return 0;
}`,
      py: `n = int(input())
orig, rev = n, 0
while n > 0:
    rev = rev * 10 + n % 10
    n //= 10
print("YES" if rev == orig else "NO")`,
      idea: 'Lưu bản sao orig = n, xây dựng số đảo ngược rev bằng vòng while (rev = rev * 10 + n % 10), sau đó so sánh rev == orig.',
      steps: 'Bước 1: Gán orig = n, rev = 0.\nBước 2: Lặp while (n > 0): cập nhật rev = rev * 10 + n % 10; n /= 10.\nBước 3: So sánh rev == orig để in YES hoặc NO.',
      trace: 'Với N = 12321: rev lần lượt là 1, 12, 123, 1232, 12321 == orig → YES.',
      complexity: 'O(log10 N). Lưu ý lưu orig trước khi biến n bị chia về 0.',
    },
    {
      code: 'LP03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Ước chung lớn nhất và Bội chung nhỏ nhất',
      statement: 'Cho hai số nguyên dương A và B. Hãy tìm Ước chung lớn nhất (ƯCLN) và Bội chung nhỏ nhất (BCNN) của A và B.',
      inputFormat: 'Một dòng gồm hai số nguyên dương A, B.',
      outputFormat: 'Hai số nguyên là ƯCLN và BCNN của A, B.',
      constraints: '1 ≤ A, B ≤ 10^9.',
      tests: [
        ['12 18', '6 36'],
        ['7 13', '1 91'],
        ['1000000000 1000000000', '1000000000 1000000000'],
        ['24 36', '12 72'],
        ['999999937 999999929', '1 999999866000004473'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b; cin >> a >> b;
    long long x = a, y = b;
    while (y != 0) { long long r = x % y; x = y; y = r; }
    cout << x << ' ' << (a / x) * b;
    return 0;
}`,
      py: `a, b = map(int, input().split())
x, y = a, b
while y != 0:
    x, y = y, x % y
print(x, (a // x) * b)`,
      idea: 'Dùng thuật toán Euclid bằng vòng lặp while để tìm g = gcd(a, b) trong O(log min(a, b)). BCNN được tính bằng (a / g) * b (chia trước rồi mới nhân để tránh tràn số).',
      steps: 'Bước 1: Gán x = a, y = b.\nBước 2: Chừng nào y ≠ 0: thay (x, y) bằng (y, x % y).\nBước 3: In x và (a / x) * b.',
      trace: 'Với 12 18: (12,18) → (18,12) → (12,6) → (6,0) → ƯCLN = 6, BCNN = (12/6)*18 = 36.',
      complexity: 'O(log min(A, B)). Luôn viết (a / g) * b thay vì (a * b) / g để tránh tràn 64-bit.',
    },
    {
      code: 'LP04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Tổng các ước số của N',
      statement: 'Cho số nguyên dương N. Hãy tính tổng tất cả các ước nguyên dương của N (bao gồm cả 1 và N).',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Một số nguyên duy nhất là tổng các ước của N.',
      constraints: '1 ≤ N ≤ 10^12.',
      tests: [
        ['12', '28'],
        ['1', '1'],
        ['36', '91'],
        ['999999937', '999999938'],
        ['1000000000000', '2499999989904'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n, s = 0; cin >> n;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            s += i;
            if (i * i != n) s += n / i;
        }
    }
    cout << s;
    return 0;
}`,
      py: `import math
n = int(input())
s = 0
for i in range(1, math.isqrt(n) + 1):
    if n % i == 0:
        s += i
        if i * i != n:
            s += n // i
print(s)`,
      idea: 'Các ước của N luôn ghép thành cặp (i, N/i) với i ≤ √N. Chỉ cần duyệt i từ 1 đến √N để tính tổng trong O(√N).',
      steps: 'Bước 1: Đọc N, khởi tạo s = 0.\nBước 2: Duyệt i từ 1 sao cho i*i ≤ N: nếu N % i == 0 thì cộng i; nếu i*i ≠ N cộng thêm N / i.\nBước 3: In s.',
      trace: 'Với N = 36: các cặp (1,36), (2,18), (3,12), (4,9) và số chính phương (6) → tổng = 91.',
      complexity: 'O(√N) ≤ 10^6 bước. Nhớ kiểm tra i * i != n để không cộng hai lần căn bậc hai của số chính phương.',
    },
    {
      code: 'LP05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Kiểm tra số hoàn hảo',
      statement: 'Một số nguyên dương N được gọi là số hoàn hảo nếu tổng các ước thực sự (nhỏ hơn N) của nó đúng bằng N (ví dụ 6 = 1 + 2 + 3). Kiểm tra N có phải số hoàn hảo không.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: '"YES" nếu N là số hoàn hảo, ngược lại "NO".',
      constraints: '1 ≤ N ≤ 10^12.',
      tests: [
        ['6', 'YES'],
        ['28', 'YES'],
        ['1', 'NO'],
        ['496', 'YES'],
        ['100', 'NO'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    if (n <= 1) { cout << "NO"; return 0; }
    long long s = 1;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            s += i;
            if (i * i != n) s += n / i;
        }
    }
    cout << (s == n ? "YES" : "NO");
    return 0;
}`,
      py: `import math
n = int(input())
if n <= 1:
    print("NO")
else:
    s = 1
    for i in range(2, math.isqrt(n) + 1):
        if n % i == 0:
            s += i
            if i * i != n: s += n // i
    print("YES" if s == n else "NO")`,
      idea: 'Với N ≤ 1 không có ước thực sự nào nên in NO. Với N > 1, khởi tạo s = 1 (ước 1 luôn có) rồi duyệt i từ 2 đến √N để cộng cặp ước (i, N/i).',
      steps: 'Bước 1: Nếu n ≤ 1 in NO.\nBước 2: Gán s = 1; duyệt i từ 2 đến √N, mỗi khi n % i == 0 cộng i (và n/i nếu i*i ≠ n).\nBước 3: Nếu s == n in YES, ngược lại NO.',
      trace: 'Với N = 28: s = 1 + (2 + 14) + (4 + 7) = 28 == N → YES.',
      complexity: 'O(√N). Lưu ý tách riêng N = 1 (nếu khởi tạo s = 1 mà không kiểm tra n == 1 sẽ in nhầm YES).',
    },
    {
      code: 'LP06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Đếm số bước dãy Collatz (3n + 1)',
      statement:
        'Xuất phát từ số nguyên dương N, ở mỗi bước: nếu N chẵn thì thay N bằng N / 2; nếu N lẻ thì thay N bằng 3N + 1. Lặp lại cho đến khi N = 1. Đếm số bước biến đổi cần thực hiện.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Một số nguyên là số bước để N về 1.',
      constraints: '1 ≤ N ≤ 10^6.',
      tests: [
        ['6', '8'],
        ['1', '0'],
        ['27', '111'],
        ['16', '4'],
        ['97', '118'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    int steps = 0;
    while (n != 1) {
        if (n % 2 == 0) n /= 2;
        else n = 3 * n + 1;
        steps++;
    }
    cout << steps;
    return 0;
}`,
      py: `n = int(input())
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps)`,
      idea: 'Dùng vòng lặp while (n != 1) mô phỏng đúng quy tắc và tăng biến đếm mỗi lần biến đổi.',
      steps: 'Bước 1: Đọc N bằng kiểu long long, đặt steps = 0.\nBước 2: Lặp while (n != 1): nếu chẵn chia 2, nếu lẻ tính 3*n + 1, tăng steps.\nBước 3: In steps.',
      trace: 'Với N = 6: 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 (8 bước).',
      complexity: 'Phụ thuộc dãy Collatz (với N ≤ 10^6 tối đa 524 bước). Bắt buộc dùng long long vì giá trị trung gian của 3n + 1 có thể vượt 2×10^9!',
    },
    {
      code: 'LP07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Tìm số Fibonacci lớn nhất không vượt quá N',
      statement: 'Dãy Fibonacci định nghĩa F(1) = 1, F(2) = 1, F(k) = F(k-1) + F(k-2). Cho số nguyên dương N, tìm số Fibonacci lớn nhất không vượt quá N.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Số Fibonacci lớn nhất ≤ N.',
      constraints: '1 ≤ N ≤ 10^18.',
      tests: [
        ['10', '8'],
        ['1', '1'],
        ['21', '21'],
        ['100', '89'],
        ['1000000000000000000', '867000739850794865'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    long long a = 1, b = 1;
    while (b <= n - a) {
        long long c = a + b;
        a = b; b = c;
    }
    cout << b;
    return 0;
}`,
      py: `n = int(input())
a, b = 1, 1
while a + b <= n:
    a, b = b, a + b
print(b)`,
      idea: 'Duy trì hai số Fibonacci liên tiếp a, b. Chừng nào số tiếp theo a + b ≤ N thì trượt (a, b) = (b, a + b). Khi dừng, b chính là số Fibonacci lớn nhất ≤ N.',
      steps: 'Bước 1: Gán a = 1, b = 1.\nBước 2: Lặp while (b <= n - a) (tránh tràn số khi cộng a + b): gán c = a + b; a = b; b = c.\nBước 3: In b.',
      trace: 'Với N = 10: (1,1) → (1,2) → (2,3) → (3,5) → (5,8); 5 + 8 = 13 > 10 nên dừng → in 8.',
      complexity: 'O(log N) ≤ 90 bước vì Fibonacci tăng theo hàm mũ. Mẹo viết b <= n - a tránh hoàn toàn tràn số 64-bit!',
    },
    {
      code: 'LP08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Đếm số chữ số 0 tận cùng của N!',
      statement: 'Cho số nguyên không âm N. Hãy đếm số lượng chữ số 0 đứng liên tiếp ở tận cùng bên phải của N! (giai thừa của N).',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Số lượng chữ số 0 tận cùng của N!.',
      constraints: '0 ≤ N ≤ 10^18.',
      tests: [
        ['10', '2'],
        ['0', '0'],
        ['25', '6'],
        ['100', '24'],
        ['1000000000000000000', '249999999999999994'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n, ans = 0; cin >> n;
    while (n > 0) { n /= 5; ans += n; }
    cout << ans;
    return 0;
}`,
      py: `n = int(input())
ans = 0
while n > 0:
    n //= 5
    ans += n
print(ans)`,
      idea: 'Mỗi cặp thừa số 2×5 tạo ra một chữ số 0 tận cùng. Trong N!, số mũ của 2 luôn nhiều hơn số mũ của 5, nên đáp án chính là số mũ của 5 trong N! theo công thức Legendre: ⌊N/5⌋ + ⌊N/25⌋ + ⌊N/125⌋ + ...',
      steps: 'Bước 1: Khởi tạo ans = 0.\nBước 2: Lặp while (n > 0): gán n /= 5 rồi cộng n vào ans.\nBước 3: In ans.',
      trace: 'Với N = 25: 25/5 = 5, 5/5 = 1, 1/5 = 0 → ans = 5 + 1 = 6.',
      complexity: 'Thời gian O(log5 N) ≤ 26 bước, không cần tính N! và không bao giờ bị tràn số.',
    },
    {
      code: 'LP09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Số cách biểu diễn N thành tổng các số nguyên dương liên tiếp',
      statement:
        'Cho số nguyên dương N. Đếm số cách biểu diễn N thành tổng của một hoặc nhiều số nguyên dương liên tiếp (bao gồm cả cách chỉ gồm 1 số là chính N).',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Một số nguyên là số cách biểu diễn.',
      constraints: '1 ≤ N ≤ 10^12.',
      tests: [
        ['15', '4'],
        ['1', '1'],
        ['9', '3'],
        ['16', '1'],
        ['100', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n; cin >> n;
    while (n % 2 == 0) n /= 2;
    long long ans = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) ans += (i * i == n ? 1 : 2);
    }
    cout << ans;
    return 0;
}`,
      py: `import math
n = int(input())
while n % 2 == 0:
    n //= 2
ans = 0
for i in range(1, math.isqrt(n) + 1):
    if n % i == 0:
        ans += 1 if i * i == n else 2
print(ans)`,
      idea: 'Theo định lý số học nổi tiếng: số cách viết N thành tổng các số nguyên dương liên tiếp đúng bằng số lượng ƯỚC LẺ của N! Thật vậy, loại bỏ hết thừa số 2 khỏi N bằng vòng while (n % 2 == 0) n /= 2, mọi ước còn lại đều là ước lẻ.',
      steps: 'Bước 1: Chia N cho 2 liên tục chừng nào N chẵn.\nBước 2: Đếm tổng số ước của phần lẻ N còn lại bằng vòng lặp 1..√N.\nBước 3: In kết quả.',
      trace: 'Với N = 15: các cách là (15), (7+8), (4+5+6), (1+2+3+4+5) → 4 cách, đúng bằng 4 ước lẻ (1, 3, 5, 15).',
      complexity: 'O(√N). Với N = 10^12 chạy dưới 10ms.',
    },
    {
      code: 'LP10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tìm số nhỏ nhất có tổng chữ số bằng S và đúng D chữ số',
      statement:
        'Cho hai số nguyên dương D và S. Tìm số nguyên dương NHỎ NHẤT có đúng D chữ số (không có chữ số 0 vô nghĩa ở đầu) sao cho tổng các chữ số của nó đúng bằng S. Nếu không tồn tại, in -1.',
      inputFormat: 'Một dòng chứa hai số nguyên dương D và S.',
      outputFormat: 'Số nhỏ nhất thỏa mãn hoặc -1.',
      constraints: '1 ≤ D ≤ 1000, 1 ≤ S ≤ 9000.',
      tests: [
        ['3 20', '299'],
        ['2 1', '10'],
        ['2 20', '-1'],
        ['4 9', '1008'],
        ['1 9', '9'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int d, s; cin >> d >> s;
    if (s < 1 || s > 9 * d) { cout << -1; return 0; }
    string res(d, '0');
    int rem = s - 1;
    for (int i = d - 1; i >= 1; i--) {
        int put = min(9, rem);
        res[i] = char('0' + put);
        rem -= put;
    }
    res[0] = char('0' + 1 + rem);
    cout << res;
    return 0;
}`,
      py: `d, s = map(int, input().split())
if s < 1 or s > 9 * d:
    print(-1)
else:
    res = [0] * d
    rem = s - 1
    for i in range(d - 1, 0, -1):
        put = min(9, rem)
        res[i] = put
        rem -= put
    res[0] = 1 + rem
    print("".join(map(str, res)))`,
      idea: 'Để số nhỏ nhất, các chữ số bên trái phải nhỏ nhất và các chữ số bên phải lớn nhất (tối đa 9). Giữ sẵn 1 đơn vị cho chữ số đầu tiên (vì không được bằng 0), phân bổ tối đa phần còn lại rem = S - 1 từ phải sang trái.',
      steps: 'Bước 1: Nếu S < 1 hoặc S > 9*D thì vô nghiệm (-1).\nBước 2: Đặt rem = S - 1. Duyệt i từ D-1 về 1: gán chữ số i bằng min(9, rem) và trừ rem.\nBước 3: Chữ số đầu tiên bằng 1 + rem. In xâu kết quả.',
      trace: 'Với D = 3, S = 20: giữ 1 cho đầu, rem = 19. Vị trí cuối đặt 9 (rem=10), vị trí giữa đặt 9 (rem=1), vị trí đầu = 1 + 1 = 2 → 299.',
      complexity: 'Thời gian O(D), bộ nhớ O(D). Lưu kết quả bằng xâu vì D lên tới 1000 chữ số.',
    },
  ]),

  // =========================================================================
  // 3. MẢNG 1 CHIỀU (LIST) (AR01 -> AR10)
  // =========================================================================
  ...buildTopicProblems('lt-mang-1-chieu', [
    {
      code: 'AR01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Tổng các phần tử dương và đếm số chẵn',
      statement: 'Cho mảng A gồm N số nguyên. Hãy tính tổng tất cả các phần tử dương (> 0) và đếm số lượng phần tử chẵn trong mảng.',
      inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N số nguyên a[1..N].',
      outputFormat: 'Hai số nguyên: tổng các số dương và số lượng số chẵn.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n-4 2 5 -1 0 8', '15 4'],
        ['3\n-1 -3 -5', '0 0'],
        ['4\n1000000000 1000000000 1000000000 1', '3000000001 3'],
        ['1\n0', '0 1'],
        ['5\n-2 -4 -6 1 3', '4 3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long posSum = 0; int evenCnt = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x > 0) posSum += x;
        if (x % 2 == 0) evenCnt++;
    }
    cout << posSum << ' ' << evenCnt;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
print(sum(x for x in a if x > 0), sum(1 for x in a if x % 2 == 0))`,
      idea: 'Duyệt một vòng qua mảng: nếu x > 0 cộng vào tổng dương, nếu x % 2 == 0 tăng biến đếm chẵn (chú ý 0 và số âm chẵn đều là số chẵn).',
      steps: 'Bước 1: Đọc N và lần lượt từng phần tử x.\nBước 2: Cập nhật posSum và evenCnt.\nBước 3: In hai kết quả.',
      trace: 'Với [-4, 2, 5, -1, 0, 8]: dương có {2, 5, 8} tổng 15; chẵn có {-4, 2, 0, 8} gồm 4 số.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ. Dùng long long cho tổng.',
    },
    {
      code: 'AR02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Tìm giá trị lớn thứ hai phân biệt',
      statement: 'Cho mảng A gồm N số nguyên. Tìm giá trị LỚN THỨ HAI phân biệt trong mảng (tức lớn nhất trong các phần tử nhỏ hơn giá trị lớn nhất). Nếu mọi phần tử đều bằng nhau (không có lớn thứ hai), in "NO".',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Giá trị lớn thứ hai phân biệt hoặc "NO".',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^15.',
      tests: [
        ['6\n5 1 9 9 3 7', '7'],
        ['4\n8 8 8 8', 'NO'],
        ['3\n-5 -2 -9', '-5'],
        ['1\n42', 'NO'],
        ['5\n10 20 20 10 15', '15'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long m1 = LLONG_MIN, m2 = LLONG_MIN;
    bool has2 = false;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x > m1) {
            if (m1 != LLONG_MIN) { m2 = m1; has2 = true; }
            m1 = x;
        } else if (x < m1 && (!has2 || x > m2)) {
            m2 = x; has2 = true;
        }
    }
    if (!has2) cout << "NO";
    else cout << m2;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
vals = sorted(set(data[1:data[0] + 1]))
print(vals[-2] if len(vals) >= 2 else "NO")`,
      idea: 'Duy trì đồng thời hai biến m1 (lớn nhất) và m2 (lớn nhì phân biệt) trong 1 lần duyệt O(N), chỉ cập nhật m2 khi gặp phần tử thực sự nhỏ hơn m1.',
      steps: 'Bước 1: Duyệt từng phần tử x.\nBước 2: Nếu x > m1 thì đẩy m1 cũ xuống m2, gán m1 = x.\nBước 3: Ngược lại nếu x < m1 và x > m2 thì gán m2 = x.\nBước 4: Nếu không có m2 in NO, ngược lại in m2.',
      trace: 'Với [5, 1, 9, 9, 3, 7]: m1 = 9, số 9 thứ hai bị bỏ qua vì không nhỏ hơn m1, gặp 7 cập nhật m2 = 7.',
      complexity: 'C++: O(N); Python dùng set + sort O(N log N) rất ngắn gọn và an toàn.',
    },
    {
      code: 'AR03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đếm số cực đại địa phương',
      statement:
        'Cho mảng A gồm N số nguyên (chỉ số 0..N-1). Phần tử a[i] (1 ≤ i ≤ N-2) gọi là cực đại địa phương nếu nó lớn hơn hẳn cả hai phần tử kề bên: a[i] > a[i-1] và a[i] > a[i+1]. Hãy đếm số cực đại địa phương.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Một số nguyên duy nhất.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n1 5 2 8 8 9 3', '2'],
        ['3\n1 10 1', '1'],
        ['2\n5 10', '0'],
        ['5\n1 2 3 4 5', '0'],
        ['6\n2 4 1 6 2 7', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int cnt = 0;
    for (int i = 1; i + 1 < n; i++)
        if (a[i] > a[i - 1] && a[i] > a[i + 1]) cnt++;
    cout << cnt;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
print(sum(1 for i in range(1, n - 1) if a[i] > a[i - 1] and a[i] > a[i + 1]))`,
      idea: 'Duyệt các chỉ số nội bộ i từ 1 đến N-2 và kiểm tra trực tiếp điều kiện a[i] > a[i-1] && a[i] > a[i+1].',
      steps: 'Bước 1: Đọc mảng A.\nBước 2: Duyệt i = 1..N-2, tăng cnt nếu a[i] lớn hơn cả hai hàng xóm.\nBước 3: In cnt.',
      trace: 'Với [1, 5, 2, 8, 8, 9, 3]: chỉ có 5 (1<5>2) và 9 (8<9>3) thỏa mãn → 2.',
      complexity: 'O(N). Chú ý hai phần tử đầu cuối không được tính và điều kiện là lớn hơn hẳn (>).',
    },
    {
      code: 'AR04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Dịch vòng mảng sang phải K bước',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên không âm K. Hãy dịch vòng các phần tử của mảng sang phải đúng K vị trí rồi in ra mảng mới.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'N số nguyên sau khi dịch vòng sang phải K bước.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ K ≤ 10^18, |a[i]| ≤ 10^9.',
      tests: [
        ['5 2\n1 2 3 4 5', '4 5 1 2 3'],
        ['4 1000000000000\n10 20 30 40', '10 20 30 40'],
        ['3 5\n7 8 9', '8 9 7'],
        ['1 99\n42', '42'],
        ['6 0\n1 2 3 4 5 6', '1 2 3 4 5 6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int r = k % n;
    for (int i = 0; i < n; i++) {
        if (i) cout << ' ';
        cout << a[(i - r + n) % n];
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
r = k % n
res = a[-r:] + a[:-r] if r else a
print(*res)`,
      idea: 'Dịch N bước sẽ quay về mảng ban đầu, nên thực chất chỉ cần dịch r = K % N bước. Phần tử mới ở vị trí i chính là phần tử cũ ở vị trí (i - r + N) % N.',
      steps: 'Bước 1: Đọc N, K (64-bit) và mảng A.\nBước 2: Tính r = K % N.\nBước 3: In lần lượt a[(i - r + N) % N] (hoặc ghép slice a[-r:] + a[:-r]).',
      trace: 'Với N=5, K=2, A=[1,2,3,4,5]: r=2, 2 phần tử cuối [4,5] lên đầu → [4,5,1,2,3].',
      complexity: 'O(N). Tuyệt đối không dịch từng bước một K lần vì K lên tới 10^18!',
    },
    {
      code: 'AR05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Dồn toàn bộ số 0 về cuối mảng giữ nguyên thứ tự',
      statement: 'Cho mảng A gồm N số nguyên. Hãy di chuyển tất cả các phần tử bằng 0 về cuối mảng sao cho thứ tự tương đối của các phần tử khác 0 được giữ nguyên.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'N số nguyên sau khi biến đổi.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n0 3 0 -1 5 0 2', '3 -1 5 2 0 0 0'],
        ['4\n0 0 0 0', '0 0 0 0'],
        ['3\n1 2 3', '1 2 3'],
        ['5\n0 0 7 0 0', '7 0 0 0 0'],
        ['2\n-5 0', '-5 0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int pos = 0;
    for (int i = 0; i < n; i++) if (a[i] != 0) a[pos++] = a[i];
    while (pos < n) a[pos++] = 0;
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << a[i];
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
nz = [x for x in a if x != 0]
print(*(nz + [0] * (n - len(nz))))`,
      idea: 'Dùng chỉ số ghi pos = 0: duyệt qua mảng, gặp số khác 0 thì ghi vào a[pos++]. Sau vòng lặp, điền toàn bộ vị trí còn lại từ pos đến N-1 bằng 0.',
      steps: 'Bước 1: Đọc mảng A.\nBước 2: Ghi liên tiếp các phần tử khác 0 lên đầu mảng.\nBước 3: Điền 0 vào phần đuôi còn lại rồi in kết quả.',
      trace: 'Với [0, 3, 0, -1, 5, 0, 2]: các số khác 0 là [3, -1, 5, 2], thêm 3 số 0 ở cuối.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ (in-place trong C++).',
    },
    {
      code: 'AR06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Tìm số bị thiếu trong hoán vị 1..N',
      statement: 'Cho N - 1 số nguyên đôi một khác nhau nằm trong đoạn từ 1 đến N. Hãy tìm đúng một số nguyên duy nhất trong đoạn [1..N] không xuất hiện.',
      inputFormat: 'Dòng 1: số nguyên dương N.\nDòng 2: N - 1 số nguyên.',
      outputFormat: 'Số nguyên bị thiếu.',
      constraints: '2 ≤ N ≤ 2×10^5.',
      tests: [
        ['5\n2 5 1 4', '3'],
        ['2\n1', '2'],
        ['6\n6 5 4 3 2', '1'],
        ['4\n1 2 3', '4'],
        ['3\n3 1', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    long long n; cin >> n;
    long long need = n * (n + 1) / 2, sum = 0;
    for (int i = 0; i < n - 1; i++) { long long x; cin >> x; sum += x; }
    cout << need - sum;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
print(n * (n + 1) // 2 - sum(data[1:n]))`,
      idea: 'Tổng các số từ 1 đến N là N*(N+1)/2. Trừ đi tổng của N-1 số đã cho sẽ ra ngay số bị thiếu trong O(N) thời gian và O(1) bộ nhớ.',
      steps: 'Bước 1: Tính tổng chuẩn need = N*(N+1)/2 bằng long long.\nBước 2: Tính tổng sum của N-1 số nhập vào.\nBước 3: In need - sum.',
      trace: 'Với N = 5, dãy [2, 5, 1, 4]: need = 15, sum = 12 → số thiếu = 3.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ. Lưu ý dùng long long cho N*(N+1)/2.',
    },
    {
      code: 'AR07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Lọc phần tử duy nhất giữ nguyên thứ tự xuất hiện đầu tiên',
      statement: 'Cho mảng A gồm N số nguyên. Hãy loại bỏ các phần tử trùng lặp sao cho mỗi giá trị chỉ giữ lại lần xuất hiện ĐẦU TIÊN theo đúng thứ tự ban đầu.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Dãy kết quả sau khi loại trùng.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7\n3 1 4 1 5 3 2', '3 1 4 5 2'],
        ['4\n7 7 7 7', '7'],
        ['5\n-1 -2 -1 0 -2', '-1 -2 0'],
        ['1\n9', '9'],
        ['6\n5 4 3 2 1 0', '5 4 3 2 1 0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    unordered_set<long long> seen;
    seen.reserve(n * 2);
    bool first = true;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (seen.insert(x).second) {
            if (!first) cout << ' ';
            cout << x;
            first = false;
        }
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
seen = set()
res = []
for x in data[1:data[0] + 1]:
    if x not in seen:
        seen.add(x)
        res.append(x)
print(*res)`,
      idea: 'Dùng tập hợp bảng băm (unordered_set / set) lưu các giá trị đã gặp. Khi duyệt qua từng x, nếu x chưa có trong tập thì thêm vào tập và ghi ra kết quả.',
      steps: 'Bước 1: Tạo tập seen rỗng.\nBước 2: Duyệt từng phần tử x: nếu x chưa thuộc seen thì đưa vào seen và vào kết quả.\nBước 3: In dãy kết quả.',
      trace: 'Với [3, 1, 4, 1, 5, 3, 2]: giữ 3, 1, 4; bỏ 1; giữ 5; bỏ 3; giữ 2 → 3 1 4 5 2.',
      complexity: 'O(N) trung bình. Trong Python 3.7+ có thể viết ngắn hơn bằng dict.fromkeys(a).',
    },
    {
      code: 'AR08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Chênh lệch lớn nhất a[j] - a[i] với i < j',
      statement: 'Cho dãy giá cổ phiếu trong N ngày liên tiếp a[1..N]. Bạn phải mua vào một ngày i và bán vào một ngày j sau đó (1 ≤ i < j ≤ N). Tìm lợi nhuận lớn nhất a[j] - a[i] (có thể âm nếu giá giảm liên tục).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Một số nguyên là giá trị lớn nhất của a[j] - a[i].',
      constraints: '2 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n7 1 5 3 6 4', '5'],
        ['4\n9 7 4 1', '-2'],
        ['2\n10 25', '15'],
        ['5\n5 5 5 5 5', '0'],
        ['5\n-10 -3 -8 -1 -5', '9'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    long long mn, x, ans = LLONG_MIN;
    cin >> mn;
    for (int i = 1; i < n; i++) {
        cin >> x;
        ans = max(ans, x - mn);
        mn = min(mn, x);
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
mn = a[0]
ans = a[1] - a[0]
for x in a[1:]:
    if x - mn > ans: ans = x - mn
    if x < mn: mn = x
print(ans)`,
      idea: 'Tại mỗi ngày bán j, ngày mua tối ưu nhất trước đó chính là ngày có giá NHỎ NHẤT mn trong đoạn [0..j-1]. Duy trì mn trong 1 lần duyệt O(N).',
      steps: 'Bước 1: Đọc a[0] làm mn ban đầu, khởi tạo ans = -∞.\nBước 2: Với j = 1..N-1: cập nhật ans = max(ans, a[j] - mn), sau đó mới cập nhật mn = min(mn, a[j]).\nBước 3: In ans.',
      trace: 'Với [9, 7, 4, 1]: j=1→7-9=-2; j=2→4-7=-3; j=3→1-4=-3 → đáp án lớn nhất là -2.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ. Lưu ý cập nhật ans TRƯỚC mn để đảm bảo i < j nghiêm ngặt.',
    },
    {
      code: 'AR09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Tích của mảng trừ chính nó (mod 10^9 + 7)',
      statement:
        'Cho mảng A gồm N số nguyên không âm. Với mỗi vị trí i (1 ≤ i ≤ N), hãy tính tích của tất cả các phần tử còn lại trong mảng (trừ a[i]) chia lấy dư cho 10^9 + 7. KHÔNG ĐƯỢC dùng phép chia (vì mảng có thể chứa số 0).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'N số nguyên kết quả cách nhau bởi dấu cách.',
      constraints: '2 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^9.',
      tests: [
        ['4\n1 2 3 4', '24 12 8 6'],
        ['4\n2 0 4 5', '0 40 0 0'],
        ['3\n0 0 5', '0 0 0'],
        ['2\n1000000000 1000000000', '1000000000 1000000000'],
        ['5\n1 1 1 1 1', '1 1 1 1 1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    const long long MOD = 1000000007;
    int n; cin >> n;
    vector<long long> a(n), res(n, 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long pref = 1;
    for (int i = 0; i < n; i++) { res[i] = pref; pref = (pref * (a[i] % MOD)) % MOD; }
    long long suff = 1;
    for (int i = n - 1; i >= 0; i--) { res[i] = (res[i] * suff) % MOD; suff = (suff * (a[i] % MOD)) % MOD; }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << res[i];
    return 0;
}`,
      py: `import sys
MOD = 10**9 + 7
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
res = [1] * n
p = 1
for i in range(n):
    res[i] = p
    p = (p * a[i]) % MOD
s = 1
for i in range(n - 1, -1, -1):
    res[i] = (res[i] * s) % MOD
    s = (s * a[i]) % MOD
print(*res)`,
      idea: 'Tích các phần tử trừ a[i] bằng (tích tiền tố bên trái i) × (tích hậu tố bên phải i). Quét 1 lượt từ trái sang phải lưu tích tiền tố, sau đó quét ngược từ phải sang trái nhân thêm tích hậu tố.',
      steps: 'Bước 1: Tạo mảng res toàn 1.\nBước 2: Duyệt xuôi i = 0..N-1: gán res[i] = pref rồi nhân pref với a[i] mod M.\nBước 3: Duyệt ngược i = N-1..0: nhân res[i] với suff mod M rồi nhân suff với a[i] mod M.',
      trace: 'Với [2, 0, 4, 5]: tiền tố = [1, 2, 0, 0], hậu tố = [0, 20, 5, 1] → tích = [0, 40, 0, 0].',
      complexity: 'O(N) thời gian, O(N) bộ nhớ. Xử lý hoàn hảo trường hợp có 1 hoặc nhiều số 0 mà không cần chia.',
    },
    {
      code: 'AR10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Nén giá trị mảng (Coordinate Compression)',
      statement:
        'Cho mảng A gồm N số nguyên có thể rất lớn hoặc âm. Hãy thay thế mỗi phần tử a[i] bằng thứ hạng của nó (bắt đầu từ 1) khi sắp xếp các giá trị phân biệt của mảng theo thứ tự tăng dần.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'N số nguyên sau khi nén giá trị.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^15.',
      tests: [
        ['5\n100 -5 42 -5 100', '3 1 2 1 3'],
        ['4\n10 20 30 40', '1 2 3 4'],
        ['3\n9 9 9', '1 1 1'],
        ['5\n50 40 30 20 10', '5 4 3 2 1'],
        ['1\n-1000000000000', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    for (int i = 0; i < n; i++) {
        int rank = (lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin()) + 1;
        cout << (i ? " " : "") << rank;
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
a = data[1:data[0] + 1]
rank = {v: i + 1 for i, v in enumerate(sorted(set(a)))}
print(*(rank[x] for x in a))`,
      idea: 'Tạo danh sách các giá trị phân biệt đã sắp xếp tăng dần vals. Khi đó thứ hạng của mỗi a[i] chính là vị trí của nó trong vals cộng thêm 1 (dùng lower_bound trong C++ hoặc dict trong Python).',
      steps: 'Bước 1: Sao chép mảng A sang vals, sắp xếp tăng dần và xóa phần tử trùng lặp.\nBước 2: Với mỗi a[i], tra cứu chỉ số trong vals + 1 và in ra.',
      trace: 'Với [100, -5, 42, -5, 100]: vals = [-5, 42, 100] → ánh xạ -5→1, 42→2, 100→3 → "3 1 2 1 3".',
      complexity: 'O(N log N). Kỹ thuật cực quan trọng để chuyển bài toán giá trị 10^15 về mảng đánh dấu 1..N.',
    },
  ]),

  // =========================================================================
  // 4. CHUYÊN ĐỀ LÙA BÒ VÀO CHUỒNG (LB01 -> LB10)
  // =========================================================================
  ...buildTopicProblems('lt-lua-bo-vao-chuong', [
    {
      code: 'LB01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Đếm số giá trị phân biệt trong dãy',
      statement: 'Cho mảng A gồm N số nguyên không âm (0 ≤ a[i] ≤ 10^6). Hãy đếm xem có bao nhiêu giá trị khác nhau xuất hiện trong mảng.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng giá trị phân biệt.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^6.',
      tests: [
        ['7\n3 1 4 1 5 3 9', '5'],
        ['5\n2 2 2 2 2', '1'],
        ['1\n0', '1'],
        ['4\n1000000 0 500000 1000000', '3'],
        ['6\n1 2 3 4 5 6', '6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<char> seen(1000001, 0);
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        if (!seen[x]) { seen[x] = 1; cnt++; }
    }
    cout << cnt;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
print(len(set(data[1:data[0] + 1])))`,
      idea: 'Tạo mảng đánh dấu seen[0..10^6] (các "chuồng" từ 0 đến 10^6). Khi lùa x vào chuồng seen[x], nếu chuồng đang trống thì tăng biến đếm cnt.',
      steps: 'Bước 1: Khởi tạo mảng seen toàn 0.\nBước 2: Duyệt từng x: nếu seen[x] == 0 thì đánh dấu seen[x] = 1 và cnt++.\nBước 3: In cnt.',
      trace: 'Với [3, 1, 4, 1, 5, 3, 9]: các chuồng được đánh dấu là 1, 3, 4, 5, 9 → 5 chuồng.',
      complexity: 'O(N + MAXV) với mảng đánh dấu, O(N) với set.',
    },
    {
      code: 'LB02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Phần tử xuất hiện nhiều nhất',
      statement: 'Cho mảng A gồm N số nguyên (0 ≤ a[i] ≤ 10^6). Tìm giá trị xuất hiện nhiều lần nhất và số lần xuất hiện của nó. Nếu nhiều giá trị có cùng tần suất lớn nhất, chọn giá trị NHỎ NHẤT.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Hai số nguyên: giá trị và số lần xuất hiện.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^6.',
      tests: [
        ['7\n4 2 4 3 2 5 2', '2 3'],
        ['4\n5 3 5 3', '3 2'],
        ['1\n99', '99 1'],
        ['6\n0 0 1 1 2 2', '0 2'],
        ['5\n7 7 7 7 7', '7 5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<int> cnt(1000001, 0);
    int bestVal = 0, bestCnt = 0;
    for (int i = 0; i < n; i++) { int x; cin >> x; cnt[x]++; }
    for (int v = 0; v <= 1000000; v++) {
        if (cnt[v] > bestCnt) { bestCnt = cnt[v]; bestVal = v; }
    }
    cout << bestVal << ' ' << bestCnt;
    return 0;
}`,
      py: `import sys
from collections import Counter
data = list(map(int, sys.stdin.read().split()))
cnt = Counter(data[1:data[0] + 1])
best_val, best_cnt = min(cnt.items(), key=lambda kv: (-kv[1], kv[0]))
print(best_val, best_cnt)`,
      idea: 'Lùa tất cả phần tử vào chuồng cnt[x]. Duyệt v tăng dần từ 0 đến 10^6 và chỉ cập nhật khi cnt[v] > bestCnt (dấu > nghiêm ngặt tự động ưu tiên giá trị v nhỏ nhất khi bằng tần suất).',
      steps: 'Bước 1: Đếm tần suất cnt[x] cho mọi x.\nBước 2: Duyệt v từ 0..10^6 tìm v có cnt[v] lớn nhất đầu tiên.\nBước 3: In bestVal và bestCnt.',
      trace: 'Với [5, 3, 5, 3]: cnt[3] = 2, cnt[5] = 2 → duyệt tăng dần chọn 3 với tần suất 2.',
      complexity: 'O(N + MAXV).',
    },
    {
      code: 'LB03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Tìm số tự nhiên nhỏ nhất chưa xuất hiện (MEX)',
      statement: 'Cho mảng A gồm N số nguyên (có thể âm hoặc rất lớn). Tìm số nguyên KHÔNG ÂM nhỏ nhất (≥ 0) không xuất hiện trong mảng A (còn gọi là giá trị MEX).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Giá trị MEX của mảng.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n0 1 2 4 5 10', '3'],
        ['4\n1 2 3 4', '0'],
        ['5\n-3 0 1 2 3', '4'],
        ['3\n0 0 0', '1'],
        ['4\n2 0 1 3', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<char> has(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x >= 0 && x <= n) has[x] = 1;
    }
    int mex = 0;
    while (has[mex]) mex++;
    cout << mex;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
has = bytearray(n + 1)
for x in data[1:n + 1]:
    if 0 <= x <= n:
        has[x] = 1
mex = 0
while has[mex]:
    mex += 1
print(mex)`,
      idea: 'Áp dụng Nguyên lý Dirichlet: mảng chỉ có N phần tử nên chắc chắn phải tồn tại ít nhất một số trong N + 1 chuồng {0, 1, ..., N} bị trống! Do đó mọi giá trị < 0 hoặc > N đều bỏ qua, chỉ đánh dấu trong [0..N].',
      steps: 'Bước 1: Tạo mảng has cỡ N + 1 toàn 0.\nBước 2: Với mỗi x, nếu 0 ≤ x ≤ N thì has[x] = 1.\nBước 3: Tìm chỉ số nhỏ nhất có has[mex] == 0.',
      trace: 'Với N=6, [0, 1, 2, 4, 5, 10]: bỏ 10 (>6), đánh dấu 0,1,2,4,5 → chuồng trống đầu tiên là 3.',
      complexity: 'O(N) thời gian và O(N) bộ nhớ, cực đẹp và không phụ thuộc độ lớn của a[i].',
    },
    {
      code: 'LB04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số cặp phần tử bằng nhau (có số âm và số lớn)',
      statement: 'Cho mảng A gồm N số nguyên. Đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho a[i] = a[j].',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Số cặp thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n1 2 1 3 2 1', '4'],
        ['5\n7 7 7 7 7', '10'],
        ['4\n-5 -5 1000000000 1000000000', '2'],
        ['4\n1 2 3 4', '0'],
        ['1\n42', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    unordered_map<long long, long long> cnt;
    cnt.reserve(n * 2);
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        ans += cnt[x];
        cnt[x]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
from collections import Counter
data = list(map(int, sys.stdin.read().split()))
cnt = Counter(data[1:data[0] + 1])
print(sum(c * (c - 1) // 2 for c in cnt.values()))`,
      idea: 'Khi gặp phần tử x, nó ghép cặp được với đúng cnt[x] phần tử bằng x đã xuất hiện trước nó (tương đương tổng c*(c-1)/2 trên mỗi chuồng).',
      steps: 'Bước 1: Tạo bảng đếm cnt.\nBước 2: Với mỗi x, cộng cnt[x] vào ans rồi tăng cnt[x] lên 1.\nBước 3: In ans.',
      trace: 'Với [1, 2, 1, 3, 2, 1]: giá trị 1 tạo 3 cặp, giá trị 2 tạo 1 cặp → tổng 4.',
      complexity: 'O(N). Dùng long long cho ans vì đáp án tối đa là N*(N-1)/2 ≈ 2×10^10.',
    },
    {
      code: 'LB05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Đếm số cặp có tổng bằng S',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên S. Đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho a[i] + a[j] = S.',
      inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên.',
      outputFormat: 'Số cặp thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]|, |S| ≤ 10^9.',
      tests: [
        ['6 6\n1 5 7 -1 5 3', '3'],
        ['4 4\n2 2 2 2', '6'],
        ['5 10\n1 2 3 4 5', '0'],
        ['4 0\n-5 5 -5 5', '4'],
        ['2 100\n40 60', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long S; cin >> n >> S;
    unordered_map<long long, long long> cnt;
    cnt.reserve(n * 2);
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        auto it = cnt.find(S - x);
        if (it != cnt.end()) ans += it->second;
        cnt[x]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
from collections import defaultdict
data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
cnt = defaultdict(int)
ans = 0
for x in data[2:2 + n]:
    ans += cnt[S - x]
    cnt[x] += 1
print(ans)`,
      idea: 'Để a[i] + a[j] = S (i < j), tại vị trí j ta chỉ cần hỏi trước đó có bao nhiêu phần tử đã rơi vào chuồng (S - a[j]).',
      steps: 'Bước 1: Tạo bảng đếm cnt rỗng.\nBước 2: Với từng x: cộng cnt[S - x] vào ans, sau đó mới tăng cnt[x]++.\nBước 3: In ans.',
      trace: 'Với S = 6, [1, 5, 7, -1, 5, 3]: (1,5) thứ nhất, (7,-1), (1,5) thứ hai → 3 cặp.',
      complexity: 'O(N). Cộng cnt[S - x] TRƯỚC khi tăng cnt[x] giúp không tự ghép x với chính nó khi 2x = S.',
    },
    {
      code: 'LB06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Đếm số cặp có tổng chia hết cho K',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên dương K. Đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho (a[i] + a[j]) chia hết cho K.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Số cặp thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, 1 ≤ K ≤ 10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['5 3\n1 2 3 4 5', '4'],
        ['4 4\n-2 6 2 -6', '6'],
        ['5 1\n1 2 3 4 5', '10'],
        ['4 5\n5 10 15 20', '6'],
        ['3 7\n1 2 3', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> rem(k, 0);
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        int r = ((x % k) + k) % k;
        int need = (k - r) % k;
        ans += rem[need];
        rem[r]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
rem = [0] * k
ans = 0
for x in data[2:2 + n]:
    r = x % k
    ans += rem[(k - r) % k]
    rem[r] += 1
print(ans)`,
      idea: 'Lùa từng phần tử vào K chuồng theo số dư r = a[i] mod K (chuẩn hóa về 0..K-1). Phần tử dư r ghép được với phần tử dư (K - r) % K trước đó.',
      steps: 'Bước 1: Tạo mảng rem cỡ K toàn 0.\nBước 2: Với mỗi x: tính r = ((x % k) + k) % k, cộng rem[(k - r) % k] vào ans rồi tăng rem[r]++.\nBước 3: In ans.',
      trace: 'Với K=3, [1,2,3,4,5]: số dư là [1,2,0,1,2]. Các cặp (1,2) có 2×2 = 4 cặp → in 4.',
      complexity: 'O(N + K). Trong C++ bắt buộc viết ((x % k) + k) % k để xử lý đúng số âm.',
    },
    {
      code: 'LB07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Kiểm tra hai mảng có là hoán vị của nhau',
      statement: 'Cho hai mảng A và B cùng có N số nguyên. Kiểm tra xem B có thể thu được bằng cách sắp xếp lại các phần tử của A hay không. In "YES" hoặc "NO".',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên mảng A.\nDòng 3: N số nguyên mảng B.',
      outputFormat: '"YES" nếu A và B là hoán vị của nhau, ngược lại "NO".',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]|, |b[i]| ≤ 10^9.',
      tests: [
        ['5\n1 3 2 3 5\n5 3 1 2 3', 'YES'],
        ['4\n1 2 2 3\n1 2 3 3', 'NO'],
        ['3\n-10 0 10\n10 -10 0', 'YES'],
        ['1\n5\n6', 'NO'],
        ['2\n1000000000 -1000000000\n-1000000000 1000000000', 'YES'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    unordered_map<long long, int> cnt;
    cnt.reserve(n * 2);
    for (int i = 0; i < n; i++) { long long x; cin >> x; cnt[x]++; }
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (--cnt[x] < 0) { cout << "NO"; return 0; }
    }
    cout << "YES";
    return 0;
}`,
      py: `import sys
from collections import Counter
data = list(map(int, sys.stdin.read().split()))
n = data[0]
print("YES" if Counter(data[1:1 + n]) == Counter(data[1 + n:1 + 2 * n]) else "NO")`,
      idea: 'Lùa mảng A vào chuồng (tăng cnt[x]), sau đó lấy mảng B ra khỏi chuồng (giảm cnt[x]). Vì hai mảng cùng kích thước N, nếu không bao giờ bị âm thì chắc chắn tần suất mọi phần tử khớp hoàn toàn.',
      steps: 'Bước 1: Đếm tần suất từng phần tử mảng A vào cnt.\nBước 2: Duyệt mảng B, giảm cnt[x]; nếu gặp cnt[x] < 0 lập tức in NO.\nBước 3: Duyệt hết không âm → in YES.',
      trace: 'Với A=[1,2,2,3], B=[1,2,3,3]: khi gặp số 3 thứ hai trong B, cnt[3] tụt xuống -1 → NO.',
      complexity: 'O(N) trung bình.',
    },
    {
      code: 'LB08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Tổ hợp bộ ba có tổng bằng 0 (Đếm nhanh)',
      statement:
        'Cho mảng A gồm N số nguyên (0 ≤ |a[i]| ≤ 1000). Đếm số bộ ba chỉ số (i, j, k) với 1 ≤ i < j < k ≤ N sao cho a[i] + a[j] + a[k] = 0.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng bộ ba thỏa mãn.',
      constraints: '3 ≤ N ≤ 3000, |a[i]| ≤ 1000.',
      tests: [
        ['5\n-1 0 1 2 -1', '2'],
        ['4\n0 0 0 0', '4'],
        ['5\n1 2 3 4 5', '0'],
        ['6\n-2 -1 0 1 2 3', '3'],
        ['3\n-5 2 3', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    const int OFF = 2000;
    vector<int> cnt(4005, 0);
    long long ans = 0;
    for (int j = 0; j < n; j++) {
        for (int k = j + 1; k < n; k++) {
            int need = -(a[j] + a[k]);
            if (need >= -1000 && need <= 1000) ans += cnt[need + OFF];
        }
        cnt[a[j] + OFF]++;
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
OFF = 2000
cnt = [0] * 4005
ans = 0
for j in range(n):
    aj = a[j]
    for k in range(j + 1, n):
        need = -(aj + a[k])
        if -1000 <= need <= 1000:
            ans += cnt[need + OFF]
    cnt[aj + OFF] += 1
print(ans)`,
      idea: 'Cố định phần tử ở giữa j: các phần tử bên trái (i < j) đã được lùa sẵn vào mảng đếm dịch trục cnt[x + OFF]. Với mỗi k > j, giá trị cần tìm bên trái là need = -(a[j] + a[k]) → tra O(1)!',
      steps: 'Bước 1: Tạo mảng cnt dịch trục +2000.\nBước 2: Duyệt j từ 0..N-1: với mỗi k từ j+1..N-1 cộng cnt[-(a[j]+a[k]) + OFF] vào ans.\nBước 3: Sau vòng k, tăng cnt[a[j] + OFF]++.\nBước 4: In ans.',
      trace: 'Với [-1, 0, 1, 2, -1]: các bộ chỉ số (0,1,2) → (-1,0,1) và (1,2,4) → (0,1,-1) → 2 bộ.',
      complexity: 'Giảm từ O(N^3) xuống O(N^2) cực nhanh nhờ mảng đếm trực tiếp không dùng hash.',
    },
    {
      code: 'LB09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Dãy con chênh lệch tối đa 1 dài nhất',
      statement: 'Cho mảng A gồm N số nguyên (0 ≤ a[i] ≤ 10^6). Chọn ra một tập con các phần tử (không cần liên tiếp) có nhiều phần tử nhất sao cho hiệu giữa phần tử lớn nhất và nhỏ nhất trong tập con không vượt quá 1.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Số phần tử lớn nhất có thể chọn.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^6.',
      tests: [
        ['8\n1 3 2 2 5 2 3 7', '5'],
        ['5\n1 1 1 1 1', '5'],
        ['4\n10 20 30 40', '1'],
        ['6\n0 1 0 1 2 2', '4'],
        ['7\n5 6 5 6 5 4 4', '5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<int> cnt(1000002, 0);
    for (int i = 0; i < n; i++) { int x; cin >> x; cnt[x]++; }
    int best = 0;
    for (int v = 0; v <= 1000000; v++) best = max(best, cnt[v] + cnt[v + 1]);
    cout << best;
    return 0;
}`,
      py: `import sys
from collections import Counter
data = list(map(int, sys.stdin.read().split()))
cnt = Counter(data[1:data[0] + 1])
print(max(cnt[v] + cnt.get(v + 1, 0) for v in cnt))`,
      idea: 'Tập con có max - min ≤ 1 chỉ có thể chứa các giá trị nằm trong hai chuồng kề nhau v và v + 1. Lùa hết vào chuồng rồi lấy max của cnt[v] + cnt[v + 1].',
      steps: 'Bước 1: Đếm tần suất từng giá trị cnt[x].\nBước 2: Tìm giá trị lớn nhất của cnt[v] + cnt[v + 1].\nBước 3: In kết quả.',
      trace: 'Với [1, 3, 2, 2, 5, 2, 3, 7]: cnt[2] = 3, cnt[3] = 2 → chọn hai chuồng 2 và 3 được 5 phần tử.',
      complexity: 'O(N + MAXV) (C++) hoặc O(N) (Python Counter).',
    },
    {
      code: 'LB10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Phần tử đa số xuất hiện quá nửa mảng',
      statement:
        'Cho mảng A gồm N số nguyên. Một giá trị được gọi là phần tử đa số nếu nó xuất hiện NHIỀU HƠN ⌊N / 2⌋ lần. Tìm phần tử đa số đó, hoặc in "NO" nếu không tồn tại.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Giá trị phần tử đa số hoặc "NO".',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^15.',
      tests: [
        ['7\n2 2 1 1 1 2 2', '2'],
        ['4\n1 2 1 2', 'NO'],
        ['1\n-999999999999', '-999999999999'],
        ['5\n3 3 4 2 3', '3'],
        ['6\n5 5 5 1 2 3', 'NO'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    long long cand = 0; int votes = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        if (votes == 0) { cand = a[i]; votes = 1; }
        else if (a[i] == cand) votes++;
        else votes--;
    }
    int cnt = 0;
    for (long long x : a) if (x == cand) cnt++;
    if (cnt > n / 2) cout << cand;
    else cout << "NO";
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
cand = 0; votes = 0
for x in a:
    if votes == 0:
        cand = x; votes = 1
    elif x == cand:
        votes += 1
    else:
        votes -= 1
print(cand if a.count(cand) > n // 2 else "NO")`,
      idea: 'Theo Nguyên lý Dirichlet mở rộng (thuật toán Boyer-Moore Voting): nếu ghép hủy từng cặp phần tử khác nhau, phần tử xuất hiện quá N/2 lần chắc chắn là ứng viên duy nhất sống sót! Cuối cùng kiểm tra lại số lần xuất hiện của ứng viên.',
      steps: 'Bước 1: Duyệt mảng tìm ứng viên cand bằng cơ chế triệt tiêu phiếu bầu.\nBước 2: Đếm lại số lần xuất hiện thực sự của cand trong mảng.\nBước 3: Nếu cnt > N / 2 in cand, ngược lại in NO.',
      trace: 'Với [2, 2, 1, 1, 1, 2, 2]: ứng viên sống sót là 2, đếm lại được 4 > 7/2 = 3 → in 2.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ — tối ưu hơn cả bảng băm!',
    },
  ]),
];
