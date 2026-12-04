import type { SeedProblem } from './seedCatalog';

export const SO_LON_PROBLEMS: SeedProblem[] = [
  {
    id: 'SL01',
    themisCode: 'SL01',
    title: 'Bài 01: So sánh hai số nguyên lớn',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên không âm A và B có thể có tới 10⁵ chữ số (có thể chứa chữ số 0 vô nghĩa ở đầu). Hãy so sánh A và B, in ra "<" nếu A < B, ">" nếu A > B, và "=" nếu A = B.',
    inputFormat: 'Dòng 1: số nguyên không âm A.\nDòng 2: số nguyên không âm B (hoặc tệp SL01.INP).',
    outputFormat: 'Một ký tự duy nhất: "<", ">" hoặc "=".',
    constraintsText: '1 ≤ số chữ số của A, B ≤ 10⁵.',
    sampleInput: '0012345678901234567890123\n9999999999999999999999',
    sampleOutput: '>',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    a = data[0].lstrip('0') or '0'
    b = data[1].lstrip('0') or '0'
    if len(a) != len(b):
        print('<' if len(a) < len(b) else '>')
    elif a == b:
        print('=')
    else:
        print('<' if a < b else '>')
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

string trimZero(const string& s) {
    size_t pos = s.find_first_not_of('0');
    return (pos == string::npos) ? "0" : s.substr(pos);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    if (!(cin >> a >> b)) return 0;
    a = trimZero(a);
    b = trimZero(b);
    if (a.size() != b.size()) cout << (a.size() < b.size() ? '<' : '>') << '\\n';
    else if (a == b) cout << "=\\n";
    else cout << (a < b ? '<' : '>') << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Xóa toàn bộ chữ số 0 vô nghĩa ở đầu mỗi xâu (nếu toàn số 0 thì giữ lại "0").
- Số nào có nhiều chữ số hơn thì lớn hơn; nếu bằng số chữ số thì so sánh trực tiếp theo thứ tự từ điển.

2. Các bước thực hiện
- Bước 1: Chuẩn hóa xâu A và B bằng cách bỏ chữ số 0 đầu.
- Bước 2: So sánh độ dài trước, bằng độ dài mới so sánh xâu.

3. Minh họa trên ví dụ
- "0012345678901234567890123" → 23 chữ số; "9999999999999999999999" → 22 chữ số → 23 > 22 nên in '>'.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|A| + |B|), Bộ nhớ: O(|A| + |B|).
- Lưu ý: Không chuyển sang int trong Python vì với 10⁵ chữ số sẽ vừa chậm vừa vướng giới hạn int_max_str_digits.`,
    tests: [
      { orderIndex: 1, inputData: '0012345678901234567890123\n9999999999999999999999\n', expectedOutput: '>', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0000\n0\n', expectedOutput: '=', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '12345678901234567890\n12345678901234567891\n', expectedOutput: '<', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '00999\n1000\n', expectedOutput: '<', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '50000000000000000000000\n00050000000000000000000000\n', expectedOutput: '=', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL02',
    themisCode: 'SL02',
    title: 'Bài 02: Tổng chữ số và kiểm tra chia hết cho 9 của số lớn',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho một số nguyên dương N cực lớn có thể chứa tới 10⁵ chữ số. Hãy tính tổng các chữ số của N và cho biết N có chia hết cho 9 hay không.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên dương N (hoặc tệp SL02.INP).',
    outputFormat: 'Dòng 1: tổng các chữ số của N.\nDòng 2: YES nếu N chia hết cho 9, ngược lại NO.',
    constraintsText: '1 ≤ số chữ số của N ≤ 10⁵.',
    sampleInput: '123456789012345678',
    sampleOutput: '81\nYES',
    solutionPython: `import sys

s = sys.stdin.read().strip()
if s:
    total = sum(ord(ch) - 48 for ch in s)
    print(total)
    print("YES" if total % 9 == 0 else "NO")
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    long long total = 0;
    for (char ch : s) total += (ch - '0');
    cout << total << '\\n';
    cout << (total % 9 == 0 ? "YES" : "NO") << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Đọc số N dưới dạng xâu ký tự và cộng giá trị số (ch - '0') của từng ký tự.
- Một số chia hết cho 9 khi và chỉ khi tổng các chữ số của nó chia hết cho 9.

2. Các bước thực hiện
- Bước 1: Đọc xâu s.
- Bước 2: Duyệt từng ký tự cộng (ch - '0') vào total, in total và kiểm tra total % 9 == 0.

3. Minh họa trên ví dụ
- Tổng các chữ số của 123456789012345678 là 45 + 36 = 81; 81 chia hết cho 9 → YES.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|N|), Bộ nhớ: O(|N|).`,
    tests: [
      { orderIndex: 1, inputData: '123456789012345678\n', expectedOutput: '81\nYES', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '99999999999999999999\n', expectedOutput: '180\nYES', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '100000000000000000000001\n', expectedOutput: '2\nNO', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '9\n', expectedOutput: '9\nYES', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '1234567891\n', expectedOutput: '46\nNO', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL03',
    themisCode: 'SL03',
    title: 'Bài 03: Cộng hai số nguyên dương rất lớn',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên không âm A và B có thể chứa tới 10⁴ chữ số (không có chữ số 0 vô nghĩa ở đầu). Hãy tính tổng chính xác A + B.',
    inputFormat: 'Dòng 1: số A.\nDòng 2: số B (hoặc tệp SL03.INP).',
    outputFormat: 'Một dòng duy nhất ghi giá trị chính xác của A + B.',
    constraintsText: '1 ≤ số chữ số của A, B ≤ 10⁴.',
    sampleInput: '999999999999999999999999\n123456789012345678901234',
    sampleOutput: '1123456789012345678901233',
    solutionPython: `import sys
sys.set_int_max_str_digits(0)

data = sys.stdin.read().split()
if len(data) >= 2:
    print(int(data[0]) + int(data[1]))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

string addBig(const string& a, const string& b) {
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
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    if (!(cin >> a >> b)) return 0;
    cout << addBig(a, b) << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Đặt tính cộng hai xâu từ phải sang trái với biến nhớ carry = 0.
- Ở mỗi cột: tổng s = carry + digit(a) + digit(b); ghi (s % 10), cập nhật carry = s / 10; cuối cùng đảo ngược xâu kết quả.

2. Các bước thực hiện
- Bước 1: Dùng hai chỉ số i = |a| - 1, j = |b| - 1 và carry = 0.
- Bước 2: Lặp while (i >= 0 || j >= 0 || carry) rồi đảo ngược chuỗi res.

3. Minh họa trên ví dụ
- 999...9 + 123...4 sinh ra biến nhớ lan hết sang trái tạo thêm 1 chữ số '1' ở đầu.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(max(|A|, |B|)), Bộ nhớ: O(max(|A|, |B|)).
- Lưu ý Python 3.11+: Gọi sys.set_int_max_str_digits(0) để không bị báo lỗi khi số vượt 4300 chữ số.`,
    tests: [
      { orderIndex: 1, inputData: '999999999999999999999999\n123456789012345678901234\n', expectedOutput: '1123456789012345678901233', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '999999999999999999999999999999\n1\n', expectedOutput: '1000000000000000000000000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '12345\n98765432109876543210\n', expectedOutput: '98765432109876555555', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '555555555555555555555\n444444444444444444445\n', expectedOutput: '1000000000000000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL04',
    themisCode: 'SL04',
    title: 'Bài 04: Hiệu hai số nguyên lớn (A - B)',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên không âm A và B có thể có tới 10⁴ chữ số. Hãy tính chính xác giá trị A - B (nếu A < B thì in dấu "-" đứng trước kết quả).',
    inputFormat: 'Dòng 1: số A.\nDòng 2: số B (hoặc tệp SL04.INP).',
    outputFormat: 'Một dòng duy nhất ghi giá trị chính xác của A - B.',
    constraintsText: '1 ≤ số chữ số của A, B ≤ 10⁴.',
    sampleInput: '1000000000000000000000\n1000000000000000000005',
    sampleOutput: '-5',
    solutionPython: `import sys
sys.set_int_max_str_digits(0)

data = sys.stdin.read().split()
if len(data) >= 2:
    print(int(data[0]) - int(data[1]))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

bool isSmaller(const string& a, const string& b) {
    if (a.size() != b.size()) return a.size() < b.size();
    return a < b;
}

string subNonNeg(const string& a, const string& b) {
    string res;
    int i = (int)a.size() - 1, j = (int)b.size() - 1, borrow = 0;
    while (i >= 0) {
        int d = (a[i--] - '0') - (j >= 0 ? b[j--] - '0' : 0) - borrow;
        if (d < 0) { d += 10; borrow = 1; }
        else borrow = 0;
        res.push_back(char('0' + d));
    }
    while (res.size() > 1 && res.back() == '0') res.pop_back();
    reverse(res.begin(), res.end());
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    if (!(cin >> a >> b)) return 0;
    if (a == b) cout << "0\\n";
    else if (isSmaller(a, b)) cout << '-' << subNonNeg(b, a) << '\\n';
    else cout << subNonNeg(a, b) << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- So sánh hai số lớn A và B trước: nếu A < B thì hoán đổi tính (B - A) rồi thêm dấu '-' ở đầu.
- Khi đã chắc chắn số bị trừ ≥ số trừ, thực hiện trừ từng chữ số từ phải sang trái với biến mượn borrow, cuối cùng bỏ các chữ số 0 thừa ở đầu.

2. Các bước thực hiện
- Bước 1: Kiểm tra A == B (in 0) hoặc A < B (đặt dấu trừ và tính B - A).
- Bước 2: Trừ từng hàng với borrow; pop các ký tự '0' ở cuối xâu res trước khi reverse.

3. Minh họa trên ví dụ
- 10²¹ < 10²¹ + 5 nên tính (10²¹ + 5) - 10²¹ = "5" và gắn dấu '-' thành "-5".

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(max(|A|, |B|)), Bộ nhớ: O(max(|A|, |B|)).
- Lưu ý: Phải giữ lại điều kiện res.size() > 1 khi xóa số 0 thừa để hiệu bằng 0 không bị xóa thành rỗng.`,
    tests: [
      { orderIndex: 1, inputData: '1000000000000000000000\n1000000000000000000005\n', expectedOutput: '-5', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1000000000000000000000\n1\n', expectedOutput: '999999999999999999999', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '98765432109876543210\n98765432109876543210\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '50\n1000000000000000000050\n', expectedOutput: '-1000000000000000000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '12345678901234567890\n9876543210987654321\n', expectedOutput: '2469135690246913569', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL05',
    themisCode: 'SL05',
    title: 'Bài 05: Nhân số nguyên lớn với một số nguyên K',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'co_ban',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm rất lớn A (tới 10⁴ chữ số) và số nguyên không âm K (0 ≤ K ≤ 10⁹). Hãy tính chính xác tích A × K.',
    inputFormat: 'Dòng 1: số nguyên lớn A.\nDòng 2: số nguyên K (hoặc tệp SL05.INP).',
    outputFormat: 'Một dòng duy nhất ghi tích A × K.',
    constraintsText: '1 ≤ số chữ số của A ≤ 10⁴; 0 ≤ K ≤ 10⁹.',
    sampleInput: '12345678901234567890\n9',
    sampleOutput: '111111110111111111010',
    solutionPython: `import sys
sys.set_int_max_str_digits(0)

data = sys.stdin.read().split()
if len(data) >= 2:
    print(int(data[0]) * int(data[1]))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a;
    long long k;
    if (!(cin >> a >> k)) return 0;
    if (k == 0 || a == "0") {
        cout << "0\\n";
        return 0;
    }
    string res;
    long long carry = 0;
    for (int i = (int)a.size() - 1; i >= 0; i--) {
        long long prod = (a[i] - '0') * k + carry;
        res.push_back(char('0' + prod % 10));
        carry = prod / 10;
    }
    while (carry > 0) {
        res.push_back(char('0' + carry % 10));
        carry /= 10;
    }
    reverse(res.begin(), res.end());
    cout << res << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nhân lần lượt từng chữ số của A (từ phải sang trái) với K rồi cộng biến nhớ carry.
- Ghi (prod % 10) và giữ carry = prod / 10. Hết xâu A, tiếp tục tách từng chữ số còn lại của carry rồi đảo ngược.

2. Các bước thực hiện
- Bước 1: Kiểm tra trường hợp biên K == 0 hoặc A == "0" để in "0" ngay.
- Bước 2: Dùng long long cho prod và carry (vì 9 × 10⁹ vượt int 32-bit!).

3. Minh họa trên ví dụ
- Nhân từng chữ số với 9 từ phải sang trái thu được 111111110111111111010.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|A|), Bộ nhớ: O(|A|).
- Lưu ý C++: Bắt buộc dùng long long cho k, prod, carry để tránh tràn int khi K ≤ 10⁹.`,
    tests: [
      { orderIndex: 1, inputData: '12345678901234567890\n9\n', expectedOutput: '111111110111111111010', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '99999999999999999999\n0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '100000000000000000000\n1000000000\n', expectedOutput: '100000000000000000000000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '9876543210987654321\n12345\n', expectedOutput: '121925925939642592592745', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '0\n123456\n', expectedOutput: '0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL06',
    themisCode: 'SL06',
    title: 'Bài 06: Tính số dư của số nguyên lớn A chia cho M',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm rất lớn A (có thể lên tới 10⁵ chữ số) và số nguyên dương M (1 ≤ M ≤ 10⁹). Hãy tính số dư của A khi chia cho M.',
    inputFormat: 'Dòng 1: số nguyên lớn A.\nDòng 2: số nguyên dương M (hoặc tệp SL06.INP).',
    outputFormat: 'Một số nguyên là A mod M.',
    constraintsText: '1 ≤ số chữ số của A ≤ 10⁵; 1 ≤ M ≤ 10⁹.',
    sampleInput: '123456789012345678901234567890\n97',
    sampleOutput: '52',
    solutionPython: `import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    s = data[0]
    m = int(data[1])
    rem = 0
    for ch in s:
        rem = (rem * 10 + (ord(ch) - 48)) % m
    print(rem)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    long long m;
    if (!(cin >> s >> m)) return 0;
    long long rem = 0;
    for (char ch : s) {
        rem = (rem * 10 + (ch - '0')) % m;
    }
    cout << rem << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Mô phỏng phép chia viết tay từ trái sang phải theo lược đồ Horner:
  Nếu phần đầu có số dư rem, thêm chữ số d ở cuối thì số dư mới là (rem × 10 + d) mod M.

2. Các bước thực hiện
- Bước 1: Khởi tạo rem = 0.
- Bước 2: Duyệt từng ký tự ch trong xâu A: rem = (rem * 10 + (ch - '0')) % M.

3. Minh họa trên ví dụ
- Với mỗi chữ số của A, rem luôn nhỏ hơn 97 nên không bao giờ tràn số → cuối cùng thu được 52.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|A|), Bộ nhớ: O(|A|).
- Lưu ý C++: rem * 10 có thể đạt 10¹⁰ (vượt int) nên rem và M bắt buộc dùng long long.`,
    tests: [
      { orderIndex: 1, inputData: '123456789012345678901234567890\n97\n', expectedOutput: '52', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '1000000000000000000000000\n1000000007\n', expectedOutput: '49000000', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '999999999999999999999999999\n9\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '123456789\n1\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '0\n123456789\n', expectedOutput: '0', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL07',
    themisCode: 'SL07',
    title: 'Bài 07: Tính N giai thừa chính xác (N ≤ 1000)',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên không âm N (0 ≤ N ≤ 1000). Hãy tính giá trị chính xác của N! (với 0! = 1). Lưu ý: 1000! có tới 2568 chữ số, vượt xa kiểu 64-bit.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên không âm N (hoặc tệp SL07.INP).',
    outputFormat: 'Một dòng duy nhất ghi giá trị chính xác của N!.',
    constraintsText: '0 ≤ N ≤ 1000.',
    sampleInput: '25',
    sampleOutput: '15511210043330985984000000',
    solutionPython: `import math
import sys
sys.set_int_max_str_digits(0)

data = sys.stdin.read().split()
if data:
    print(math.factorial(int(data[0])))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    const int BASE = 10000;
    vector<int> a(1, 1);
    for (int k = 2; k <= n; k++) {
        int carry = 0;
        for (size_t i = 0; i < a.size(); i++) {
            long long cur = 1LL * a[i] * k + carry;
            a[i] = (int)(cur % BASE);
            carry = (int)(cur / BASE);
        }
        while (carry > 0) {
            a.push_back(carry % BASE);
            carry /= BASE;
        }
    }
    cout << a.back();
    for (int i = (int)a.size() - 2; i >= 0; i--) {
        cout << setw(4) << setfill('0') << a[i];
    }
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Nhân số lớn lần lượt với k = 2, 3, ..., N.
- Để tăng tốc gấp 4 lần trong C++, lưu mỗi phần tử vector theo hệ cơ số BASE = 10000 (mỗi ô giữ 4 chữ số thập phân) rồi in các ô sau ô đầu đủ 4 chữ số bằng setw(4) << setfill('0').

2. Các bước thực hiện
- Bước 1: Khởi tạo số lớn bằng 1.
- Bước 2: Lặp k = 2..N nhân số lớn với k và đẩy biến nhớ carry lên các hàng cao hơn.
- Bước 3: In ngược từ hàng cao nhất xuống hàng thấp nhất.

3. Minh họa trên ví dụ
- 25! = 15511210043330985984000000 (26 chữ số).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N × số chữ số) ≈ 6×10⁵ phép tính với BASE = 10000, chạy dưới 0.01s!
- Lưu ý: Khi in các khối phía sau khối đầu tiên bắt buộc phải chèn đủ số 0 ở đầu (ví dụ khối 5 phải in "0005").`,
    tests: [
      { orderIndex: 1, inputData: '25\n', expectedOutput: '15511210043330985984000000', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '30\n', expectedOutput: '265252859812191058636308480000000', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '50\n', expectedOutput: '30414093201713378043612608166064768844377641568960512000000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL08',
    themisCode: 'SL08',
    title: 'Bài 08: Số Fibonacci thứ N chính xác (N ≤ 1000)',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'trung_cap',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Dãy Fibonacci được định nghĩa: F₀ = 0, F₁ = 1 và Fₙ = Fₙ₋₁ + Fₙ₋₂ với mọi n ≥ 2. Cho số nguyên không âm N (0 ≤ N ≤ 1000), hãy in ra giá trị chính xác của Fₙ.',
    inputFormat: 'Một dòng duy nhất chứa số nguyên không âm N (hoặc tệp SL08.INP).',
    outputFormat: 'Một dòng duy nhất ghi giá trị chính xác của Fₙ.',
    constraintsText: '0 ≤ N ≤ 1000.',
    sampleInput: '100',
    sampleOutput: '354224848179261915075',
    solutionPython: `import sys

