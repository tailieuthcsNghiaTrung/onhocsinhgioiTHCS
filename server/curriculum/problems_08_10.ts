import { buildTopicProblems, type CurriculumProblem } from './types.ts';

export const PROBLEMS_08_10: CurriculumProblem[] = [
  // =========================================================================
  // 8. CHUYÊN ĐỀ DUYỆT QUAY LUI (QL01 -> QL10)
  // =========================================================================
  ...buildTopicProblems('lt-duyet-quay-lui', [
    {
      code: 'QL01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Liệt kê xâu nhị phân độ dài N không có hai số 1 liên tiếp',
      statement:
        'Cho số nguyên dương N (1 ≤ N ≤ 12). Hãy dùng quay lui liệt kê tất cả các xâu nhị phân độ dài N không chứa hai ký tự "1" đứng cạnh nhau, theo thứ tự từ điển tăng dần.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Mỗi dòng in một xâu nhị phân hợp lệ theo thứ tự từ điển.',
      constraints: '1 ≤ N ≤ 12.',
      tests: [
        ['3', '000\n001\n010\n100\n101'],
        ['1', '0\n1'],
        ['2', '00\n01\n10'],
        ['4', '0000\n0001\n0010\n0100\n0101\n1000\n1001\n1010'],
        ['5', '00000\n00001\n00010\n00100\n00101\n01000\n01001\n01010\n10000\n10001\n10010\n10100\n10101'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n;
string cur;
void Try(int i) {
    if (i == n) { cout << cur << '\\n'; return; }
    cur.push_back('0');
    Try(i + 1);
    cur.pop_back();
    if (cur.empty() || cur.back() != '1') {
        cur.push_back('1');
        Try(i + 1);
        cur.pop_back();
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n;
    Try(0);
    return 0;
}`,
      py: `n = int(input())
cur = []
out = []
def solve(i):
    if i == n:
        out.append("".join(cur))
        return
    cur.append('0')
    solve(i + 1)
    cur.pop()
    if not cur or cur[-1] != '1':
        cur.append('1')
        solve(i + 1)
        cur.pop()
solve(0)
print("\\n".join(out))`,
      idea: 'Tại mỗi vị trí i, luôn thử đặt ký tự "0" trước rồi mới thử "1" (để tự động sinh theo thứ tự từ điển). Nhánh đặt "1" chỉ được phép thực hiện nếu ký tự ngay trước đó khác "1".',
      steps: 'Bước 1: Điều kiện dừng: i == N thì in xâu cur.\nBước 2: Đẩy "0" vào cur, gọi Try(i+1), pop ra.\nBước 3: Nếu cur rỗng hoặc ký tự cuối ≠ "1": đẩy "1", gọi Try(i+1), pop ra.',
      trace: 'Với N = 3: các nhánh hợp lệ theo thứ tự là 000, 001, 010, 100, 101 (5 xâu = Fibonacci(5)).',
      complexity: 'Số nghiệm là F(N+2) ≤ 377 với N = 12 → chạy tức thì.',
    },
    {
      code: 'QL02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Sinh tất cả tổ hợp chập K của 1..N',
      statement: 'Cho hai số nguyên dương N và K (1 ≤ K ≤ N ≤ 12). Dùng quay lui liệt kê tất cả các tổ hợp chập K của tập {1, 2, ..., N} theo thứ tự từ điển tăng dần.',
      inputFormat: 'Một dòng chứa hai số nguyên dương N và K.',
      outputFormat: 'Mỗi dòng in K số nguyên tăng dần cách nhau bởi dấu cách.',
      constraints: '1 ≤ K ≤ N ≤ 12.',
      tests: [
        ['4 2', '1 2\n1 3\n1 4\n2 3\n2 4\n3 4'],
        ['3 3', '1 2 3'],
        ['3 1', '1\n2\n3'],
        ['5 3', '1 2 3\n1 2 4\n1 2 5\n1 3 4\n1 3 5\n1 4 5\n2 3 4\n2 3 5\n2 4 5\n3 4 5'],
        ['4 4', '1 2 3 4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n, k;
vector<int> cur;
void Try(int start) {
    if ((int)cur.size() == k) {
        for (int i = 0; i < k; i++) cout << (i ? " " : "") << cur[i];
        cout << '\\n';
        return;
    }
    int need = k - (int)cur.size();
    for (int v = start; v <= n - need + 1; v++) {
        cur.push_back(v);
        Try(v + 1);
        cur.pop_back();
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n >> k;
    Try(1);
    return 0;
}`,
      py: `n, k = map(int, input().split())
cur = []
out = []
def solve(start):
    if len(cur) == k:
        out.append(" ".join(map(str, cur)))
        return
    need = k - len(cur)
    for v in range(start, n - need + 2):
        cur.append(v)
        solve(v + 1)
        cur.pop()
solve(1)
print("\\n".join(out))`,
      idea: 'Truyền tham số start là giá trị nhỏ nhất được phép chọn tiếp theo để các phần tử trong tổ hợp luôn tăng dần. Cắt cận trên tại n - need + 1 để không duyệt nhánh thiếu phần tử.',
      steps: 'Bước 1: Nếu cur đủ K phần tử thì in ra.\nBước 2: Tính need = K - len(cur), duyệt v từ start đến n - need + 1.\nBước 3: Chọn v, gọi đệ quy Try(v + 1), sau đó pop v.',
      trace: 'Với N=4, K=2: sinh ra 6 tổ hợp (1,2), (1,3), (1,4), (2,3), (2,4), (3,4).',
      complexity: 'O(K × C(N, K)).',
    },
    {
      code: 'QL03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Sinh tất cả hoán vị của 1..N',
      statement: 'Cho số nguyên dương N (1 ≤ N ≤ 8). Dùng quay lui liệt kê tất cả N! hoán vị của các số từ 1 đến N theo thứ tự từ điển tăng dần.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Mỗi dòng in một hoán vị gồm N số cách nhau bởi dấu cách.',
      constraints: '1 ≤ N ≤ 8.',
      tests: [
        ['3', '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1'],
        ['1', '1'],
        ['2', '1 2\n2 1'],
        ['4', '1 2 3 4\n1 2 4 3\n1 3 2 4\n1 3 4 2\n1 4 2 3\n1 4 3 2\n2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1\n3 1 2 4\n3 1 4 2\n3 2 1 4\n3 2 4 1\n3 4 1 2\n3 4 2 1\n4 1 2 3\n4 1 3 2\n4 2 1 3\n4 2 3 1\n4 3 1 2\n4 3 2 1'],
        ['2', '1 2\n2 1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n;
vector<int> cur;
bool used[15];
void Try() {
    if ((int)cur.size() == n) {
        for (int i = 0; i < n; i++) cout << (i ? " " : "") << cur[i];
        cout << '\\n';
        return;
    }
    for (int v = 1; v <= n; v++) {
        if (!used[v]) {
            used[v] = true; cur.push_back(v);
            Try();
            cur.pop_back(); used[v] = false;
        }
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n;
    Try();
    return 0;
}`,
      py: `n = int(input())
used = [False] * (n + 1)
cur = []
out = []
def solve():
    if len(cur) == n:
        out.append(" ".join(map(str, cur)))
        return
    for v in range(1, n + 1):
        if not used[v]:
            used[v] = True; cur.append(v)
            solve()
            cur.pop(); used[v] = False
solve()
print("\\n".join(out))`,
      idea: 'Dùng mảng đánh dấu used[1..N]. Tại mỗi bước thử từng giá trị v từ 1 đến N chưa được dùng, đánh dấu, đệ quy và hoàn trả used[v] = false.',
      steps: 'Bước 1: Nếu len(cur) == N thì in hoán vị.\nBước 2: Duyệt v = 1..N: nếu !used[v] thì chọn v, gọi đệ quy, hoàn trả trạng thái.',
      trace: 'Với N = 3: 6 hoán vị theo thứ tự từ điển tăng dần.',
      complexity: 'O(N × N!).',
    },
    {
      code: 'QL04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số tập con có tổng đúng bằng S',
      statement: 'Cho tập gồm N số nguyên dương (1 ≤ N ≤ 20) và số nguyên dương S. Hãy đếm số tập con của dãy có tổng các phần tử đúng bằng S.',
      inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên dương.',
      outputFormat: 'Số lượng tập con có tổng bằng S.',
      constraints: '1 ≤ N ≤ 20, 1 ≤ a[i] ≤ 10^9, 1 ≤ S ≤ 10^12.',
      tests: [
        ['5 10\n2 3 5 7 8', '3'],
        ['4 5\n1 1 2 3', '3'],
        ['3 100\n1 2 3', '0'],
        ['5 6\n1 2 3 4 5', '3'],
        ['4 4\n2 2 2 2', '6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n; long long S, ans = 0;
vector<long long> a, suff;
void Try(int i, long long sum) {
    if (sum == S) { ans++; return; }
    if (i == n || sum > S || sum + suff[i] < S) return;
    Try(i + 1, sum + a[i]);
    Try(i + 1, sum);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n >> S;
    a.resize(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.rbegin(), a.rend());
    suff.assign(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suff[i] = suff[i + 1] + a[i];
    Try(0, 0);
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
a = sorted(data[2:2 + n], reverse=True)
suff = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    suff[i] = suff[i + 1] + a[i]
ans = 0
def solve(i, cur):
    global ans
    if cur == S:
        ans += 1
        return
    if i == n or cur > S or cur + suff[i] < S:
        return
    solve(i + 1, cur + a[i])
    solve(i + 1, cur)
solve(0, 0)
print(ans)`,
      idea: 'Tại mỗi phần tử a[i], có 2 lựa chọn: chọn hoặc không chọn. Vì mọi a[i] > 0, ta sắp xếp giảm dần và tính tổng hậu tố suff[i]: ngay khi sum > S hoặc sum + suff[i] < S thì cắt nhánh lập tức!',
      steps: 'Bước 1: Sắp xếp mảng giảm dần và tính mảng suff[i] = tổng từ i đến N-1.\nBước 2: Trong hàm Try(i, sum): nếu sum == S tăng ans và return; nếu sum > S hoặc sum + suff[i] < S thì return.\nBước 3: Gọi hai nhánh chọn a[i] và không chọn a[i].',
      trace: 'Với S = 10, [2, 3, 5, 7, 8]: có 3 tập con {2, 8}, {3, 7}, {2, 3, 5}.',
      complexity: 'Tối đa O(2^N) nhưng nhờ cắt nhánh suff[i] và sắp xếp giảm dần chạy siêu nhanh.',
    },
    {
      code: 'QL05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Sinh tất cả dãy ngoặc đúng gồm N cặp ngoặc',
      statement: 'Cho số nguyên dương N (1 ≤ N ≤ 10). Dùng quay lui liệt kê tất cả các xâu ngoặc đúng độ dài 2N gồm N dấu "(" và N dấu ")" theo thứ tự từ điển tăng dần ("(" đứng trước ")").',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Mỗi dòng in một xâu ngoặc đúng.',
      constraints: '1 ≤ N ≤ 10.',
      tests: [
        ['3', '((()))\n(()())\n(())()\n()(())\n()()()'],
        ['1', '()'],
        ['2', '(())\n()()'],
        ['4', '(((())))\n((()()))\n((())())\n((()))()\n(()(()))\n(()()())\n(()())()\n(())(())\n(())()()\n()((()))\n()(()())\n()(())()\n()()(())\n()()()()'],
        ['1', '()'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n;
string cur;
void Try(int open, int close) {
    if ((int)cur.size() == 2 * n) { cout << cur << '\\n'; return; }
    if (open < n) {
        cur.push_back('(');
        Try(open + 1, close);
        cur.pop_back();
    }
    if (close < open) {
        cur.push_back(')');
        Try(open, close + 1);
        cur.pop_back();
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n;
    Try(0, 0);
    return 0;
}`,
      py: `n = int(input())
cur = []
out = []
def solve(op, cl):
    if len(cur) == 2 * n:
        out.append("".join(cur))
        return
    if op < n:
        cur.append('('); solve(op + 1, cl); cur.pop()
    if cl < op:
        cur.append(')'); solve(op, cl + 1); cur.pop()
solve(0, 0)
print("\\n".join(out))`,
      idea: 'Duy trì số ngoặc mở open và số ngoặc đóng close đã đặt: được đặt "(" nếu open < N; được đặt ")" nếu close < open. Thử "(" trước ")" để tự động đạt thứ tự từ điển.',
      steps: 'Bước 1: Khi đủ 2N ký tự thì in cur.\nBước 2: Nếu open < N thử "(".\nBước 3: Nếu close < open thử ")".',
      trace: 'Với N = 3 sinh ra 5 xâu ngoặc đúng (số Catalan C3 = 5).',
      complexity: 'Số nghiệm là số Catalan C_N (với N = 10 là 16796 nghiệm).',
    },
    {
      code: 'QL06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Phân tích số N thành tổng các số nguyên dương',
      statement:
        'Cho số nguyên dương N (1 ≤ N ≤ 20). Hãy liệt kê tất cả các cách phân tích N thành tổng của một hoặc nhiều số nguyên dương theo thứ tự KHÔNG GIẢM (các cách khác nhau không phân biệt hoán vị, ví dụ 4 = 3 + 1 và không liệt kê 1 + 3). In các cách theo thứ tự từ điển giảm dần của số hạng đầu.',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Mỗi dòng in một cách phân tích dạng các số cách nhau bởi dấu "+".',
      constraints: '1 ≤ N ≤ 20.',
      tests: [
        ['4', '4\n3+1\n2+2\n2+1+1\n1+1+1+1'],
        ['1', '1'],
        ['2', '2\n1+1'],
        ['3', '3\n2+1\n1+1+1'],
        ['5', '5\n4+1\n3+2\n3+1+1\n2+2+1\n2+1+1+1\n1+1+1+1+1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
vector<int> cur;
void Try(int rem, int maxVal) {
    if (rem == 0) {
        for (int i = 0; i < (int)cur.size(); i++) cout << (i ? "+" : "") << cur[i];
        cout << '\\n';
        return;
    }
    for (int v = min(rem, maxVal); v >= 1; v--) {
        cur.push_back(v);
        Try(rem - v, v);
        cur.pop_back();
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    Try(n, n);
    return 0;
}`,
      py: `n = int(input())
cur = []
out = []
def solve(rem, max_v):
    if rem == 0:
        out.append("+".join(map(str, cur)))
        return
    for v in range(min(rem, max_v), 0, -1):
        cur.append(v)
        solve(rem - v, v)
        cur.pop()
solve(n, n)
print("\\n".join(out))`,
      idea: 'Để tránh sinh trùng hoán vị, luôn ép các số hạng không tăng: v ≤ maxVal (số hạng ngay trước đó). Duyệt v giảm dần từ min(rem, maxVal) về 1.',
      steps: 'Bước 1: Nếu rem == 0 in cur nối bằng dấu "+".\nBước 2: Duyệt v từ min(rem, maxVal) về 1: đẩy v, gọi Try(rem - v, v), pop v.',
      trace: 'Với N = 4: 4, 3+1, 2+2, 2+1+1, 1+1+1+1 (5 cách).',
      complexity: 'Số phân hoạch p(20) = 627 → chạy chưa tới 1ms.',
    },
    {
      code: 'QL07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Bài toán N quân hậu (Đếm số cách xếp)',
      statement: 'Cho bàn cờ vua kích thước N×N (1 ≤ N ≤ 11). Đếm số cách đặt N quân hậu lên bàn cờ sao cho không có hai quân hậu nào ăn nhau (không cùng hàng, cùng cột, hay cùng đường chéo).',
      inputFormat: 'Một số nguyên dương N.',
      outputFormat: 'Số cách đặt N quân hậu.',
      constraints: '1 ≤ N ≤ 11.',
      tests: [
        ['4', '2'],
        ['1', '1'],
        ['3', '0'],
        ['8', '92'],
        ['10', '724'],
      ],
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
      py: `n = int(input())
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
      idea: 'Đặt lần lượt từng quân hậu ở hàng r = 0..N-1. Dùng 3 mảng đánh dấu col[c], d1[r - c + n] (đường chéo chính) và d2[r + c] (đường chéo phụ) để kiểm tra hợp lệ trong O(1).',
      steps: 'Bước 1: Nếu r == N thì tăng ans.\nBước 2: Thử từng cột c = 0..N-1 chưa bị khống chế: đánh dấu 3 mảng, gọi Try(r + 1), bỏ đánh dấu.',
      trace: 'Với N = 4 có 2 cách; N = 8 có 92 cách; N = 3 không có cách nào (0).',
      complexity: 'Cắt nhánh cực mạnh, N = 10 chạy ~20ms trên Python và <2ms trên C++.',
    },
    {
      code: 'QL08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Đếm số đường đi đơn trong mê cung lưới',
      statement:
        'Cho mê cung kích thước R×C (1 ≤ R, C ≤ 5) gồm các ô 0 (đi được) và 1 (tường). Xuất phát từ ô góc trên trái (0, 0) đến ô góc dưới phải (R-1, C-1), mỗi bước đi sang 4 ô kề cạnh và KHÔNG đi qua ô nào quá một lần. Đếm tổng số đường đi hợp lệ.',
      inputFormat: 'Dòng 1: R và C.\nR dòng tiếp theo: mỗi dòng C số 0 hoặc 1.',
      outputFormat: 'Tổng số đường đi đơn hợp lệ.',
      constraints: '1 ≤ R, C ≤ 5.',
      tests: [
        ['3 3\n0 0 0\n0 1 0\n0 0 0', '2'],
        ['2 2\n0 0\n0 0', '2'],
        ['3 3\n0 0 0\n0 0 0\n0 0 0', '12'],
        ['2 3\n0 1 0\n0 1 0', '0'],
        ['1 1\n0', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int R, C, grid[10][10], ans = 0;
bool vis[10][10];
int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
void dfs(int r, int c) {
    if (r == R - 1 && c == C - 1) { ans++; return; }
    vis[r][c] = true;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && !vis[nr][nc] && grid[nr][nc] == 0)
            dfs(nr, nc);
    }
    vis[r][c] = false;
}
int main() {
    cin >> R >> C;
    for (int i = 0; i < R; i++)
        for (int j = 0; j < C; j++) cin >> grid[i][j];
    if (grid[0][0] == 0 && grid[R - 1][C - 1] == 0) dfs(0, 0);
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
R, C = data[0], data[1]
grid = [data[2 + i * C:2 + (i + 1) * C] for i in range(R)]
vis = [[False] * C for _ in range(R)]
ans = 0
def dfs(r, c):
    global ans
    if r == R - 1 and c == C - 1:
        ans += 1
        return
    vis[r][c] = True
    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < R and 0 <= nc < C and not vis[nr][nc] and grid[nr][nc] == 0:
            dfs(nr, nc)
    vis[r][c] = False
if grid[0][0] == 0 and grid[R - 1][C - 1] == 0:
    dfs(0, 0)
print(ans)`,
      idea: 'Dùng quay lui DFS 4 hướng trên lưới. Đánh dấu vis[r][c] = true khi đi vào ô và bỏ đánh dấu vis[r][c] = false khi quay lui để các đường đi khác có thể dùng lại ô đó.',
      steps: 'Bước 1: Kiểm tra ô bắt đầu và ô đích phải bằng 0.\nBước 2: Trong dfs(r, c): nếu tới đích thì ans++ và return; đánh dấu vis[r][c], thử 4 hướng hợp lệ, bỏ đánh dấu vis[r][c].',
      trace: 'Với lưới 3×3 có tường ở giữa (1,1): chỉ có 2 đường đi vòng theo cạnh trên-phải và trái-dưới.',
      complexity: 'Quay lui đường đi đơn trên lưới nhỏ ≤ 5×5 chạy rất nhanh.',
    },
    {
      code: 'QL09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Chia N món quà thành 2 nhóm chênh lệch nhỏ nhất',
      statement:
        'Cho N món quà có khối lượng w[1..N] (1 ≤ N ≤ 20). Hãy chia tất cả N món quà thành 2 nhóm sao cho hiệu tuyệt đối giữa tổng khối lượng hai nhóm là NHỎ NHẤT có thể.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên dương w[i].',
      outputFormat: 'Hiệu tuyệt đối nhỏ nhất giữa hai nhóm.',
      constraints: '1 ≤ N ≤ 20, 1 ≤ w[i] ≤ 10^9.',
      tests: [
        ['5\n3 2 7 4 1', '1'],
        ['4\n10 10 10 10', '0'],
        ['3\n1 2 10', '7'],
        ['1\n5', '5'],
        ['6\n2 4 6 8 10 12', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n;
vector<long long> w;
long long total = 0, bestDiff = LLONG_MAX;
void Try(int i, long long s1) {
    if (i == n) {
        bestDiff = min(bestDiff, llabs(total - 2 * s1));
        return;
    }
    Try(i + 1, s1 + w[i]);
    Try(i + 1, s1);
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n;
    w.resize(n);
    for (int i = 0; i < n; i++) { cin >> w[i]; total += w[i]; }
    Try(0, 0);
    cout << bestDiff;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; w = data[1:n + 1]
total = sum(w)
best = total
def solve(i, s1):
    global best
    if i == n:
        d = abs(total - 2 * s1)
        if d < best: best = d
        return
    solve(i + 1, s1 + w[i])
    solve(i + 1, s1)
solve(0, 0)
print(best)`,
      idea: 'Nếu nhóm 1 có tổng s1 thì nhóm 2 có tổng (total - s1), hiệu hai nhóm là |total - 2*s1|. Với N ≤ 20, duyệt quay lui mọi tập con s1 (2^20 ≈ 10^6 trạng thái) để tìm hiệu nhỏ nhất.',
      steps: 'Bước 1: Tính tổng total của cả mảng.\nBước 2: Duyệt quay lui Try(i, s1): thử đưa w[i] vào nhóm 1 hoặc nhóm 2.\nBước 3: Khi i == N cập nhật best = min(best, |total - 2*s1|).',
      trace: 'Với [3, 2, 7, 4, 1], total = 17: chia {7, 2} = 9 và {3, 4, 1} = 8 → hiệu = 1.',
      complexity: 'O(2^N). Có thể tối ưu một nửa bằng cách cố định w[0] luôn ở nhóm 1.',
    },
    {
      code: 'QL10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Người du lịch (TSP) chi phí nhỏ nhất quay về xuất phát',
      statement:
        'Cho N thành phố (2 ≤ N ≤ 12) và ma trận chi phí đi lại C[i][j] giữa mọi cặp thành phố. Xuất phát từ thành phố 1, hãy đi qua mỗi thành phố còn lại ĐÚNG MỘT LẦN rồi quay về thành phố 1 sao cho tổng chi phí nhỏ nhất.',
      inputFormat: 'Dòng 1: N.\nN dòng tiếp theo: mỗi dòng N số nguyên không âm C[i][j].',
      outputFormat: 'Tổng chi phí nhỏ nhất.',
      constraints: '2 ≤ N ≤ 12, 0 ≤ C[i][j] ≤ 10^6.',
      tests: [
        ['4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0', '80'],
        ['3\n0 5 9\n5 0 3\n9 3 0', '17'],
        ['2\n0 7\n4 0', '11'],
        ['4\n0 1 100 100\n100 0 1 100\n100 100 0 1\n1 100 100 0', '4'],
        ['4\n0 2 9 10\n1 0 6 4\n15 7 0 8\n6 3 12 0', '21'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int n;
long long c[15][15], cmin = LLONG_MAX, best = LLONG_MAX;
bool vis[15];
void Try(int u, int cnt, long long cost) {
    if (cost + (n - cnt + 1) * cmin >= best) return;
    if (cnt == n) {
        best = min(best, cost + c[u][0]);
        return;
    }
    for (int v = 1; v < n; v++) {
        if (!vis[v]) {
            vis[v] = true;
            Try(v, cnt + 1, cost + c[u][v]);
            vis[v] = false;
        }
    }
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    cin >> n;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            cin >> c[i][j];
            if (i != j) cmin = min(cmin, c[i][j]);
        }
    vis[0] = true;
    Try(0, 1, 0);
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]
c = [data[1 + i * n:1 + (i + 1) * n] for i in range(n)]
cmin = min(c[i][j] for i in range(n) for j in range(n) if i != j)
vis = [False] * n
vis[0] = True
best = 10**18
def solve(u, cnt, cost):
    global best
    if cost + (n - cnt + 1) * cmin >= best:
        return
    if cnt == n:
        if cost + c[u][0] < best:
            best = cost + c[u][0]
        return
    for v in range(1, n):
        if not vis[v]:
            vis[v] = True
            solve(v, cnt + 1, cost + c[u][v])
            vis[v] = False
solve(0, 1, 0)
print(best)`,
      idea: 'Kinh điển Nhánh cận (Branch & Bound): tìm cạnh nhỏ nhất cmin (i ≠ j). Khi đang ở thành phố u sau cnt bước với chi phí cost, ta còn (N - cnt + 1) cạnh nữa phải đi nên cận dưới là cost + (N - cnt + 1) * cmin; nếu ≥ best thì cắt nhánh ngay!',
      steps: 'Bước 1: Đọc ma trận chi phí và tìm cmin.\nBước 2: Đánh dấu vis[0] = true, gọi Try(0, 1, 0).\nBước 3: Trong Try: kiểm tra nhánh cận, nếu cnt == N cộng cạnh quay về 0; ngược lại thử các thành phố v chưa thăm.',
      trace: 'Với ví dụ 4 thành phố: hành trình 1 → 2 → 4 → 3 → 1 có chi phí 10 + 25 + 30 + 15 = 80.',
      complexity: 'Nhờ nhánh cận (n - cnt + 1) * cmin, tốc độ nhanh hơn hàng trăm lần so với vét cạn thuần.',
    },
  ]),

  // =========================================================================
  // 9. CHUYÊN ĐỀ CHIA ĐỂ TRỊ (CD01 -> CD10)
  // =========================================================================
  ...buildTopicProblems('lt-chia-de-tri', [
    {
      code: 'CD01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Lũy thừa nhanh A^B mod M',
      statement: 'Cho 3 số nguyên A, B, M (0 ≤ A, B ≤ 10^18, 1 ≤ M ≤ 10^9). Tính (A^B) mod M bằng thuật toán chia để trị (lũy thừa nhị phân). Quy ước 0^0 = 1.',
      inputFormat: 'Một dòng gồm 3 số nguyên A, B, M.',
      outputFormat: 'Giá trị (A^B) mod M.',
      constraints: '0 ≤ A, B ≤ 10^18, 1 ≤ M ≤ 10^9.',
      tests: [
        ['2 10 1000', '24'],
        ['3 1000000000000000000 1000000007', '177775776'],
        ['5 0 1', '0'],
        ['7 0 13', '1'],
        ['123456789 987654321 1000000007', '652541198'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b, m; cin >> a >> b >> m;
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
      py: `a, b, m = map(int, input().split())
print(pow(a, b, m))`,
      idea: 'Chia đôi số mũ B ở mỗi bước: A^B = (A^(B/2))^2 nếu B chẵn và nhân thêm A nếu B lẻ. Khởi tạo res = 1 % m để đúng cả khi m = 1.',
      steps: 'Bước 1: Khởi tạo res = 1 % m, a %= m.\nBước 2: Lặp while (b > 0): nếu b lẻ thì res = (res * a) % m; a = (a * a) % m; b >>= 1.\nBước 3: In res.',
      trace: 'Với 2^10 mod 1000: 2^10 = 1024 → 24.',
      complexity: 'O(log B) ≤ 60 phép nhân.',
    },
    {
      code: 'CD02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Nhân Ấn Độ (A × B mod M với M tới 10^18)',
      statement:
        'Cho 3 số nguyên không âm A, B và số nguyên dương M (0 ≤ A, B ≤ 10^18, 1 ≤ M ≤ 10^18). Hãy tính (A × B) mod M mà KHÔNG bị tràn kiểu số nguyên 64-bit.',
      inputFormat: 'Một dòng chứa 3 số nguyên A, B, M.',
      outputFormat: 'Giá trị (A × B) mod M.',
      constraints: '0 ≤ A, B ≤ 10^18, 1 ≤ M ≤ 10^18.',
      tests: [
        ['1000000000000 1000000000000 1000000000000000003', '999999999997000000'],
        ['12345 67890 1000', '550'],
        ['0 999999999999 7', '0'],
        ['999999999999999999 999999999999999999 1000000000000000000', '1'],
        ['17 19 1', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long a, b, m; cin >> a >> b >> m;
    long long res = 0;
    a %= m;
    while (b > 0) {
        if (b & 1) res = (res + a) % m;
        a = (a + a) % m;
        b >>= 1;
    }
    cout << res;
    return 0;
}`,
      py: `a, b, m = map(int, input().split())
print((a * b) % m)`,
      idea: 'Áp dụng hệt ý tưởng lũy thừa nhị phân nhưng đổi phép nhân thành phép cộng (gọi là nhân Ấn Độ / Russian Peasant Multiplication): A*B = 2*(A*(B/2)) + (A nếu B lẻ).',
      steps: 'Bước 1: Đặt res = 0, a %= m.\nBước 2: Chừng nào b > 0: nếu b lẻ cộng a vào res mod m; nhân đôi a = (a + a) % m; b >>= 1.\nBước 3: In res.',
      trace: 'Với A=12345, B=67890, M=1000: 12345*67890 = 838102050 → mod 1000 = 50? Khoan: 45*90 = 4050 → 50!',
      complexity: 'O(log B) phép cộng, không bao giờ tràn long long khi M ≤ 4×10^18 (hoặc dùng __int128 trong C++).',
    },
    {
      code: 'CD03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Tổng cấp số nhân 1 + A + A^2 + ... + A^N mod M',
      statement: 'Cho 3 số nguyên không âm A, N và số nguyên dương M (1 ≤ M ≤ 10^9, M không nhất thiết là số nguyên tố!). Tính tổng S = (1 + A + A^2 + ... + A^N) mod M.',
      inputFormat: 'Một dòng chứa A, N, M.',
      outputFormat: 'Giá trị S mod M.',
      constraints: '0 ≤ A, N ≤ 10^18, 1 ≤ M ≤ 10^9.',
      tests: [
        ['2 4 1000', '31'],
        ['3 0 100', '1'],
        ['1 1000000000000 1000000007', '999999994'],
        ['2 10 100', '47'],
        ['5 3 10', '6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
long long M;
pair<long long, long long> calc(long long a, long long n) {
    // trả về {a^(n+1) mod M, (1 + a + ... + a^n) mod M}
    if (n == 0) return {a % M, 1 % M};
    if (n % 2 == 1) {
        auto [p, s] = calc(a, n / 2);
        return {(p * p) % M, (s * ((1 + p) % M)) % M};
    } else {
        auto [p, s] = calc(a, n - 1);
        return {(p * (a % M)) % M, (s + p) % M};
    }
}
int main() {
    long long a, n; cin >> a >> n >> M;
    cout << calc(a, n).second;
    return 0;
}`,
      py: `a, n, M = map(int, input().split())
def calc(a, n):
    if n == 0:
        return a % M, 1 % M
    if n % 2 == 1:
        p, s = calc(a, n // 2)
        return (p * p) % M, (s * (1 + p)) % M
    p, s = calc(a, n - 1)
    return (p * (a % M)) % M, (s + p) % M
print(calc(a, n)[1])`,
      idea: 'Vì M có thể không nguyên tố nên KHÔNG chia được cho (A - 1). Dùng chia để trị: với N lẻ (N = 2k + 1), S(2k+1) = S(k) * (1 + A^(k+1))! Với N chẵn, tách riêng số hạng cuối A^N.',
      steps: 'Bước 1: Hàm đệ quy calc(a, n) trả đồng thời cặp (a^(n+1) mod M, S(n) mod M).\nBước 2: Nếu n == 0 trả về (a % M, 1 % M).\nBước 3: Nếu n lẻ gọi calc(a, n/2) và nhân (1 + p); nếu n chẵn gọi calc(a, n-1) và cộng p.',
      trace: 'Với A=2, N=4: 1 + 2 + 4 + 8 + 16 = 31.',
      complexity: 'O(log N). Hoạt động đúng với mọi M kể cả hợp số và A = 1!',
    },
    {
      code: 'CD04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Tìm phần tử thứ K trong dãy gấp đôi đặc biệt',
      statement:
        'Dãy S(1) = [1]. Với mỗi n ≥ 2, dãy S(n) được tạo bằng cách lấy S(n-1), đặt số n ở chính giữa, rồi lặp lại S(n-1): S(2) = [1, 2, 1], S(3) = [1, 2, 1, 3, 1, 2, 1]... Cho N và vị trí K (đánh số từ 1), tìm phần tử thứ K của S(N).',
      inputFormat: 'Một dòng chứa hai số nguyên dương N và K.',
      outputFormat: 'Giá trị phần tử thứ K.',
      constraints: '1 ≤ N ≤ 60, 1 ≤ K ≤ 2^N - 1.',
      tests: [
        ['3 4', '3'],
        ['4 10', '2'],
        ['50 1', '1'],
        ['5 16', '5'],
        ['60 576460752303423488', '60'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; long long k; cin >> n >> k;
    int ans = 1;
    while (k % 2 == 0) { k /= 2; ans++; }
    cout << ans;
    return 0;
}`,
      py: `n, k = map(int, input().split())
ans = 1
while k % 2 == 0:
    k //= 2
    ans += 1
print(ans)`,
      idea: 'Ở S(N) có độ dài 2^N - 1, phần tử chính giữa ở vị trí 2^(N-1) là N. Nếu K < 2^(N-1) tìm tiếp trong S(N-1); nếu K > 2^(N-1) trừ đi 2^(N-1) rồi tìm trong S(N-1). Nhận xét tuyệt đẹp: số lần K chia hết cho 2 cộng 1 chính là đáp án!',
      steps: 'Bước 1: Đọc N, K.\nBước 2: Chia K cho 2 liên tiếp chừng nào K chẵn và tăng ans (bắt đầu từ 1).\nBước 3: In ans.',
      trace: 'Với N=4, K=10: 10 chia hết cho 2 đúng 1 lần (10 → 5 lẻ) → ans = 2.',
      complexity: 'O(log K) ≤ 60 bước.',
    },
    {
      code: 'CD05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Ký tự thứ K trong xâu Fibonacci',
      statement:
        'Dãy xâu Fibonacci định nghĩa: G(1) = "A", G(2) = "B", G(n) = G(n-2) + G(n-1) với n ≥ 3 (ví dụ G(3) = "AB", G(4) = "BAB", G(5) = "ABBAB"). Cho N và K (1 ≤ K ≤ |G(N)|), hãy tìm ký tự thứ K của G(N).',
      inputFormat: 'Một dòng chứa hai số nguyên dương N và K.',
      outputFormat: 'Một ký tự duy nhất ("A" hoặc "B").',
      constraints: '1 ≤ N ≤ 90, 1 ≤ K ≤ |G(N)|.',
      tests: [
        ['5 4', 'A'],
        ['6 4', 'A'],
        ['1 1', 'A'],
        ['2 1', 'B'],
        ['10 34', 'B'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; long long k; cin >> n >> k;
    vector<long long> f(93, 0);
    f[1] = f[2] = 1;
    for (int i = 3; i <= 92; i++) f[i] = f[i - 2] + f[i - 1];
    while (n > 2) {
        if (k <= f[n - 2]) n -= 2;
        else { k -= f[n - 2]; n -= 1; }
    }
    cout << (n == 1 ? 'A' : 'B');
    return 0;
}`,
      py: `n, k = map(int, input().split())
f = [0] * 95
f[1] = f[2] = 1
for i in range(3, 95): f[i] = f[i - 2] + f[i - 1]
while n > 2:
    if k <= f[n - 2]:
        n -= 2
    else:
        k -= f[n - 2]
        n -= 1
print('A' if n == 1 else 'B')`,
      idea: 'Độ dài của G(n) chính là số Fibonacci F(n). Vì G(n) = G(n-2) + G(n-1): nếu K ≤ F(n-2) thì ký tự thứ K nằm trong G(n-2), ngược lại nằm ở vị trí (K - F(n-2)) trong G(n-1).',
      steps: 'Bước 1: Tính mảng độ dài Fibonacci F[1..92].\nBước 2: Lặp while (n > 2): thu gọn bài toán về G(n-2) hoặc G(n-1).\nBước 3: Khi n == 1 in A, khi n == 2 in B.',
      trace: 'Với N=5 ("ABBAB"), K=4: F(3)=2 < 4 → xét G(4) vị trí 4-2=2; F(2)=1 < 2 → xét G(3) vị trí 2-1=1; F(1)=1 ≥ 1 → xét G(1) → "A".',
      complexity: 'O(N) ≤ 90 bước, không cần sinh xâu có hàng tỷ tỷ ký tự.',
    },
    {
      code: 'CD06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Đếm số cặp nghịch thế của mảng (Merge Sort)',
      statement: 'Cho mảng A gồm N số nguyên. Đếm số cặp chỉ số (i, j) với 1 ≤ i < j ≤ N sao cho a[i] > a[j] (gọi là số cặp nghịch thế).',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng số cặp nghịch thế.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['5\n2 4 1 3 5', '3'],
        ['5\n5 4 3 2 1', '10'],
        ['4\n1 2 3 4', '0'],
        ['5\n3 3 3 3 3', '0'],
        ['6\n8 4 2 1 5 3', '11'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
long long mergeSort(vector<long long>& a, vector<long long>& tmp, int l, int r) {
    if (l >= r) return 0;
    int m = (l + r) / 2;
    long long inv = mergeSort(a, tmp, l, m) + mergeSort(a, tmp, m + 1, r);
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { tmp[k++] = a[j++]; inv += (m - i + 1); }
    }
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int p = l; p <= r; p++) a[p] = tmp[p];
    return inv;
}
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n), tmp(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << mergeSort(a, tmp, 0, n - 1);
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
tmp = [0] * n
def sort_count(l, r):
    if l >= r: return 0
    m = (l + r) // 2
    inv = sort_count(l, m) + sort_count(m + 1, r)
    i, j, k = l, m + 1, l
    while i <= m and j <= r:
        if a[i] <= a[j]:
            tmp[k] = a[i]; i += 1
        else:
            tmp[k] = a[j]; j += 1
            inv += m - i + 1
        k += 1
    while i <= m: tmp[k] = a[i]; i += 1; k += 1
    while j <= r: tmp[k] = a[j]; j += 1; k += 1
    a[l:r + 1] = tmp[l:r + 1]
    return inv
print(sort_count(0, n - 1))`,
      idea: 'Chia mảng làm 2 nửa [L..M] và [M+1..R], đệ quy sắp xếp và đếm nghịch thế trong mỗi nửa. Khi trộn, nếu a[j] < a[i] thì a[j] tạo nghịch thế với toàn bộ các phần tử còn lại từ i đến M → cộng (M - i + 1).',
      steps: 'Bước 1: Viết hàm mergeSort trả về số nghịch thế.\nBước 2: Dùng một mảng phụ tmp dùng chung để tránh cấp phát bộ nhớ nhiều lần.\nBước 3: In kết quả 64-bit.',
      trace: 'Với [2, 4, 1, 3, 5]: 3 nghịch thế là (2,1), (4,1), (4,3).',
      complexity: 'O(N log N). Đáp án có thể lên tới N*(N-1)/2 ≈ 2×10^10 nên dùng long long.',
    },
    {
      code: 'CD07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Tìm số Fibonacci thứ N (N ≤ 10^18) mod 10^9 + 7',
      statement: 'Cho số nguyên không âm N (0 ≤ N ≤ 10^18). Với F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2), hãy tính F(N) mod (10^9 + 7) bằng chia để trị (Fast Doubling / Nhân ma trận).',
      inputFormat: 'Một số nguyên không âm N.',
      outputFormat: 'Giá trị F(N) mod (10^9 + 7).',
      constraints: '0 ≤ N ≤ 10^18.',
      tests: [
        ['10', '55'],
        ['0', '0'],
        ['1', '1'],
        ['50', '586268941'],
        ['1000000000000000000', '209783453'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1000000007;
pair<long long, long long> fib(long long n) {
    if (n == 0) return {0, 1};
    auto [a, b] = fib(n >> 1);
    long long c = (a * ((2 * b - a + MOD) % MOD)) % MOD;
    long long d = (a * a % MOD + b * b % MOD) % MOD;
    if (n & 1) return {d, (c + d) % MOD};
    return {c, d};
}
int main() {
    long long n; cin >> n;
    cout << fib(n).first;
    return 0;
}`,
      py: `MOD = 10**9 + 7
def fib(n):
    if n == 0: return 0, 1
    a, b = fib(n >> 1)
    c = (a * ((2 * b - a) % MOD)) % MOD
    d = (a * a + b * b) % MOD
    return (d, (c + d) % MOD) if (n & 1) else (c, d)

print(fib(int(input()))[0])`,
      idea: 'Công thức Fast Doubling chia đôi N cực gọn: từ cặp (F(k), F(k+1)) tính ngay F(2k) = F(k)*(2*F(k+1) - F(k)) và F(2k+1) = F(k)^2 + F(k+1)^2.',
      steps: 'Bước 1: Hàm fib(n) trả về (F(n), F(n+1)) mod M.\nBước 2: Gọi fib(n/2) được (a, b), tính c = F(2k), d = F(2k+1).\nBước 3: Nếu n lẻ trả về (d, c + d), ngược lại trả về (c, d).',
      trace: 'Với N = 10: F(10) = 55; với N = 10^18 chỉ cần 60 bước chia đôi!',
      complexity: 'O(log N) — ngắn và nhanh hơn cả nhân ma trận 2×2.',
    },
    {
      code: 'CD08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Tìm phần tử nhỏ thứ K trong mảng chưa sắp xếp',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên dương K (1 ≤ K ≤ N). Hãy tìm giá trị phần tử nhỏ thứ K (theo thứ tự không giảm) của mảng.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Giá trị phần tử nhỏ thứ K.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6 3\n7 10 4 3 20 15', '7'],
        ['5 1\n9 2 8 2 5', '2'],
        ['5 5\n-1 -5 -3 -2 -4', '-1'],
        ['4 2\n5 5 5 5', '5'],
        ['1 1\n42', '42'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    nth_element(a.begin(), a.begin() + (k - 1), a.end());
    cout << a[k - 1];
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
a.sort()
print(a[k - 1])`,
      idea: 'Thuật toán Quickselect (chia để trị kiểu QuickSort, chỉ đi vào nửa chứa vị trí K-1) đạt O(N) trung bình — trong C++ được cài đặt chuẩn sẵn là std::nth_element! Trong Python, Timsort trên C chạy cực nhanh trong O(N log N).',
      steps: 'Bước 1: Đọc mảng A và K.\nBước 2: Gọi nth_element tại vị trí k - 1 (C++) hoặc sắp xếp và lấy a[k - 1] (Python).',
      trace: 'Với [7, 10, 4, 3, 20, 15] sắp xếp là [3, 4, 7, 10, 15, 20] → phần tử thứ 3 là 7.',
      complexity: 'C++ Quickselect (nth_element): O(N) trung bình; Python sort: O(N log N).',
    },
    {
      code: 'CD09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Ký tự thứ K trong dãy Thue-Morse (Đảo bit liên tiếp)',
      statement:
        'Xây dựng dãy nhị phân vô hạn: ban đầu là "0"; ở mỗi bước nhân đôi độ dài bằng cách nối thêm bản đảo bit (0↔1) của phần hiện có: "0" → "01" → "0110" → "01101001" ... Cho K (1 ≤ K ≤ 10^18), tìm ký tự thứ K (đánh số từ 1).',
      inputFormat: 'Một số nguyên dương K.',
      outputFormat: 'Ký tự thứ K ("0" hoặc "1").',
      constraints: '1 ≤ K ≤ 10^18.',
      tests: [
        ['1', '0'],
        ['4', '0'],
        ['5', '1'],
        ['8', '1'],
        ['1000000000000000000', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    unsigned long long k; cin >> k;
    cout << (__builtin_popcountll(k - 1) & 1);
    return 0;
}`,
      py: `k = int(input())
print((k - 1).bit_count() & 1)`,
      idea: 'Nếu K nằm ở nửa sau của độ dài 2^m, nó là bản đảo bit của vị trí (K - 2^(m-1)) ở nửa đầu. Đệ quy chia đôi mỗi lần trừ đi lũy thừa cao nhất của 2 trong (K - 1) chính là ĐẾM SỐ BIT 1 trong biểu diễn nhị phân của (K - 1) rồi lấy mod 2!',
      steps: 'Bước 1: Tính m = K - 1.\nBước 2: Đếm số bit 1 của m (popcount / bit_count) rồi in số dư khi chia 2.',
      trace: 'Với K=5: K-1 = 4 = (100)_2 có 1 bit 1 → lẻ → "1". Kiểm tra "01101001", ký tự thứ 5 đúng là "1"!',
      complexity: 'O(1) / O(log K).',
    },
    {
      code: 'CD10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Đếm số lượng điểm của lưới chia bốn (Z-order / Morton)',
      statement:
        'Bảng vuông kích thước 2^N × 2^N (đánh số hàng r, cột c từ 0) được điền lần lượt các số từ 0 đến 4^N - 1 theo thứ tự chữ Z đệ quy: góc trên-trái (0), trên-phải (1), dưới-trái (2), dưới-phải (3), rồi chia nhỏ tương tự trong từng góc phần tư. Cho N, r, c, hãy tìm số được ghi tại ô (r, c).',
      inputFormat: 'Một dòng chứa 3 số nguyên N, r, c.',
      outputFormat: 'Số được ghi tại ô (r, c).',
      constraints: '1 ≤ N ≤ 30, 0 ≤ r, c < 2^N.',
      tests: [
        ['2 3 1', '11'],
        ['1 0 0', '0'],
        ['1 1 1', '3'],
        ['3 5 6', '54'],
        ['20 12345 67890', '2830106200'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
long long solve(int n, long long r, long long c) {
    if (n == 0) return 0;
    long long half = 1LL << (n - 1);
    long long quad = (r >= half ? 2 : 0) + (c >= half ? 1 : 0);
    return quad * half * half + solve(n - 1, r % half, c % half);
}
int main() {
    int n; long long r, c; cin >> n >> r >> c;
    cout << solve(n, r, c);
    return 0;
}`,
      py: `def solve(n, r, c):
    if n == 0: return 0
    half = 1 << (n - 1)
    quad = (2 if r >= half else 0) + (1 if c >= half else 0)
    return quad * half * half + solve(n - 1, r % half, c % half)

n, r, c = map(int, input().split())
print(solve(n, r, c))`,
      idea: 'Chia bảng 2^N × 2^N thành 4 góc phần tư cỡ half × half (half = 2^(N-1)). Xác định ô (r, c) rơi vào góc nào (0, 1, 2 hay 3), cộng quad * half² rồi đệ quy vào góc đó với tọa độ (r % half, c % half).',
      steps: 'Bước 1: Nếu n == 0 trả về 0.\nBước 2: Tính half = 2^(n-1) và chỉ số góc quad ∈ {0, 1, 2, 3}.\nBước 3: Trả về quad * half * half + solve(n - 1, r % half, c % half).',
      trace: 'Với N=2, r=3, c=1: half=2, r≥2 & c<2 → góc 2 (cộng 2×4 = 8), còn (1,1) cỡ 2×2 → góc 3 (cộng 3) → 11.',
      complexity: 'O(N) ≤ 30 bước.',
    },
  ]),

  // =========================================================================
  // 10. CHUYÊN ĐỀ XÂU KÍ TỰ (XK01 -> XK10)
  // =========================================================================
  ...buildTopicProblems('lt-xau-ki-tu', [
    {
      code: 'XK01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Đếm chữ cái, chữ số và ký tự khác',
      statement: 'Cho một dòng văn bản S (có thể chứa dấu cách). Hãy đếm số lượng chữ cái tiếng Anh (A-Z, a-z), số lượng chữ số (0-9) và số lượng ký tự khác (bao gồm cả dấu cách).',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Ba số nguyên: số chữ cái, số chữ số, số ký tự khác.',
      constraints: '1 ≤ |S| ≤ 10^5.',
      tests: [
        ['HSG Tin 2026!', '6 4 3'],
        ['12345', '0 5 0'],
        ['AbCdEf', '6 0 0'],
        ['a 1 ! @', '1 1 5'],
        ['Python3 & C++17', '7 3 5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\\r') s.pop_back();
    int alpha = 0, dig = 0, other = 0;
    for (unsigned char c : s) {
        if (isalpha(c)) alpha++;
        else if (isdigit(c)) dig++;
        else other++;
    }
    cout << alpha << ' ' << dig << ' ' << other;
    return 0;
}`,
      py: `s = input().rstrip('\\r\\n')
alpha = sum(1 for c in s if ('a' <= c <= 'z') or ('A' <= c <= 'Z'))
dig = sum(1 for c in s if '0' <= c <= '9')
print(alpha, dig, len(s) - alpha - dig)`,
      idea: 'Đọc trọn một dòng (bỏ "\\r" nếu có), duyệt từng ký tự phân loại vào 3 nhóm chữ cái ASCII, chữ số ASCII và nhóm còn lại.',
      steps: 'Bước 1: Đọc cả dòng bằng getline / input().\nBước 2: Duyệt từng ký tự tăng biến đếm tương ứng.\nBước 3: In 3 số kết quả.',
      trace: 'Với "HSG Tin 2026!": 6 chữ cái (HSGTin), 4 chữ số (2026), 3 ký tự khác (2 dấu cách + "!").',
      complexity: 'O(|S|).',
    },
    {
      code: 'XK02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Chuẩn hóa họ tên tiếng Anh/không dấu',
      statement: 'Cho một dòng họ tên chứa nhiều dấu cách thừa ở đầu, cuối, giữa các từ và chữ hoa/thường lộn xộn. Hãy chuẩn hóa sao cho giữa các từ chỉ có đúng 1 dấu cách, chữ cái đầu mỗi từ viết HOA, các chữ còn lại viết thường.',
      inputFormat: 'Một dòng chứa xâu họ tên (chỉ gồm chữ cái tiếng Anh và dấu cách).',
      outputFormat: 'Xâu họ tên sau khi chuẩn hóa.',
      constraints: '1 ≤ |S| ≤ 10^5, có ít nhất 1 từ.',
      tests: [
        ['   nGuYeN   vAn   aN  ', 'Nguyen Van An'],
        ['TRAN THI binh', 'Tran Thi Binh'],
        ['a', 'A'],
        ['   LE   hoang   nam', 'Le Hoang Nam'],
        ['hSg tIn ThCs', 'Hsg Tin Thcs'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    stringstream ss(line);
    string w; bool first = true;
    while (ss >> w) {
        for (char& c : w) c = tolower((unsigned char)c);
        w[0] = toupper((unsigned char)w[0]);
        if (!first) cout << ' ';
        cout << w;
        first = false;
    }
    return 0;
}`,
      py: `words = input().split()
print(" ".join(w[0].upper() + w[1:].lower() for w in words))`,
      idea: 'Dùng stringstream (C++) hoặc split() (Python) để tự động loại bỏ mọi dấu cách thừa và tách gọn từng từ. Với mỗi từ chuyển hết về chữ thường rồi viết hoa ký tự đầu.',
      steps: 'Bước 1: Tách danh sách từ bằng stringstream / split().\nBước 2: Chuẩn hóa mỗi từ (chữ đầu hoa, còn lại thường).\nBước 3: Ghép lại bằng đúng 1 dấu cách.',
      trace: 'Với "   nGuYeN   vAn   aN  " → ["Nguyen", "Van", "An"] → "Nguyen Van An".',
      complexity: 'O(|S|).',
    },
    {
      code: 'XK03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Kiểm tra hai xâu là đảo chữ (Anagram)',
      statement: 'Cho hai xâu A và B chỉ gồm chữ cái thường. Kiểm tra xem có thể sắp xếp lại các ký tự của A để tạo thành B hay không. In "YES" hoặc "NO".',
      inputFormat: 'Dòng 1: xâu A.\nDòng 2: xâu B.',
      outputFormat: '"YES" hoặc "NO".',
      constraints: '1 ≤ |A|, |B| ≤ 10^5.',
      tests: [
        ['listen\nsilent', 'YES'],
        ['hello\nworld', 'NO'],
        ['aabbcc\nabcabc', 'YES'],
        ['aab\nabb', 'NO'],
        ['x\nx', 'YES'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string a, b; cin >> a >> b;
    if (a.size() != b.size()) { cout << "NO"; return 0; }
    int cnt[26] = {0};
    for (char c : a) cnt[c - 'a']++;
    for (char c : b) cnt[c - 'a']--;
    for (int i = 0; i < 26; i++) if (cnt[i] != 0) { cout << "NO"; return 0; }
    cout << "YES";
    return 0;
}`,
      py: `a = input().strip()
b = input().strip()
if len(a) != len(b):
    print("NO")
else:
    cnt = [0] * 26
    for c in a: cnt[ord(c) - 97] += 1
    for c in b: cnt[ord(c) - 97] -= 1
    print("YES" if all(x == 0 for x in cnt) else "NO")`,
      idea: 'Hai xâu là đảo chữ của nhau khi và chỉ khi có cùng độ dài và tần suất xuất hiện của cả 26 chữ cái giống hệt nhau. Cộng tần suất xâu A, trừ tần suất xâu B và kiểm tra cả 26 ô bằng 0.',
      steps: 'Bước 1: Nếu độ dài khác nhau in NO.\nBước 2: Đếm chênh lệch tần suất 26 chữ cái.\nBước 3: Nếu mọi ô đều bằng 0 in YES, ngược lại NO.',
      trace: 'Với "listen" và "silent": đều có 1 chữ e, i, l, n, s, t → YES.',
      complexity: 'O(|A| + |B|). Nhanh hơn cách sắp xếp xâu O(N log N).',
    },
    {
      code: 'XK04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Tính tổng tất cả các số nguyên không âm trong xâu',
      statement:
        'Cho xâu S gồm chữ cái và chữ số (độ dài ≤ 10^5). Mỗi dãy các chữ số liên tiếp tạo thành một số nguyên không âm (đảm bảo mỗi số ≤ 10^12). Tính tổng tất cả các số xuất hiện trong xâu S.',
      inputFormat: 'Một dòng chứa xâu S (không chứa dấu cách).',
      outputFormat: 'Tổng các số nguyên trong xâu.',
      constraints: '1 ≤ |S| ≤ 10^5, mỗi số trong xâu ≤ 10^12.',
      tests: [
        ['abc12de34f5', '51'],
        ['no_digits_here', '0'],
        ['007a003', '10'],
        ['10000000000x20000000000', '30000000000'],
        ['99', '99'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    long long total = 0, cur = 0;
    for (char c : s) {
        if (isdigit((unsigned char)c)) cur = cur * 10 + (c - '0');
        else { total += cur; cur = 0; }
    }
    total += cur;
    cout << total;
    return 0;
}`,
      py: `s = input().strip()
total = cur = 0
for c in s:
    if '0' <= c <= '9':
        cur = cur * 10 + (ord(c) - 48)
    else:
        total += cur
        cur = 0
total += cur
print(total)`,
      idea: 'Duyệt từng ký tự: nếu là chữ số thì nối vào số hiện tại cur = cur * 10 + (c - "0"); nếu không phải chữ số thì cộng cur vào total và đặt lại cur = 0. Sau vòng lặp NHỚ cộng nốt cur!',
      steps: 'Bước 1: Đặt total = 0, cur = 0.\nBước 2: Duyệt từng ký tự trong S để xây dựng số hoặc chốt tổng.\nBước 3: Cộng nốt cur cuối cùng rồi in total.',
      trace: 'Với "abc12de34f5": tách ra 12, 34, 5 → tổng = 51.',
      complexity: 'O(|S|). Lỗi hay gặp nhất là quên cộng cur sau vòng lặp khi xâu kết thúc bằng chữ số.',
    },
    {
      code: 'XK05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Ký tự đầu tiên không lặp lại trong xâu',
      statement: 'Cho xâu S chỉ gồm chữ cái thường. Tìm chỉ số (đánh số từ 0) của ký tự ĐẦU TIÊN trong S mà chỉ xuất hiện ĐÚNG MỘT LẦN. Nếu mọi ký tự đều lặp lại, in -1.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Chỉ số (0-indexed) hoặc -1.',
      constraints: '1 ≤ |S| ≤ 2×10^5.',
      tests: [
        ['leetcode', '0'],
        ['loveleetcode', '2'],
        ['aabbcc', '-1'],
        ['abacaba', '3'],
        ['z', '0'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    int cnt[26] = {0};
    for (char c : s) cnt[c - 'a']++;
    for (int i = 0; i < (int)s.size(); i++) {
        if (cnt[s[i] - 'a'] == 1) { cout << i; return 0; }
    }
    cout << -1;
    return 0;
}`,
      py: `s = input().strip()
cnt = [0] * 26
for c in s: cnt[ord(c) - 97] += 1
ans = -1
for i, c in enumerate(s):
    if cnt[ord(c) - 97] == 1:
        ans = i
        break
print(ans)`,
      idea: 'Duyệt lần 1 đếm tần suất 26 chữ cái. Duyệt lần 2 từ trái sang phải, gặp ký tự đầu tiên có cnt == 1 thì in ngay chỉ số i.',
      steps: 'Bước 1: Đếm cnt[c - "a"] cho toàn xâu.\nBước 2: Duyệt i = 0..|S|-1 tìm vị trí đầu tiên có cnt[s[i] - "a"] == 1.\nBước 3: Không thấy thì in -1.',
      trace: 'Với "loveleetcode": l(2), o(2), v(1) → chỉ số 2 là chữ v.',
      complexity: 'O(|S|).',
    },
    {
      code: 'XK06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Mã hóa Caesar dịch vòng K vị trí',
      statement: 'Cho số nguyên không âm K và một dòng văn bản S. Hãy mã hóa Caesar bằng cách dịch chuyển mỗi chữ cái tiến K vị trí trong bảng chữ cái 26 ký tự (giữ nguyên chữ HOA thành chữ HOA, chữ thường thành chữ thường, các ký tự không phải chữ cái giữ nguyên).',
      inputFormat: 'Dòng 1: số nguyên không âm K.\nDòng 2: dòng văn bản S.',
      outputFormat: 'Xâu sau khi mã hóa.',
      constraints: '0 ≤ K ≤ 10^9, 1 ≤ |S| ≤ 10^5.',
      tests: [
        ['3\nHello, World!', 'Khoor, Zruog!'],
        ['26\nAbc XYZ 123', 'Abc XYZ 123'],
        ['1\nzZ aA', 'aA bB'],
        ['1000000000\nTinHoc', 'FuzTao'],
        ['0\nTest!', 'Test!'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    long long k; cin >> k;
    cin.ignore(numeric_limits<streamsize>::max(), '\\n');
    string s; getline(cin, s);
    if (!s.empty() && s.back() == '\\r') s.pop_back();
    int shift = k % 26;
    for (char& c : s) {
        if (c >= 'a' && c <= 'z') c = char('a' + (c - 'a' + shift) % 26);
        else if (c >= 'A' && c <= 'Z') c = char('A' + (c - 'A' + shift) % 26);
    }
    cout << s;
    return 0;
}`,
      py: `import sys
lines = sys.stdin.read().splitlines()
k = int(lines[0].strip()) % 26
s = lines[1] if len(lines) > 1 else ""
out = []
for c in s:
    if 'a' <= c <= 'z': out.append(chr(97 + (ord(c) - 97 + k) % 26))
    elif 'A' <= c <= 'Z': out.append(chr(65 + (ord(c) - 65 + k) % 26))
    else: out.append(c)
print("".join(out))`,
      idea: 'Rút gọn shift = K % 26. Với mỗi chữ cái thường dịch theo ("a" + (c - "a" + shift) % 26), chữ hoa tương tự với "A", ký tự khác giữ nguyên.',
      steps: 'Bước 1: Đọc K, rút gọn shift = K % 26, bỏ ký tự xuống dòng rồi đọc dòng S.\nBước 2: Biến đổi từng chữ cái và in xâu kết quả.',
      trace: 'Với K=3, "Hello, World!" → H→K, e→h, l→o, o→r, W→Z → "Khoor, Zruog!".',
      complexity: 'O(|S|). Chú ý cin.ignore(...) trước getline trong C++.',
    },
    {
      code: 'XK07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Giải nén xâu định dạng RLE',
      statement: 'Cho xâu đã nén dạng mỗi chữ cái tiếng Anh đi kèm ngay sau là một số nguyên dương chỉ số lần lặp (ví dụ A3B2C1A4). Hãy giải nén để khôi phục xâu ban đầu.',
      inputFormat: 'Một dòng chứa xâu đã nén.',
      outputFormat: 'Xâu sau khi giải nén (đảm bảo độ dài kết quả ≤ 2×10^5).',
      constraints: '2 ≤ |S| ≤ 10^5, độ dài xâu kết quả ≤ 2×10^5.',
      tests: [
        ['A3B2C1A4', 'AAABBCAAAA'],
        ['x10y2', 'xxxxxxxxxxyy'],
        ['Z1', 'Z'],
        ['a1b2c3d4', 'abbcccdddd'],
        ['K12', 'KKKKKKKKKKKK'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s, out; cin >> s;
    for (int i = 0; i < (int)s.size(); ) {
        char ch = s[i++];
        int cnt = 0;
        while (i < (int)s.size() && isdigit((unsigned char)s[i])) {
            cnt = cnt * 10 + (s[i] - '0');
            i++;
        }
        out.append(cnt, ch);
    }
    cout << out;
    return 0;
}`,
      py: `s = input().strip()
out = []
i, n = 0, len(s)
while i < n:
    ch = s[i]; i += 1
    cnt = 0
    while i < n and '0' <= s[i] <= '9':
        cnt = cnt * 10 + (ord(s[i]) - 48)
        i += 1
    out.append(ch * cnt)
print("".join(out))`,
      idea: 'Đọc ký tự ch tại vị trí i, sau đó dùng vòng while đọc trọn số nguyên nhiều chữ số cnt đi ngay sau nó (ví dụ x10), rồi nối cnt lần ký tự ch vào kết quả.',
      steps: 'Bước 1: Đặt i = 0.\nBước 2: Lấy ch = s[i++], đọc số nguyên cnt từ chuỗi chữ số kế tiếp.\nBước 3: Nối cnt ký tự ch vào kết quả, lặp tới hết xâu.',
      trace: 'Với "x10y2": ký tự x lặp 10 lần + ký tự y lặp 2 lần → "xxxxxxxxxxyy".',
      complexity: 'O(|kết quả|).',
    },
    {
      code: 'XK08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Kiểm tra biểu thức ngoặc hợp lệ đa loại',
      statement: 'Cho xâu S chỉ gồm 6 loại ký tự ngoặc: "(", ")", "[", "]", "{", "}". Kiểm tra xem S có phải là dãy ngoặc cân bằng hợp lệ hay không. In "YES" hoặc "NO".',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: '"YES" nếu hợp lệ, ngược lại "NO".',
      constraints: '1 ≤ |S| ≤ 2×10^5.',
      tests: [
        ['({[]})()', 'YES'],
        ['([)]', 'NO'],
        ['((()))[{}]', 'YES'],
        ['((((', 'NO'],
        [']{}', 'NO'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    string st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push_back(c);
        else {
            if (st.empty()) { cout << "NO"; return 0; }
            char t = st.back(); st.pop_back();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {
                cout << "NO"; return 0;
            }
        }
    }
    cout << (st.empty() ? "YES" : "NO");
    return 0;
}`,
      py: `s = input().strip()
st = []
pair = {')': '(', ']': '[', '}': '{'}
ok = True
for c in s:
    if c in '([{':
        st.append(c)
    else:
        if not st or st[-1] != pair.get(c):
            ok = False; break
        st.pop()
print("YES" if ok and not st else "NO")`,
      idea: 'Dùng ngăn xếp (stack): gặp ngoặc mở thì đẩy vào stack; gặp ngoặc đóng thì lấy phần tử đỉnh stack ra kiểm tra xem có khớp loại tương ứng không. Cuối cùng stack phải rỗng.',
      steps: 'Bước 1: Khởi tạo ngăn xếp st rỗng.\nBước 2: Duyệt từng ký tự: mở → push; đóng → kiểm tra st không rỗng và đỉnh khớp loại, sau đó pop.\nBước 3: In YES nếu không sai và st rỗng.',
      trace: 'Với "([)]": đẩy "(", đẩy "[", gặp ")" nhưng đỉnh là "[" → không khớp → NO.',
      complexity: 'O(|S|).',
    },
    {
      code: 'XK09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Xóa K chữ số để được số nhỏ nhất có thể',
      statement:
        'Cho một số nguyên dương lớn biểu diễn bằng xâu chữ số S (độ dài ≤ 2×10^5) và số nguyên dương K (K < |S|). Hãy xóa đi ĐÚNG K chữ số sao cho số tạo bởi các chữ số còn lại (giữ nguyên thứ tự) là NHỎ NHẤT có thể (loại bỏ các số 0 vô nghĩa ở đầu; nếu toàn 0 thì in "0").',
      inputFormat: 'Dòng 1: xâu chữ số S.\nDòng 2: số nguyên K.',
      outputFormat: 'Số nhỏ nhất thu được.',
      constraints: '1 ≤ K < |S| ≤ 2×10^5.',
      tests: [
        ['1432219\n3', '1219'],
        ['10200\n1', '200'],
        ['12345\n2', '123'],
        ['1000\n1', '0'],
        ['987654321\n4', '54321'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; int k; cin >> s >> k;
    string st;
    for (char c : s) {
        while (k > 0 && !st.empty() && st.back() > c) {
            st.pop_back(); k--;
        }
        st.push_back(c);
    }
    while (k > 0 && !st.empty()) { st.pop_back(); k--; }
    size_t pos = st.find_first_not_of('0');
    if (pos == string::npos) cout << "0";
    else cout << st.substr(pos);
    return 0;
}`,
      py: `s = input().strip()
k = int(input())
st = []
for c in s:
    while k > 0 and st and st[-1] > c:
        st.pop(); k -= 1
    st.append(c)
if k > 0: st = st[:-k]
res = "".join(st).lstrip('0')
print(res if res else "0")`,
      idea: 'Tham lam bằng ngăn xếp đơn điệu tăng: chữ số đứng trước càng nhỏ càng tốt. Khi duyệt tới chữ số c, chừng nào còn lượt xóa (k > 0) và chữ số cuối stack lớn hơn c thì xóa bỏ ngay! Nếu duyệt hết vẫn còn k > 0 thì cắt k chữ số cuối.',
      steps: 'Bước 1: Duyệt c trong S: while (k > 0 && st không rỗng && st.back() > c) pop và k--; push c.\nBước 2: Nếu còn k > 0 cắt bỏ k ký tự cuối.\nBước 3: Xóa các số "0" ở đầu (nếu rỗng in "0").',
      trace: 'Với "1432219", K=3: xóa 4 (vì 4>3), xóa 3 (3>2), xóa 2 (2>1) → còn "1219".',
      complexity: 'O(|S|) vì mỗi chữ số vào và ra stack tối đa 1 lần.',
    },
    {
      code: 'XK10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Độ dài xâu đối xứng dài nhất có thể ghép từ các ký tự của S',
      statement:
        'Cho xâu S gồm các chữ cái tiếng Anh (phân biệt HOA và thường). Bạn được phép chọn một số ký tự bất kỳ trong S và sắp xếp lại chúng theo thứ tự tùy ý để tạo thành một xâu đối xứng. Tìm độ dài LỚN NHẤT của xâu đối xứng tạo được.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Độ dài lớn nhất của xâu đối xứng tạo được.',
      constraints: '1 ≤ |S| ≤ 2×10^5.',
      tests: [
        ['abccccdd', '7'],
        ['AaBb', '1'],
        ['aaaa', '4'],
        ['bananas', '5'],
        ['xyzXYZ', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    int cnt[128] = {0};
    for (unsigned char c : s) cnt[c]++;
    int ans = 0; bool hasOdd = false;
    for (int i = 0; i < 128; i++) {
        ans += (cnt[i] / 2) * 2;
        if (cnt[i] % 2 == 1) hasOdd = true;
    }
    if (hasOdd) ans++;
    cout << ans;
    return 0;
}`,
      py: `from collections import Counter
s = input().strip()
cnt = Counter(s)
ans = sum((c // 2) * 2 for c in cnt.values())
if any(c % 2 == 1 for c in cnt.values()):
    ans += 1
print(ans)`,
      idea: 'Trong xâu đối xứng, mọi ký tự đều xuất hiện theo cặp đối xứng hai bên, cộng thêm tối đa 1 ký tự lẻ đặt ở chính giữa tâm. Do đó mỗi ký tự có tần suất c đóng góp (c // 2) * 2; nếu có ít nhất 1 ký tự tần suất lẻ thì cộng thêm 1.',
      steps: 'Bước 1: Đếm tần suất từng mã ASCII.\nBước 2: Cộng (cnt[i] / 2) * 2 vào ans; ghi nhận nếu có bất kỳ cnt[i] nào lẻ.\nBước 3: Nếu có lẻ thì ans++, in ans.',
      trace: 'Với "abccccdd": c(4)→4, d(2)→2, a(1), b(1) đều lẻ → chọn 1 làm tâm → 4 + 2 + 1 = 7 (ví dụ "dccaccd").',
      complexity: 'O(|S|).',
    },
  ]),
];
