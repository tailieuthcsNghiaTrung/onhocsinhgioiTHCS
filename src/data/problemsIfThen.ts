import type { SeedProblem } from './seedCatalog';

export const IF_THEN_PROBLEMS: SeedProblem[] = [
  {
    id: 'IF01',
    themisCode: 'IF01',
    title: 'Bài 01: Kiểm tra dấu và tính chẵn lẻ của số nguyên',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một số nguyên N. Hãy xác định dấu của N (DUONG nếu N > 0, AM nếu N < 0, KHONG nếu N = 0) và tính chẵn lẻ của N (CHAN nếu N chia hết cho 2, LE nếu không chia hết cho 2).',
    inputFormat: 'Một dòng duy nhất chứa số nguyên N (hoặc tệp IF01.INP).',
    outputFormat: 'Ghi hai từ cách nhau một dấu cách thể hiện dấu và tính chẵn lẻ (ví dụ: DUONG CHAN, AM LE, KHONG CHAN).',
    constraintsText: '-10¹⁸ ≤ N ≤ 10¹⁸.',
    sampleInput: '-7',
    sampleOutput: 'AM LE',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    if n > 0:
        dau = "DUONG"
    elif n < 0:
        dau = "AM"
    else:
        dau = "KHONG"
    chan_le = "CHAN" if n % 2 == 0 else "LE"
    print(dau, chan_le)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    string dau = (n > 0) ? "DUONG" : (n < 0 ? "AM" : "KHONG");
    string chanLe = (n % 2 == 0) ? "CHAN" : "LE";
    cout << dau << " " << chanLe << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Bài toán yêu cầu phân loại đồng thời hai tính chất độc lập của số nguyên N: dấu (dương, âm, bằng 0) và tính chẵn lẻ (chia hết cho 2 hay không).
- Ta dùng một chuỗi rẽ nhánh if..elif..else cho dấu và một câu lệnh if..else kiểm tra n % 2 == 0 cho tính chẵn lẻ.

2. Các bước thực hiện
- Bước 1: Đọc số nguyên N (kiểu long long trong C++ vì |N| ≤ 10¹⁸).
- Bước 2: Nếu N > 0 gán "DUONG"; ngược lại nếu N < 0 gán "AM"; ngược lại gán "KHONG".
- Bước 3: Kiểm tra N % 2 == 0: nếu đúng gán "CHAN", ngược lại gán "LE".
- Bước 4: In hai kết quả cách nhau đúng một dấu cách.

3. Minh họa trên ví dụ
- Với N = -7: N < 0 nên dấu là "AM"; (-7) % 2 khác 0 nên là "LE" → kết quả "AM LE".
- Với N = 0: dấu là "KHONG" và 0 % 2 == 0 nên là "CHAN" → kết quả "KHONG CHAN".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý quan trọng trong C++: Với số âm lẻ như -7, phép (-7) % 2 cho ra -1 chứ không phải 1! Vì vậy luôn kiểm tra (n % 2 == 0) thay vì viết (n % 2 == 1).`,
    tests: [
      { orderIndex: 1, inputData: '-7\n', expectedOutput: 'AM LE', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: 'KHONG CHAN', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '24\n', expectedOutput: 'DUONG CHAN', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '-1000000000000000000\n', expectedOutput: 'AM CHAN', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '999999999999999999\n', expectedOutput: 'DUONG LE', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF02',
    themisCode: 'IF02',
    title: 'Bài 02: Tìm số lớn nhất trong ba số nguyên',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho ba số nguyên a, b, c. Hãy tìm và in ra giá trị lớn nhất trong ba số đó.',
    inputFormat: 'Một dòng chứa ba số nguyên a, b, c cách nhau bởi dấu cách (hoặc tệp IF02.INP).',
    outputFormat: 'Một số nguyên duy nhất là giá trị lớn nhất trong ba số.',
    constraintsText: '-10¹⁸ ≤ a, b, c ≤ 10¹⁸.',
    sampleInput: '12 -5 19',
    sampleOutput: '19',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 3:
    a, b, c = int(data[0]), int(data[1]), int(data[2])
    mx = a
    if b > mx:
        mx = b
    if c > mx:
        mx = c
    print(mx)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    if (!(cin >> a >> b >> c)) return 0;
    long long mx = a;
    if (b > mx) mx = b;
    if (c > mx) mx = c;
    cout << mx << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Kỹ thuật "lính canh" (giả sử ban đầu phần tử đầu tiên là lớn nhất): đặt mx = a, sau đó lần lượt so sánh b và c với mx để cập nhật.
- Cách này gọn hơn rất nhiều so với việc viết 6 nhánh if lồng nhau và tránh hoàn toàn lỗi sót dấu bằng khi có hai số bằng nhau.

2. Các bước thực hiện
- Bước 1: Đọc 3 số nguyên a, b, c (kiểu long long trong C++).
- Bước 2: Gán mx = a.
- Bước 3: Nếu b > mx thì cập nhật mx = b.
- Bước 4: Nếu c > mx thì cập nhật mx = c, rồi in mx.

3. Minh họa trên ví dụ
- Input: a = 12, b = -5, c = 19.
- Ban đầu mx = 12. So với b = -5 không lớn hơn. So với c = 19 > 12 nên mx = 19.
- In ra 19.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Không khởi tạo mx = 0 vì cả ba số a, b, c đều có thể là số âm! Luôn khởi tạo mx = a.`,
    tests: [
      { orderIndex: 1, inputData: '12 -5 19\n', expectedOutput: '19', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '-10 -3 -25\n', expectedOutput: '-3', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '7 7 7\n', expectedOutput: '7', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000000000000000000 999999999999999999 -1000000000000000000\n', expectedOutput: '1000000000000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '0 -1 0\n', expectedOutput: '0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF03',
    themisCode: 'IF03',
    title: 'Bài 03: Kiểm tra năm nhuận dương lịch',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một năm dương lịch Y được gọi là năm nhuận nếu Y chia hết cho 400, hoặc Y chia hết cho 4 nhưng không chia hết cho 100.\n\nHãy kiểm tra xem năm Y cho trước có phải là năm nhuận hay không.',
    inputFormat: 'Một số nguyên dương Y (hoặc tệp IF03.INP).',
    outputFormat: 'Ghi YES nếu Y là năm nhuận, ngược lại ghi NO.',
    constraintsText: '1 ≤ Y ≤ 10⁹.',
    sampleInput: '2024',
    sampleOutput: 'YES',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    y = int(data[0])
    if (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0):
        print("YES")
    else:
        print("NO")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long y;
    if (!(cin >> y)) return 0;
    if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)) {
        cout << "YES\\n";
    } else {
        cout << "NO\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Biểu diễn trực tiếp quy tắc năm nhuận bằng một biểu thức logic gồm phép HOẶC (or / ||) và phép VÀ (and / &&):
  (Y % 400 == 0) hoặc (Y % 4 == 0 và Y % 100 != 0).

2. Các bước thực hiện
- Bước 1: Đọc số nguyên dương Y.
- Bước 2: Kiểm tra biểu thức (Y % 400 == 0) || (Y % 4 == 0 && Y % 100 != 0).
- Bước 3: Nếu đúng in YES, ngược lại in NO.

3. Minh họa trên ví dụ
- Y = 2024: chia hết cho 4 và không chia hết cho 100 → YES.
- Y = 1900: chia hết cho 4 nhưng cũng chia hết cho 100 và không chia hết cho 400 → NO.
- Y = 2000: chia hết cho 400 → YES.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Rất nhiều học sinh chỉ kiểm tra Y % 4 == 0 nên bị sai ở các năm tròn thế kỷ như 1900, 2100.`,
    tests: [
      { orderIndex: 1, inputData: '2024\n', expectedOutput: 'YES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1900\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2000\n', expectedOutput: 'YES', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '2025\n', expectedOutput: 'NO', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '2400\n', expectedOutput: 'YES', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF04',
    themisCode: 'IF04',
    title: 'Bài 04: Xếp loại học lực theo điểm trung bình',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho điểm trung bình môn D (0 ≤ D ≤ 10) của một học sinh THCS. Hãy xếp loại học lực theo quy định:\n- Nếu D ≥ 8.0: GIOI\n- Nếu 6.5 ≤ D < 8.0: KHA\n- Nếu 5.0 ≤ D < 6.5: TRUNG BINH\n- Nếu 3.5 ≤ D < 5.0: YEU\n- Nếu D < 3.5: KEM',
    inputFormat: 'Một số thực D nằm trong đoạn [0, 10] (hoặc tệp IF04.INP).',
    outputFormat: 'Ghi một chuỗi in hoa tương ứng với học lực (GIOI, KHA, TRUNG BINH, YEU hoặc KEM).',
    constraintsText: '0.0 ≤ D ≤ 10.0.',
    sampleInput: '7.5',
    sampleOutput: 'KHA',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    d = float(data[0])
    if d >= 8.0:
        print("GIOI")
    elif d >= 6.5:
        print("KHA")
    elif d >= 5.0:
        print("TRUNG BINH")
    elif d >= 3.5:
        print("YEU")
    else:
        print("KEM")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    double d;
    if (!(cin >> d)) return 0;
    if (d >= 8.0) cout << "GIOI\\n";
    else if (d >= 6.5) cout << "KHA\\n";
    else if (d >= 5.0) cout << "TRUNG BINH\\n";
    else if (d >= 3.5) cout << "YEU\\n";
    else cout << "KEM\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Sử dụng cấu trúc bậc thang if..elif..else kiểm tra từ ngưỡng cao nhất (8.0) xuống thấp nhất (3.5).
- Nhờ thứ tự giảm dần, khi đi xuống nhánh elif d >= 6.5 ta đã chắc chắn d < 8.0 mà không cần viết lại điều kiện chặn trên.

2. Các bước thực hiện
- Bước 1: Đọc số thực D (float ở Python, double ở C++).
- Bước 2: Lần lượt kiểm tra D >= 8.0, D >= 6.5, D >= 5.0, D >= 3.5 và nhánh cuối else.
- Bước 3: In chính xác chuỗi kết quả theo yêu cầu.

3. Minh họa trên ví dụ
- Với D = 7.5: kiểm tra 7.5 >= 8.0 (Sai) → kiểm tra 7.5 >= 6.5 (Đúng) → in KHA và dừng.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Trong C++ dùng double (không dùng float) để tránh sai số biểu diễn số thực, và chú ý đúng dấu cách trong chuỗi "TRUNG BINH".`,
    tests: [
      { orderIndex: 1, inputData: '7.5\n', expectedOutput: 'KHA', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '8.0\n', expectedOutput: 'GIOI', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '5.0\n', expectedOutput: 'TRUNG BINH', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '3.5\n', expectedOutput: 'YEU', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3.2\n', expectedOutput: 'KEM', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF05',
    themisCode: 'IF05',
    title: 'Bài 05: Phân loại tam giác với độ dài cạnh nguyên',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho ba số nguyên dương a, b, c là độ dài ba đoạn thẳng. Hãy cho biết ba đoạn thẳng này có lập thành một tam giác hay không và thuộc loại nào:\n- Nếu không lập thành tam giác: ghi KHONG\n- Nếu là tam giác đều: ghi DEU\n- Nếu là tam giác cân (không đều): ghi CAN\n- Nếu là tam giác vuông: ghi VUONG\n- Nếu là tam giác thường: ghi THUONG',
    inputFormat: 'Một dòng chứa 3 số nguyên dương a, b, c (hoặc tệp IF05.INP).',
    outputFormat: 'Ghi một trong năm từ: KHONG, DEU, CAN, VUONG, THUONG.',
    constraintsText: '1 ≤ a, b, c ≤ 10⁹ (chú ý chống tràn số 64-bit khi kiểm tra định lý Pytago).',
    sampleInput: '3 4 5',
    sampleOutput: 'VUONG',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 3:
    a, b, c = sorted([int(data[0]), int(data[1]), int(data[2])])
    if a <= 0 or a + b <= c:
        print("KHONG")
    elif a == c:
        print("DEU")
    elif a == b or b == c:
        print("CAN")
    elif a * a + b * b == c * c:
        print("VUONG")
    else:
        print("THUONG")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long s[3];
    if (!(cin >> s[0] >> s[1] >> s[2])) return 0;
    sort(s, s + 3);
    long long a = s[0], b = s[1], c = s[2];
    if (a <= 0 || a + b <= c) {
        cout << "KHONG\\n";
    } else if (a == c) {
        cout << "DEU\\n";
    } else if (a == b || b == c) {
        cout << "CAN\\n";
    } else if (a * a + b * b == c * c) {
        cout << "VUONG\\n";
    } else {
        cout << "THUONG\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Mẹo làm gọn cực hay trong thi HSG: sắp xếp 3 cạnh tăng dần thành a ≤ b ≤ c ngay từ đầu.
- Khi đã có a ≤ b ≤ c:
  + Điều kiện lập tam giác chỉ cần kiểm tra đúng 1 bất đẳng thức: a + b > c.
  + Tam giác đều khi và chỉ khi a == c.
  + Tam giác cân (với cạnh nguyên không thể vừa vuông vừa cân vì √2 là số vô tỉ) khi a == b hoặc b == c.
  + Tam giác vuông khi a² + b² == c².

2. Các bước thực hiện
- Bước 1: Đọc 3 cạnh và sắp xếp tăng dần a ≤ b ≤ c.
- Bước 2: Nếu a + b ≤ c in KHONG.
- Bước 3: Lần lượt kiểm tra a == c (DEU), a == b || b == c (CAN), a*a + b*b == c*c (VUONG), còn lại là THUONG.

3. Minh họa trên ví dụ
- Input 3 4 5 → đã tăng dần: 3 + 4 > 5 (là tam giác), không đều, không cân, 3² + 4² = 9 + 16 = 25 = 5² → in VUONG.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Với cạnh tới 10⁹, a² + b² lên tới 2×10¹⁸ — bắt buộc dùng kiểu long long trong C++ (vừa khít dưới giới hạn 9.22×10¹⁸).`,
    tests: [
      { orderIndex: 1, inputData: '3 4 5\n', expectedOutput: 'VUONG', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1 2 3\n', expectedOutput: 'KHONG', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '10 10 10\n', expectedOutput: 'DEU', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 8 5\n', expectedOutput: 'CAN', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '300000000 400000000 500000000\n', expectedOutput: 'VUONG', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF06',
    themisCode: 'IF06',
    title: 'Bài 06: Tính tiền điện sinh hoạt theo bậc thang',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Một hộ gia đình tiêu thụ K số điện (kWh) trong tháng. Tiền điện được tính theo 4 bậc lũy tiến như sau:\n- Bậc 1: từ số 1 đến số 50: 1.800 đồng/kWh.\n- Bậc 2: từ số 51 đến số 100: 2.000 đồng/kWh.\n- Bậc 3: từ số 101 đến số 200: 2.500 đồng/kWh.\n- Bậc 4: từ số 201 trở đi: 3.000 đồng/kWh.\n\nHãy tính tổng số tiền điện (đồng) mà hộ gia đình phải trả.',
    inputFormat: 'Một số nguyên không âm K là số kWh tiêu thụ (hoặc tệp IF06.INP).',
    outputFormat: 'Một số nguyên duy nhất là tổng số tiền phải trả (đồng).',
    constraintsText: '0 ≤ K ≤ 10⁶.',
    sampleInput: '150',
    sampleOutput: '315000',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    k = int(data[0])
    if k <= 50:
        tien = k * 1800
    elif k <= 100:
        tien = 50 * 1800 + (k - 50) * 2000
    elif k <= 200:
        tien = 50 * 1800 + 50 * 2000 + (k - 100) * 2500
    else:
        tien = 50 * 1800 + 50 * 2000 + 100 * 2500 + (k - 200) * 3000
    print(tien)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k;
    if (!(cin >> k)) return 0;
    long long tien = 0;
    if (k <= 50) {
        tien = k * 1800;
    } else if (k <= 100) {
        tien = 50 * 1800 + (k - 50) * 2000;
    } else if (k <= 200) {
        tien = 50 * 1800 + 50 * 2000 + (k - 100) * 2500;
    } else {
        tien = 50 * 1800 + 50 * 2000 + 100 * 2500 + (k - 200) * 3000;
    }
    cout << tien << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Giá điện tính theo từng bậc lũy tiến (chỉ phần vượt mới chịu giá cao hơn, không nhân toàn bộ K với đơn giá bậc cao nhất).
- Chia thành 4 nhánh rẽ nhánh theo giá trị K: ≤ 50, ≤ 100, ≤ 200 và > 200.

2. Các bước thực hiện
- Bước 1: Đọc K (kiểu long long để tránh tràn khi K = 10⁶ → tiền ≈ 3×10⁹ > int 32-bit!).
- Bước 2: Nếu K ≤ 50 → K × 1800.
- Bước 3: Nếu K ≤ 100 → 50 × 1800 + (K − 50) × 2000.
- Bước 4: Nếu K ≤ 200 → 50 × 1800 + 50 × 2000 + (K − 100) × 2500.
- Bước 5: Ngược lại → 50 × 1800 + 50 × 2000 + 100 × 2500 + (K − 200) × 3000.

3. Minh họa trên ví dụ
- Với K = 150 (nằm ở bậc 3):
  50×1800 + 50×2000 + (150−100)×2500 = 90.000 + 100.000 + 125.000 = 315.000.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Với K = 10⁶, tổng tiền gần 3 tỷ đồng — vượt quá giới hạn kiểu int 32-bit (2.14 tỷ), nên C++ bắt buộc dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '150\n', expectedOutput: '315000', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '40\n', expectedOutput: '72000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '80\n', expectedOutput: '150000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1000000\n', expectedOutput: '2999840000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF07',
    themisCode: 'IF07',
    title: 'Bài 07: Số ngày của một tháng trong năm',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên m (tháng) và y (năm). Hãy cho biết tháng m của năm y có bao nhiêu ngày. Nếu tháng m không hợp lệ (không nằm trong đoạn [1, 12]) thì ghi -1.',
    inputFormat: 'Một dòng chứa hai số nguyên m và y cách nhau dấu cách (hoặc tệp IF07.INP).',
    outputFormat: 'Một số nguyên duy nhất là số ngày của tháng đó, hoặc -1 nếu tháng không hợp lệ.',
    constraintsText: '-100 ≤ m ≤ 100; 1 ≤ y ≤ 10⁹.',
    sampleInput: '2 2024',
    sampleOutput: '29',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    m, y = int(data[0]), int(data[1])
    if m < 1 or m > 12:
        print(-1)
    elif m in (4, 6, 9, 11):
        print(30)
    elif m == 2:
        nhuan = (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0)
        print(29 if nhuan else 28)
    else:
        print(31)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m, y;
    if (!(cin >> m >> y)) return 0;
    if (m < 1 || m > 12) {
        cout << -1 << "\\n";
    } else if (m == 4 || m == 6 || m == 9 || m == 11) {
        cout << 30 << "\\n";
    } else if (m == 2) {
        bool nhuan = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
        cout << (nhuan ? 29 : 28) << "\\n";
    } else {
        cout << 31 << "\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Phân nhóm các tháng theo số ngày:
  + Tháng ngoài [1, 12] → không hợp lệ (-1).
  + Các tháng 4, 6, 9, 11 → có 30 ngày.
  + Tháng 2 → kiểm tra năm nhuận (29 ngày nếu nhuận, 28 ngày nếu không nhuận).
  + Các tháng còn lại (1, 3, 5, 7, 8, 10, 12) → có 31 ngày.

2. Các bước thực hiện
- Bước 1: Đọc m và y.
- Bước 2: Kiểm tra m < 1 hoặc m > 12 trước để loại đầu vào sai.
- Bước 3: Rẽ nhánh theo 3 nhóm tháng như trên và in số ngày.

3. Minh họa trên ví dụ
- Input: m = 2, y = 2024. Vì m = 2 và 2024 chia hết cho 4, không chia hết cho 100 nên là năm nhuận → 29 ngày.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Luôn kiểm tra tính hợp lệ m < 1 hoặc m > 12 ở nhánh đầu tiên để tránh nhánh else (31 ngày) nhận nhầm tháng 13 hoặc tháng 0.`,
    tests: [
      { orderIndex: 1, inputData: '2 2024\n', expectedOutput: '29', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '2 1900\n', expectedOutput: '28', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '4 2026\n', expectedOutput: '30', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '12 2025\n', expectedOutput: '31', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '13 2024\n', expectedOutput: '-1', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF08',
    themisCode: 'IF08',
    title: 'Bài 08: Giải và biện luận phương trình bậc nhất ax + b = 0',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên a và b. Hãy giải và biện luận phương trình bậc nhất ẩn thực x: ax + b = 0.\n- Nếu phương trình vô số nghiệm: ghi VSN\n- Nếu phương trình vô nghiệm: ghi VN\n- Nếu phương trình có nghiệm duy nhất: ghi giá trị nghiệm làm tròn đúng 2 chữ số thập phân.',
    inputFormat: 'Một dòng chứa hai số nguyên a và b (hoặc tệp IF08.INP).',
    outputFormat: 'Ghi VSN, VN hoặc giá trị nghiệm x với đúng 2 chữ số sau dấu phẩy thập phân.',
    constraintsText: '-10⁹ ≤ a, b ≤ 10⁹.',
    sampleInput: '2 -6',
    sampleOutput: '3.00',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    a, b = int(data[0]), int(data[1])
    if a == 0:
        print("VSN" if b == 0 else "VN")
    else:
        x = 0.0 if b == 0 else -b / a
        print(f"{x:.2f}")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    if (!(cin >> a >> b)) return 0;
    if (a == 0) {
        cout << (b == 0 ? "VSN" : "VN") << "\\n";
    } else {
        double x = (b == 0) ? 0.0 : -static_cast<double>(b) / a;
        cout << fixed << setprecision(2) << x << "\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Biện luận phương trình ax + b = 0 dựa theo hệ số a trước tiên để tránh lỗi chia cho 0:
  + Nếu a == 0 và b == 0 → phương trình 0x = 0 có vô số nghiệm (VSN).
  + Nếu a == 0 và b ≠ 0 → phương trình vô nghiệm (VN).
  + Nếu a ≠ 0 → nghiệm duy nhất x = -b / a.

2. Các bước thực hiện
- Bước 1: Đọc hai số nguyên a, b.
- Bước 2: Xử lý nhánh a == 0 (in VSN hoặc VN).
- Bước 3: Với a ≠ 0, nếu b == 0 đặt x = 0.0 (tránh in ra "-0.00" khi a > 0, b = 0), ngược lại tính x = -b / a dưới dạng số thực và in 2 chữ số thập phân.

3. Minh họa trên ví dụ
- Input: a = 2, b = -6 → a ≠ 0 → x = -(-6) / 2 = 3.0 → in "3.00".
- Input: a = 3, b = 0 → đặt x = 0.0 → in "0.00" (không bị lỗi "-0.00").

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Đây là lỗi rất hay gặp khi chấm Themis: (-0.0) / 3 cho ra "-0.00" khác "0.00"! Luôn kiểm tra b == 0 để gán thẳng x = 0.0.`,
    tests: [
      { orderIndex: 1, inputData: '2 -6\n', expectedOutput: '3.00', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0 0\n', expectedOutput: 'VSN', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '0 7\n', expectedOutput: 'VN', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '5 0\n', expectedOutput: '0.00', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '3 -10\n', expectedOutput: '3.33', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF09',
    themisCode: 'IF09',
    title: 'Bài 09: Độ dài phần giao của hai đoạn thẳng trên trục số',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Trên trục số cho hai đoạn thẳng đóng [a, b] và [c, d] (với a ≤ b và c ≤ d). Hãy tính độ dài của phần giao nhau giữa hai đoạn thẳng đó.\n\nNếu hai đoạn không có điểm chung nào, hãy ghi -1. (Nếu hai đoạn chỉ chạm nhau tại đúng một điểm thì độ dài phần giao bằng 0).',
    inputFormat: 'Một dòng chứa 4 số nguyên a, b, c, d cách nhau dấu cách (hoặc tệp IF09.INP).',
    outputFormat: 'Một số nguyên duy nhất là độ dài đoạn giao hoặc -1 nếu hai đoạn rời nhau.',
    constraintsText: '-10⁹ ≤ a ≤ b ≤ 10⁹; -10⁹ ≤ c ≤ d ≤ 10⁹.',
    sampleInput: '1 5 3 8',
    sampleOutput: '2',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 4:
    a, b, c, d = map(int, data[:4])
    left = max(a, c)
    right = min(b, d)
    if left > right:
        print(-1)
    else:
        print(right - left)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c, d;
    if (!(cin >> a >> b >> c >> d)) return 0;
    long long left = max(a, c);
    long long right = min(b, d);
    if (left > right) {
        cout << -1 << "\\n";
    } else {
        cout << (right - left) << "\\n";
    }
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Một điểm x thuộc cả [a, b] lẫn [c, d] khi và chỉ khi x ≥ a, x ≥ c và x ≤ b, x ≤ d.
- Tức là max(a, c) ≤ x ≤ min(b, d).
- Đặt L = max(a, c) và R = min(b, d): nếu L > R thì không tồn tại điểm chung (-1), ngược lại đoạn giao chính là [L, R] có độ dài R - L.

2. Các bước thực hiện
- Bước 1: Đọc 4 số nguyên a, b, c, d (kiểu long long để tính R - L không tràn int khi tọa độ từ -10⁹ đến 10⁹).
- Bước 2: Tính left = max(a, c) và right = min(b, d).
- Bước 3: Nếu left > right in -1; ngược lại in right - left.

3. Minh họa trên ví dụ
- Input: [1, 5] và [3, 8].
- left = max(1, 3) = 3; right = min(5, 8) = 5.
- Vì 3 ≤ 5 nên đoạn giao là [3, 5], độ dài 5 − 3 = 2.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Công thức max/min thay thế hoàn toàn 6 trường hợp chồng chéo lắt léo (đoạn này nằm trong đoạn kia, lệch trái, lệch phải, chạm đầu mút...).`,
    tests: [
      { orderIndex: 1, inputData: '1 5 3 8\n', expectedOutput: '2', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1 4 6 9\n', expectedOutput: '-1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '2 5 5 10\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '-10 10 -3 4\n', expectedOutput: '7', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '-1000000000 1000000000 -500000000 1000000000\n', expectedOutput: '1500000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'IF10',
    themisCode: 'IF10',
    title: 'Bài 10: Tìm ngày kế tiếp trên lịch dương',
    topicId: 'cau-lenh-if-then',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một ngày hợp lệ gồm ba số nguyên dương d (ngày), m (tháng), y (năm). Hãy tìm ngày kế tiếp ngay sau ngày (d, m, y) trên lịch dương.\n\nVí dụ: ngày kế tiếp của 28 2 2024 là 29 2 2024, còn của 31 12 2025 là 1 1 2026.',
    inputFormat: 'Một dòng chứa ba số nguyên dương d, m, y cách nhau dấu cách (hoặc tệp IF10.INP).',
    outputFormat: 'Ghi ba số nguyên d\' m\' y\' cách nhau một dấu cách biểu diễn ngày kế tiếp.',
    constraintsText: 'Ngày (d, m, y) luôn hợp lệ; 1 ≤ y ≤ 10⁹.',
    sampleInput: '28 2 2024',
    sampleOutput: '29 2 2024',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 3:
    d, m, y = int(data[0]), int(data[1]), int(data[2])
    nhuan = (y % 400 == 0) or (y % 4 == 0 and y % 100 != 0)
    if m in (4, 6, 9, 11):
        max_day = 30
    elif m == 2:
        max_day = 29 if nhuan else 28
    else:
        max_day = 31

    if d < max_day:
        d += 1
    else:
        d = 1
        if m < 12:
            m += 1
        else:
            m = 1
            y += 1
    print(d, m, y)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long d, m, y;
    if (!(cin >> d >> m >> y)) return 0;
    bool nhuan = (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
    int maxDay = 31;
    if (m == 4 || m == 6 || m == 9 || m == 11) maxDay = 30;
    else if (m == 2) maxDay = nhuan ? 29 : 28;

    if (d < maxDay) {
        d++;
    } else {
        d = 1;
        if (m < 12) {
            m++;
        } else {
            m = 1;
            y++;
        }
    }
    cout << d << " " << m << " " << y << "\\n";
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Xác định trước số ngày tối đa maxDay của tháng m trong năm y (kể cả quy tắc năm nhuận cho tháng 2).
- Khi đã có maxDay, bài toán tăng ngày trở nên cực kỳ rõ ràng:
  + Nếu d < maxDay: chỉ tăng d thêm 1.
  + Nếu d == maxDay (cuối tháng): đặt lại d = 1 và tăng tháng; nếu đang ở tháng 12 thì đặt m = 1 và tăng năm y thêm 1.

2. Các bước thực hiện
- Bước 1: Đọc d, m, y và tính biến logic năm nhuận.
- Bước 2: Xác định maxDay theo m (30, 29/28, hoặc 31).
- Bước 3: Cập nhật d, m, y theo 3 tình huống (trong tháng, cuối tháng, cuối năm) rồi in kết quả.

3. Minh họa trên ví dụ
- Input: 28 2 2024. Năm 2024 nhuận → maxDay = 29. Vì 28 < 29 nên d = 29 → in "29 2 2024".
- Với 28 2 2023: maxDay = 28, d == maxDay nên d = 1, m = 3 → in "1 3 2023".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Độ phức tạp: Thời gian O(1), bộ nhớ O(1).
- Lưu ý: Đừng quên trường hợp 29/2 của năm nhuận chia hết cho 400 (như 2000) và chuyển giao năm mới 31/12.`,
    tests: [
      { orderIndex: 1, inputData: '28 2 2024\n', expectedOutput: '29 2 2024', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '28 2 2023\n', expectedOutput: '1 3 2023', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '30 4 2025\n', expectedOutput: '1 5 2025', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '31 12 2025\n', expectedOutput: '1 1 2026', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '29 2 2000\n', expectedOutput: '1 3 2000', isSample: false, weight: 1 },
    ],
  },
];