data = sys.stdin.read().split()
if data:
    n = int(data[0])
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    print(a)
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

string addBig(const string& a, const string& b) {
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
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    string a = "0", b = "1";
    for (int i = 0; i < n; i++) {
        string c = addBig(a, b);
        a = move(b);
        b = move(c);
    }
    cout << a << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Lưu hai số Fibonacci liên tiếp bằng hai biến số lớn a = F(i), b = F(i + 1) và lặp N bước cập nhật (a, b) = (b, a + b).

2. Các bước thực hiện
- Bước 1: Khởi tạo a = "0", b = "1".
- Bước 2: Lặp N lần: tính c = addBig(a, b), rồi gán a = b, b = c. Cuối cùng in a.

3. Minh họa trên ví dụ
- F₁₀₀ = 354224848179261915075 (21 chữ số, đã vượt quá long long từ F₉₃).

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(N²), Bộ nhớ: O(N). Với N = 1000, F₁₀₀₀ chỉ có 209 chữ số nên chạy dưới 0.01s.`,
    tests: [
      { orderIndex: 1, inputData: '100\n', expectedOutput: '354224848179261915075', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '93\n', expectedOutput: '12200160415121876738', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '200\n', expectedOutput: '280571172992510140037611932413038677189525', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL09',
    themisCode: 'SL09',
    title: 'Bài 09: Nhân hai số nguyên rất lớn',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho hai số nguyên không âm rất lớn A và B, mỗi số có tối đa 1000 chữ số. Hãy tính chính xác tích A × B.',
    inputFormat: 'Dòng 1: số A.\nDòng 2: số B (hoặc tệp SL09.INP).',
    outputFormat: 'Một dòng duy nhất ghi giá trị chính xác của A × B.',
    constraintsText: '1 ≤ số chữ số của A, B ≤ 1000.',
    sampleInput: '12345678901234567890\n98765432109876543210',
    sampleOutput: '1219326311370217952237463801111263526900',
    solutionPython: `import sys
sys.set_int_max_str_digits(0)

data = sys.stdin.read().split()
if len(data) >= 2:
    print(int(data[0]) * int(data[1]))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    if (!(cin >> a >> b)) return 0;
    int n = (int)a.size(), m = (int)b.size();
    vector<int> prod(n + m, 0);
    for (int i = n - 1; i >= 0; i--) {
        int da = a[i] - '0';
        for (int j = m - 1; j >= 0; j--) {
            prod[i + j + 1] += da * (b[j] - '0');
        }
    }
    for (int k = n + m - 1; k > 0; k--) {
        prod[k - 1] += prod[k] / 10;
        prod[k] %= 10;
    }
    int idx = 0;
    while (idx < n + m - 1 && prod[idx] == 0) idx++;
    for (int k = idx; k < n + m; k++) cout << prod[k];
    cout << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Tích của số có n chữ số và số có m chữ số có tối đa n + m chữ số.
- Chữ số thứ i của A nhân với chữ số thứ j của B đóng góp đúng vào vị trí (i + j + 1) của mảng prod[0..n+m-1].
- Sau khi cộng dồn mọi tích đơn lẻ, chỉ cần quét dồn biến nhớ một lần từ phải sang trái!

2. Các bước thực hiện
- Bước 1: Tạo mảng prod[0..n+m-1] = 0; lặp i, j cộng prod[i+j+1] += (a[i]-'0')*(b[j]-'0').
- Bước 2: Dồn nhớ từ cuối về đầu, bỏ các chữ số 0 thừa ở đầu rồi in.

3. Minh họa trên ví dụ
- Cách cài mảng prod trong C++ chỉ dài ~15 dòng, tránh được hàng nghìn phép nối chuỗi và chạy O(n×m) siêu nhanh.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|A| × |B|) ≤ 10⁶ bước, Bộ nhớ: O(|A| + |B|).
- Lưu ý: Tối đa mỗi ô prod[k] chứa 1000 × 81 = 81000, hoàn toàn nằm gọn trong kiểu int!`,
    tests: [
      { orderIndex: 1, inputData: '12345678901234567890\n98765432109876543210\n', expectedOutput: '1219326311370217952237463801111263526900', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '0\n99999999999999999999\n', expectedOutput: '0', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '99999999999999999999\n99999999999999999999\n', expectedOutput: '9999999999999999999800000000000000000001', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1111111111\n1111111111\n', expectedOutput: '1234567900987654321', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '10000000000000000000\n10000000000000000000\n', expectedOutput: '100000000000000000000000000000000000000', isSample: false, weight: 1 },
    ],
  },
  {
    id: 'SL10',
    themisCode: 'SL10',
    title: 'Bài 10: Tìm ƯCLN của số nguyên lớn A và số nguyên B',
    topicId: 'chuyen-de-so-lon',
    examId: '',
    difficulty: 'nang_cao',
    maxScore: 10.0,
    timeLimitMs: 1000,
    memoryLimitMb: 256,
    statement:
      'Cho số nguyên dương rất lớn A (có thể chứa tới 10⁵ chữ số) và số nguyên dương B (1 ≤ B ≤ 10¹²). Hãy tìm Ước chung lớn nhất (ƯCLN) của A và B.',
    inputFormat: 'Dòng 1: số nguyên dương lớn A.\nDòng 2: số nguyên dương B (hoặc tệp SL10.INP).',
    outputFormat: 'Một số nguyên là ƯCLN(A, B).',
    constraintsText: '1 ≤ số chữ số của A ≤ 10⁵; 1 ≤ B ≤ 10¹².',
    sampleInput: '123456789012345678901234567890\n36',
    sampleOutput: '18',
    solutionPython: `import math
import sys

data = sys.stdin.read().split()
if len(data) >= 2:
    s = data[0]
    b = int(data[1])
    rem = 0
    for ch in s:
        rem = (rem * 10 + (ord(ch) - 48)) % b
    print(math.gcd(b, rem))
`,
    solutionCpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    long long b;
    if (!(cin >> s >> b)) return 0;
    long long rem = 0;
    for (char ch : s) {
        rem = (long long)(((__int128)rem * 10 + (ch - '0')) % b);
    }
    cout << gcd(b, rem) << '\\n';
    return 0;
}
`,
    solutionExplanation: `1. Ý tưởng thuật toán
- Theo định lý Euclid: ƯCLN(A, B) = ƯCLN(B, A mod B).
- Do đó ta chỉ cần thu gọn số lớn A thành số dư rem = A mod B (≤ 10¹²) bằng lược đồ Horner trong O(|A|), rồi gọi hàm gcd(B, rem)!

2. Các bước thực hiện
- Bước 1: Duyệt từng chữ số của A để tính rem = A mod B.
- Bước 2: In kết quả gcd(B, rem).

3. Minh họa trên ví dụ
- A mod 36 = 18 → gcd(36, 18) = 18.

4. Độ phức tạp & Lưu ý tránh mất điểm
- Thời gian: O(|A| + log B), Bộ nhớ: O(|A|).
- Lưu ý C++: Vì B ≤ 10¹² nên rem * 10 ≤ 10¹³ (vẫn vừa long long, nhưng dùng __int128 an toàn tuyệt đối cho mọi B ≤ 10¹⁸).`,
    tests: [
      { orderIndex: 1, inputData: '123456789012345678901234567890\n36\n', expectedOutput: '18', isSample: true, weight: 1 },
      { orderIndex: 2, inputData: '999999999999999999999999999999\n111111\n', expectedOutput: '111111', isSample: false, weight: 1 },
      { orderIndex: 3, inputData: '1000000000000000000000000000000\n1000000000000\n', expectedOutput: '1000000000000', isSample: false, weight: 1 },
      { orderIndex: 4, inputData: '1000000000000000000000000000001\n999999999989\n', expectedOutput: '1', isSample: false, weight: 1 },
      { orderIndex: 5, inputData: '24680246802468024680\n40\n', expectedOutput: '40', isSample: false, weight: 1 },
    ],
  },
];
