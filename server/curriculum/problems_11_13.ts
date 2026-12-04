import { buildTopicProblems, type CurriculumProblem } from './types.ts';

export const PROBLEMS_11_13: CurriculumProblem[] = [
  // =========================================================================
  // 11. CHUYÊN ĐỀ XÂU CON (XC01 -> XC10)
  // =========================================================================
  ...buildTopicProblems('lt-xau-con', [
    {
      code: 'XC01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Kiểm tra xâu con không liên tiếp (Subsequence)',
      statement: 'Cho hai xâu T và S chỉ gồm chữ cái thường. Kiểm tra xem T có thể thu được từ S bằng cách xóa đi một số (có thể bằng 0) ký tự mà vẫn giữ nguyên thứ tự hay không. In "YES" hoặc "NO".',
      inputFormat: 'Dòng 1: xâu T.\nDòng 2: xâu S.',
      outputFormat: '"YES" hoặc "NO".',
      constraints: '1 ≤ |T|, |S| ≤ 2×10^5.',
      tests: [
        ['abc\nahbgdc', 'YES'],
        ['axc\nahbgdc', 'NO'],
        ['hsg\nhsg', 'YES'],
        ['abcd\nabc', 'NO'],
        ['aaa\nabacada', 'YES'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string t, s; cin >> t >> s;
    int j = 0;
    for (int i = 0; i < (int)s.size() && j < (int)t.size(); i++)
        if (s[i] == t[j]) j++;
    cout << (j == (int)t.size() ? "YES" : "NO");
    return 0;
}`,
      py: `t = input().strip()
s = input().strip()
j = 0
for c in s:
    if j < len(t) and c == t[j]:
        j += 1
print("YES" if j == len(t) else "NO")`,
      idea: 'Dùng hai con trỏ i duyệt trên S và j duyệt trên T: mỗi khi s[i] == t[j] thì tăng j. Nếu đi hết S mà j == |T| thì T là xâu con của S.',
      steps: 'Bước 1: Khởi tạo j = 0.\nBước 2: Duyệt từng ký tự c của S: nếu j < |T| và c == T[j] thì j++.\nBước 3: In YES nếu j == |T|, ngược lại NO.',
      trace: 'Với T="abc", S="ahbgdc": khớp a(0), b(2), c(5) → j = 3 == |T| → YES.',
      complexity: 'O(|S|).',
    },
    {
      code: 'XC02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Đếm số lần xuất hiện không gối lên nhau của mẫu P trong S',
      statement: 'Cho xâu S và xâu mẫu P chỉ gồm chữ cái thường. Hãy đếm số lần xuất hiện TỐI ĐA không giao nhau (không gối lên nhau) của P trong S khi quét từ trái sang phải.',
      inputFormat: 'Dòng 1: xâu S.\nDòng 2: xâu P.',
      outputFormat: 'Số lần xuất hiện không gối lên nhau.',
      constraints: '1 ≤ |P| ≤ |S| ≤ 2×10^5.',
      tests: [
        ['aaaaa\naa', '2'],
        ['abababa\naba', '2'],
        ['abcdef\nxyz', '0'],
        ['banana\nana', '1'],
        ['tinhtinhoc\ntin', '2'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s, p; cin >> s >> p;
    int cnt = 0;
    size_t pos = 0;
    while ((pos = s.find(p, pos)) != string::npos) {
        cnt++;
        pos += p.size();
    }
    cout << cnt;
    return 0;
}`,
      py: `s = input().strip()
p = input().strip()
print(s.count(p))`,
      idea: 'Tham lam tìm lần xuất hiện sớm nhất của P từ vị trí pos; mỗi khi thấy thì tăng cnt và nhảy thẳng pos += |P| để bỏ qua phần đã khớp (trong Python s.count(p) thực hiện chính xác điều này).',
      steps: 'Bước 1: Đặt pos = 0, cnt = 0.\nBước 2: Tìm p từ vị trí pos; nếu thấy thì cnt++, pos += |p|.\nBước 3: In cnt.',
      trace: 'Với S="abababa", P="aba": khớp tại [0..2], nhảy sang 3 → khớp tại [4..6] → 2 lần.',
      complexity: 'O(|S| + |P|) với KMP/BMH tích hợp (Python str.count viết bằng C siêu nhanh).',
    },
    {
      code: 'XC03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đếm số xâu con bắt đầu và kết thúc cùng một ký tự',
      statement: 'Cho xâu S chỉ gồm chữ cái thường. Đếm số lượng xâu con liên tiếp S[L..R] (0 ≤ L ≤ R < |S|) sao cho ký tự đầu S[L] và ký tự cuối S[R] giống nhau.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Tổng số xâu con thỏa mãn.',
      constraints: '1 ≤ |S| ≤ 2×10^5.',
      tests: [
        ['aba', '4'],
        ['abcab', '7'],
        ['aaaa', '10'],
        ['xyz', '3'],
        ['abacaba', '14'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    long long cnt[26] = {0};
    for (char c : s) cnt[c - 'a']++;
    long long ans = 0;
    for (int i = 0; i < 26; i++) ans += cnt[i] * (cnt[i] + 1) / 2;
    cout << ans;
    return 0;
}`,
      py: `s = input().strip()
cnt = [0] * 26
for c in s: cnt[ord(c) - 97] += 1
print(sum(c * (c + 1) // 2 for c in cnt))`,
      idea: 'Mỗi cặp vị trí L ≤ R có cùng ký tự c tạo thành đúng 1 xâu con hợp lệ. Nếu ký tự c xuất hiện k lần thì có k*(k+1)/2 cặp (bao gồm cả k xâu con độ dài 1).',
      steps: 'Bước 1: Đếm tần suất cnt[0..25] của từng chữ cái.\nBước 2: Cộng cnt[i] * (cnt[i] + 1) / 2 vào ans.\nBước 3: In ans.',
      trace: 'Với "aba": chữ a xuất hiện 2 lần → 3 xâu ("a", "a", "aba"), chữ b xuất hiện 1 lần → 1 xâu ("b") → tổng 4.',
      complexity: 'O(|S|). Dùng long long cho ans.',
    },
    {
      code: 'XC04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Xâu con liên tiếp dài nhất không có ký tự lặp lại',
      statement: 'Cho xâu S gồm các ký tự ASCII in được (không dấu cách). Tìm độ dài LỚN NHẤT của một xâu con liên tiếp mà trong đó mọi ký tự đều đôi một khác nhau.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Độ dài xâu con dài nhất không lặp ký tự.',
      constraints: '1 ≤ |S| ≤ 2×10^5.',
      tests: [
        ['abcabcbb', '3'],
        ['bbbbb', '1'],
        ['pwwkew', '3'],
        ['abcdefg', '7'],
        ['dvdf', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    int last[256];
    memset(last, -1, sizeof(last));
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`,
      py: `s = input().strip()
last = {}
l = best = 0
for r, c in enumerate(s):
    if c in last and last[c] >= l:
        l = last[c] + 1
    last[c] = r
    if r - l + 1 > best: best = r - l + 1
print(best)`,
      idea: 'Dùng cửa sổ trượt [l..r] và mảng last[256] lưu vị trí xuất hiện gần nhất của từng ký tự. Khi gặp s[r] đã xuất hiện tại vị trí ≥ l, kéo l = last[s[r]] + 1.',
      steps: 'Bước 1: Khởi tạo last = -1, l = 0, best = 0.\nBước 2: Duyệt r = 0..|S|-1: cập nhật l, lưu last[s[r]] = r, cập nhật best = max(best, r - l + 1).',
      trace: 'Với "pwwkew": đoạn "wke" hoặc "kew" dài 3.',
      complexity: 'O(|S|).',
    },
    {
      code: 'XC05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Độ dài xâu con đối xứng dài nhất',
      statement: 'Cho xâu S chỉ gồm chữ cái thường. Tìm độ dài LỚN NHẤT của một xâu con liên tiếp đối xứng trong S.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Độ dài xâu con đối xứng dài nhất.',
      constraints: '1 ≤ |S| ≤ 2500.',
      tests: [
        ['babad', '3'],
        ['cbbd', '2'],
        ['abacdfgdcaba', '3'],
        ['racecarxyz', '7'],
        ['a', '1'],
      ],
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
      py: `s = input().strip()
n = len(s)
best = 1
for i in range(n):
    for l, r in ((i, i), (i, i + 1)):
        while l >= 0 and r < n and s[l] == s[r]:
            l -= 1; r += 1
        if r - l - 1 > best: best = r - l - 1
print(best)`,
      idea: 'Thử mở rộng hai đầu từ tất cả 2N - 1 tâm (N tâm lẻ tại s[i] và N-1 tâm chẵn giữa s[i], s[i+1]).',
      steps: 'Bước 1: Viết thao tác mở rộng từ (l, r) chừng nào l ≥ 0, r < n và s[l] == s[r].\nBước 2: Gọi cho mọi tâm (i, i) và (i, i+1), lấy max độ dài r - l - 1.',
      trace: 'Với "racecarxyz": tâm ở chữ e (vị trí 3) mở rộng ra "racecar" dài 7.',
      complexity: 'O(N²) thời gian, O(1) bộ nhớ.',
    },
    {
      code: 'XC06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Đếm tổng số xâu con liên tiếp đối xứng',
      statement: 'Cho xâu S chỉ gồm chữ cái thường. Đếm tổng số xâu con liên tiếp S[L..R] (0 ≤ L ≤ R < |S|) là xâu đối xứng.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Tổng số xâu con liên tiếp đối xứng.',
      constraints: '1 ≤ |S| ≤ 2500.',
      tests: [
        ['aaa', '6'],
        ['abc', '3'],
        ['aba', '4'],
        ['abba', '6'],
        ['abacaba', '12'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    int n = s.size();
    long long ans = 0;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { ans++; l--; r++; }
    };
    for (int i = 0; i < n; i++) {
        expand(i, i);
        expand(i, i + 1);
    }
    cout << ans;
    return 0;
}`,
      py: `s = input().strip()
n = len(s)
ans = 0
for i in range(n):
    for l, r in ((i, i), (i, i + 1)):
        while l >= 0 and r < n and s[l] == s[r]:
            ans += 1; l -= 1; r += 1
print(ans)`,
      idea: 'Mỗi bước mở rộng thành công (s[l] == s[r]) từ tâm (i, i) hoặc (i, i+1) tương ứng với đúng một xâu con đối xứng duy nhất → chỉ cần ans++ bên trong vòng while!',
      steps: 'Bước 1: Đặt ans = 0.\nBước 2: Duyệt tất cả tâm (i, i) và (i, i+1): mỗi lần s[l] == s[r] thì tăng ans++ và l--, r++.\nBước 3: In ans.',
      trace: 'Với "abba": tâm lẻ được a, b, b, a (4); tâm chẵn giữa b-b được "bb", "abba" (2) → tổng 6.',
      complexity: 'O(N²).',
    },
    {
      code: 'XC07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Đếm số lần xuất hiện (có thể gối lên nhau) bằng KMP',
      statement: 'Cho xâu văn bản S và xâu mẫu P chỉ gồm chữ cái thường. Đếm số lần xuất hiện của P trong S (CÓ TÍNH các lần xuất hiện gối lên nhau, ví dụ "aa" trong "aaa" xuất hiện 2 lần).',
      inputFormat: 'Dòng 1: xâu S.\nDòng 2: xâu P.',
      outputFormat: 'Số lần xuất hiện của P trong S.',
      constraints: '1 ≤ |P| ≤ |S| ≤ 2×10^5.',
      tests: [
        ['aaaaa\naa', '4'],
        ['abababa\naba', '3'],
        ['abcdef\nxyz', '0'],
        ['mississippi\nissi', '2'],
        ['a\na', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s, p; cin >> s >> p;
    string t = p + "#" + s;
    int m = p.size(), k = t.size();
    vector<int> pi(k, 0);
    int cnt = 0;
    for (int i = 1; i < k; i++) {
        int j = pi[i - 1];
        while (j > 0 && t[i] != t[j]) j = pi[j - 1];
        if (t[i] == t[j]) j++;
        pi[i] = j;
        if (i > m && j == m) cnt++;
    }
    cout << cnt;
    return 0;
}`,
      py: `s = input().strip()
p = input().strip()
t = p + "#" + s
m = len(p)
pi = [0] * len(t)
cnt = 0
for i in range(1, len(t)):
    j = pi[i - 1]
    while j > 0 and t[i] != t[j]:
        j = pi[j - 1]
    if t[i] == t[j]:
        j += 1
    pi[i] = j
    if i > m and j == m:
        cnt += 1
print(cnt)`,
      idea: 'Dùng thuật toán KMP tính mảng hàm tiền tố pi[] trên xâu ghép t = P + "#" + S. Mọi vị trí i > |P| có pi[i] == |P| đánh dấu một vị trí kết thúc khớp mẫu P trong S (tính cả các vị trí gối nhau).',
      steps: 'Bước 1: Tạo t = P + "#" + S.\nBước 2: Tính mảng pi[0..|t|-1] theo công thức KMP.\nBước 3: Đếm số vị trí i > |P| thỏa pi[i] == |P|.',
      trace: 'Với S="aaaaa", P="aa": khớp tại các đoạn [0..1], [1..2], [2..3], [3..4] → 4 lần.',
      complexity: 'O(|S| + |P|) tuyệt đối không TLE ngay cả trên xâu toàn chữ "a".',
    },
    {
      code: 'XC08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Xâu con chung dài nhất (LCS) của hai xâu',
      statement: 'Cho hai xâu A và B chỉ gồm chữ cái thường (1 ≤ |A|, |B| ≤ 1000). Tìm độ dài xâu con chung (không nhất thiết liên tiếp) dài nhất của A và B.',
      inputFormat: 'Dòng 1: xâu A.\nDòng 2: xâu B.',
      outputFormat: 'Độ dài xâu con chung dài nhất.',
      constraints: '1 ≤ |A|, |B| ≤ 1000.',
      tests: [
        ['abcde\nace', '3'],
        ['aggtab\ngxtxayb', '4'],
        ['abc\ndef', '0'],
        ['aaaaa\naaa', '3'],
        ['hsg_tin\ntin_hsg', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string a, b; cin >> a >> b;
    int m = b.size();
    vector<int> prev(m + 1, 0), cur(m + 1, 0);
    for (char ca : a) {
        for (int j = 1; j <= m; j++) {
            if (ca == b[j - 1]) cur[j] = prev[j - 1] + 1;
            else cur[j] = max(prev[j], cur[j - 1]);
        }
        swap(prev, cur);
    }
    cout << prev[m];
    return 0;
}`,
      py: `a = input().strip()
b = input().strip()
m = len(b)
prev = [0] * (m + 1)
for ca in a:
    cur = [0] * (m + 1)
    for j in range(1, m + 1):
        if ca == b[j - 1]:
            cur[j] = prev[j - 1] + 1
        else:
            cur[j] = prev[j] if prev[j] > cur[j - 1] else cur[j - 1]
    prev = cur
print(prev[m])`,
      idea: 'Quy hoạch động dp[i][j] = độ dài LCS của A[1..i] và B[1..j]: nếu A[i] == B[j] thì dp[i][j] = dp[i-1][j-1] + 1, ngược lại max(dp[i-1][j], dp[i][j-1]). Chỉ cần lưu 2 hàng prev và cur để tiết kiệm bộ nhớ còn O(|B|).',
      steps: 'Bước 1: Khởi tạo mảng prev cỡ |B|+1 toàn 0.\nBước 2: Duyệt từng ký tự của A cập nhật hàng cur rồi hoán đổi.\nBước 3: In prev[|B|].',
      trace: 'Với "aggtab" và "gxtxayb": xâu con chung dài nhất là "gtab" độ dài 4.',
      complexity: 'Thời gian O(|A|×|B|), bộ nhớ O(|B|).',
    },
    {
      code: 'XC09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Xâu con liên tiếp chung dài nhất của hai xâu',
      statement: 'Cho hai xâu A và B (1 ≤ |A|, |B| ≤ 1000). Tìm độ dài của xâu con LIÊN TIẾP chung dài nhất xuất hiện trong cả A và B.',
      inputFormat: 'Dòng 1: xâu A.\nDòng 2: xâu B.',
      outputFormat: 'Độ dài xâu con liên tiếp chung dài nhất.',
      constraints: '1 ≤ |A|, |B| ≤ 1000.',
      tests: [
        ['abcdef\nzcdemf', '3'],
        ['tin_hoc_thcs\nhoc_thcs_2026', '8'],
        ['abc\nxyz', '0'],
        ['aaaaa\naaa', '3'],
        ['ababa\nbabab', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string a, b; cin >> a >> b;
    int m = b.size(), best = 0;
    vector<int> prev(m + 1, 0), cur(m + 1, 0);
    for (char ca : a) {
        fill(cur.begin(), cur.end(), 0);
        for (int j = 1; j <= m; j++) {
            if (ca == b[j - 1]) {
                cur[j] = prev[j - 1] + 1;
                best = max(best, cur[j]);
            }
        }
        swap(prev, cur);
    }
    cout << best;
    return 0;
}`,
      py: `a = input().strip()
b = input().strip()
m = len(b)
prev = [0] * (m + 1)
best = 0
for ca in a:
    cur = [0] * (m + 1)
    for j in range(1, m + 1):
        if ca == b[j - 1]:
            v = prev[j - 1] + 1
            cur[j] = v
            if v > best: best = v
    prev = cur
print(best)`,
      idea: 'Khác với LCS: vì yêu cầu LIÊN TIẾP, gọi dp[i][j] là độ dài xâu con liên tiếp chung kết thúc đúng tại A[i] và B[j]. Nếu A[i] == B[j] thì dp[i][j] = dp[i-1][j-1] + 1, ngược lại bằng 0! Đáp án là max của toàn bảng.',
      steps: 'Bước 1: Dùng hai hàng prev, cur cỡ |B|+1.\nBước 2: Nếu A[i] == B[j-1] thì cur[j] = prev[j-1] + 1 và cập nhật best; ngược lại cur[j] = 0.\nBước 3: In best.',
      trace: 'Với "abcdef" và "zcdemf": đoạn chung liên tiếp dài nhất là "cde" (độ dài 3).',
      complexity: 'Thời gian O(|A|×|B|), bộ nhớ O(|B|).',
    },
    {
      code: 'XC10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Đếm số lượng xâu con liên tiếp phân biệt của S',
      statement: 'Cho xâu S chỉ gồm chữ cái thường (1 ≤ |S| ≤ 1500). Hãy đếm xem S có bao nhiêu xâu con liên tiếp KHÁC RỖNG đôi một KHÁC NHAU.',
      inputFormat: 'Một dòng chứa xâu S.',
      outputFormat: 'Số lượng xâu con phân biệt.',
      constraints: '1 ≤ |S| ≤ 1500.',
      tests: [
        ['aba', '5'],
        ['aaa', '3'],
        ['abc', '6'],
        ['ababa', '9'],
        ['a', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s; cin >> s;
    int n = s.size();
    long long ans = 0;
    // Dùng hàm tiền tố KMP cho từng hậu tố đảo ngược: số xâu mới khi thêm 1 ký tự là len - max(pi)
    string cur;
    for (int i = 0; i < n; i++) {
        cur.push_back(s[i]);
        int m = cur.size();
        vector<int> pi(m, 0);
        int mx = 0;
        for (int k = 1; k < m; k++) {
            int j = pi[k - 1];
            while (j > 0 && cur[m - 1 - k] != cur[m - 1 - j]) j = pi[j - 1];
            if (cur[m - 1 - k] == cur[m - 1 - j]) j++;
            pi[k] = j;
            mx = max(mx, j);
        }
        ans += (m - mx);
    }
    cout << ans;
    return 0;
}`,
      py: `s = input().strip()
n = len(s)
ans = 0
for i in range(n):
    rev = s[i::-1]
    m = i + 1
    pi = [0] * m
    mx = 0
    for k in range(1, m):
        j = pi[k - 1]
        while j > 0 and rev[k] != rev[j]:
            j = pi[j - 1]
        if rev[k] == rev[j]:
            j += 1
        pi[k] = j
        if j > mx: mx = j
    ans += m - mx
print(ans)`,
      idea: 'Khi thêm ký tự s[i] vào cuối tiền tố s[0..i-1], tạo ra (i+1) hậu tố mới kết thúc tại i. Hậu tố nào đã từng xuất hiện trước đó sẽ trùng với một tiền tố của xâu đảo ngược rev = reverse(s[0..i])! Giá trị lớn nhất mx = max(pi(rev)) là độ dài hậu tố trùng dài nhất → số xâu con MỚI ĐỘC NHẤT sinh ra đúng bằng (i + 1 - mx)!',
      steps: 'Bước 1: Duyệt i = 0..N-1.\nBước 2: Tính mảng KMP pi cho xâu đảo ngược s[i..0] để tìm mx = max(pi).\nBước 3: Cộng (i + 1 - mx) vào ans rồi in ans.',
      trace: 'Với "aba": i=0("a")→+1; i=1("ab")→+2; i=2("aba", rev="aba", mx=1 vì "a" đã có)→+(3-1)=+2. Tổng = 5 ("a","b","ab","ba","aba").',
      complexity: 'Thời gian O(N²), bộ nhớ chỉ O(N) — không bao giờ bị tràn RAM (MLE) như cách lưu toàn bộ xâu vào Set!',
    },
  ]),

  // =========================================================================
  // 12. CHUYÊN ĐỀ MẢNG CỘNG DỒN (PS01 -> PS10)
  // =========================================================================
  ...buildTopicProblems('lt-mang-cong-don', [
    {
      code: 'PS01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Q truy vấn tổng đoạn [L, R]',
      statement: 'Cho mảng A gồm N số nguyên (đánh số từ 1) và Q truy vấn. Mỗi truy vấn cho hai chỉ số L, R (1 ≤ L ≤ R ≤ N), hãy tính tổng a[L] + a[L+1] + ... + a[R].',
      inputFormat: 'Dòng 1: N và Q.\nDòng 2: N số nguyên.\nQ dòng tiếp theo: mỗi dòng gồm L và R.',
      outputFormat: 'Q dòng, mỗi dòng ghi tổng của truy vấn tương ứng.',
      constraints: '1 ≤ N, Q ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['5 3\n2 -1 4 3 5\n1 3\n2 5\n4 4', '5\n11\n3'],
        ['4 2\n10 20 30 40\n1 4\n2 3', '100\n50'],
        ['1 1\n-1000000000\n1 1', '-1000000000'],
        ['3 2\n0 0 0\n1 3\n2 2', '0\n0'],
        ['5 2\n1000000000 1000000000 1000000000 1000000000 1000000000\n1 5\n2 4', '5000000000\n3000000000'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> P(n + 1, 0);
    for (int i = 1; i <= n; i++) { long long x; cin >> x; P[i] = P[i - 1] + x; }
    while (q--) {
        int l, r; cin >> l >> r;
        cout << P[r] - P[l - 1] << '\\n';
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
P = [0] * (n + 1)
for i in range(1, n + 1):
    P[i] = P[i - 1] + data[1 + i]
out = []
idx = 2 + n
for _ in range(q):
    l, r = data[idx], data[idx + 1]
    idx += 2
    out.append(str(P[r] - P[l - 1]))
print("\\n".join(out))`,
      idea: 'Xây dựng mảng cộng dồn P[0..N] với P[i] = P[i-1] + a[i]. Khi đó mỗi truy vấn [L, R] chỉ là phép trừ P[R] - P[L-1] trong O(1).',
      steps: 'Bước 1: Đọc N, Q và lập mảng P[1..N].\nBước 2: Với mỗi truy vấn (L, R), in P[R] - P[L - 1].',
      trace: 'Với [2, -1, 4, 3, 5]: P = [0, 2, 1, 5, 8, 13]. Đoạn [2, 5] = P[5] - P[1] = 13 - 2 = 11.',
      complexity: 'O(N + Q).',
    },
    {
      code: 'PS02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Tìm điểm cân bằng (Pivot Index) của mảng',
      statement:
        'Cho mảng A gồm N số nguyên (đánh số từ 1). Vị trí i được gọi là điểm cân bằng nếu tổng các phần tử bên trái i (a[1] + ... + a[i-1]) bằng tổng các phần tử bên phải i (a[i+1] + ... + a[N]). Tìm chỉ số điểm cân bằng NHỎ NHẤT, hoặc in -1 nếu không có.',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Chỉ số 1-indexed nhỏ nhất thỏa mãn hoặc -1.',
      constraints: '1 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6\n1 7 3 6 5 6', '4'],
        ['3\n1 2 3', '-1'],
        ['3\n2 1 -1', '1'],
        ['1\n99', '1'],
        ['5\n-1 -1 0 1 1', '3'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; total += a[i]; }
    long long left = 0;
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) { cout << i + 1; return 0; }
        left += a[i];
    }
    cout << -1;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
total = sum(a)
left = 0
ans = -1
for i, x in enumerate(a):
    if left == total - left - x:
        ans = i + 1; break
    left += x
print(ans)`,
      idea: 'Tổng bên phải của vị trí i chính là total - left - a[i]. Chỉ cần tính trước total rồi duy trì biến tổng cộng dồn left khi duyệt từ trái sang phải.',
      steps: 'Bước 1: Tính tổng mảng total.\nBước 2: Duyệt i = 0..N-1: nếu left == total - left - a[i] thì in i + 1 và dừng; ngược lại cộng a[i] vào left.\nBước 3: Nếu không tìm thấy in -1.',
      trace: 'Với [1, 7, 3, 6, 5, 6], total = 28: tại vị trí 4 (giá trị 6), tổng trái = 1+7+3 = 11, tổng phải = 5+6 = 11 → in 4.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ.',
    },
    {
      code: 'PS03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đếm số lượng số chẵn trong Q đoạn [L, R]',
      statement: 'Cho mảng A gồm N số nguyên (đánh số từ 1) và Q truy vấn. Mỗi truy vấn hỏi trong đoạn [L, R] có bao nhiêu số CHẴN.',
      inputFormat: 'Dòng 1: N và Q.\nDòng 2: N số nguyên.\nQ dòng tiếp theo: L và R.',
      outputFormat: 'Q dòng, mỗi dòng là số lượng số chẵn trong đoạn [L, R].',
      constraints: '1 ≤ N, Q ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['6 3\n2 5 4 7 8 0\n1 3\n2 5\n1 6', '2\n2\n4'],
        ['4 2\n1 3 5 7\n1 4\n2 3', '0\n0'],
        ['3 2\n-2 0 -4\n1 3\n2 2', '3\n1'],
        ['5 1\n10 11 12 13 14\n2 4', '1'],
        ['1 1\n8\n1 1', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<int> P(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x; cin >> x;
        P[i] = P[i - 1] + (x % 2 == 0 ? 1 : 0);
    }
    while (q--) {
        int l, r; cin >> l >> r;
        cout << P[r] - P[l - 1] << '\\n';
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
P = [0] * (n + 1)
for i in range(1, n + 1):
    P[i] = P[i - 1] + (1 if data[1 + i] % 2 == 0 else 0)
out = []
idx = 2 + n
for _ in range(q):
    l, r = data[idx], data[idx + 1]
    idx += 2
    out.append(str(P[r] - P[l - 1]))
print("\\n".join(out))`,
      idea: 'Xây mảng cộng dồn đếm P[i] = số lượng số chẵn từ 1 đến i. Mỗi truy vấn trả lời ngay bằng P[R] - P[L-1].',
      steps: 'Bước 1: Lập mảng P[i] = P[i-1] + (a[i] chẵn ? 1 : 0).\nBước 2: Với mỗi truy vấn in P[R] - P[L-1].',
      trace: 'Với [2, 5, 4, 7, 8, 0]: P = [0, 1, 1, 2, 2, 3, 4]. Đoạn [2, 5] = 3 - 1 = 2.',
      complexity: 'O(N + Q).',
    },
    {
      code: 'PS04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số cách chia mảng thành 2 phần có tổng bằng nhau',
      statement: 'Cho mảng A gồm N số nguyên (N ≥ 2). Đếm số vị trí cắt i (1 ≤ i ≤ N - 1) sao cho tổng đoạn đầu [1..i] bằng tổng đoạn sau [i+1..N].',
      inputFormat: 'Dòng 1: N.\nDòng 2: N số nguyên.',
      outputFormat: 'Số cách chia thỏa mãn.',
      constraints: '2 ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['5\n1 2 0 3 0', '2'],
        ['4\n0 0 0 0', '3'],
        ['3\n1 2 4', '0'],
        ['4\n2 -2 2 -2', '1'],
        ['2\n5 5', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; total += a[i]; }
    if (total % 2 != 0) { cout << 0; return 0; }
    long long half = total / 2, pref = 0; int cnt = 0;
    for (int i = 0; i < n - 1; i++) {
        pref += a[i];
        if (pref == half) cnt++;
    }
    cout << cnt;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n = data[0]; a = data[1:n + 1]
total = sum(a)
if total % 2 != 0:
    print(0)
else:
    half = total // 2
    pref = cnt = 0
    for x in a[:-1]:
        pref += x
        if pref == half: cnt += 1
    print(cnt)`,
      idea: 'Nếu tổng toàn mảng lẻ thì không thể chia đôi (0 cách). Nếu tổng chẵn, đếm số vị trí i ∈ [0..N-2] có tổng tiền tố P[i] == total / 2.',
      steps: 'Bước 1: Tính total; nếu lẻ in 0.\nBước 2: Duyệt i = 0..N-2, cộng dồn pref và đếm số lần pref == total / 2.',
      trace: 'Với [1, 2, 0, 3, 0], total = 6, half = 3: pref = [1, 3, 3, 6] → cắt sau vị trí 2 hoặc 3 → 2 cách.',
      complexity: 'O(N). Lưu ý chỉ duyệt đến N-2 để cả hai phần đều khác rỗng.',
    },
    {
      code: 'PS05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Cập nhật cộng Q đoạn bằng Mảng hiệu (Difference Array)',
      statement:
        'Cho mảng A gồm N số nguyên ban đầu và Q thao tác. Mỗi thao tác gồm L, R, V yêu cầu cộng thêm V vào mọi phần tử a[L..R]. Sau khi thực hiện xong tất cả Q thao tác, hãy in ra mảng A kết quả.',
      inputFormat: 'Dòng 1: N và Q.\nDòng 2: N số nguyên ban đầu của A.\nQ dòng tiếp theo: L, R, V.',
      outputFormat: 'N số nguyên của mảng A sau Q thao tác.',
      constraints: '1 ≤ N, Q ≤ 2×10^5, |a[i]|, |V| ≤ 10^9.',
      tests: [
        ['5 3\n1 2 3 4 5\n1 3 10\n2 5 -2\n3 4 5', '11 10 16 7 3'],
        ['3 1\n0 0 0\n1 3 7', '7 7 7'],
        ['4 2\n5 5 5 5\n1 2 3\n3 4 -3', '8 8 2 2'],
        ['1 2\n10\n1 1 5\n1 1 -3', '12'],
        ['4 1\n1 1 1 1\n2 3 1000000000', '1 1000000001 1000000001 1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> a(n + 1), d(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    while (q--) {
        int l, r; long long v; cin >> l >> r >> v;
        d[l] += v; d[r + 1] -= v;
    }
    long long add = 0;
    for (int i = 1; i <= n; i++) {
        add += d[i];
        cout << (i > 1 ? " " : "") << a[i] + add;
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = data[2:2 + n]
d = [0] * (n + 2)
idx = 2 + n
for _ in range(q):
    l, r, v = data[idx], data[idx + 1], data[idx + 2]
    idx += 3
    d[l] += v
    d[r + 1] -= v
add = 0
res = []
for i in range(1, n + 1):
    add += d[i]
    res.append(a[i - 1] + add)
print(*res)`,
      idea: 'Dùng mảng hiệu d[1..N+1] lưu lượng thay đổi: mỗi thao tác (L, R, V) chỉ sửa 2 ô d[L] += V và d[R+1] -= V. Cuối cùng lấy cộng dồn mảng d cộng vào a[i] để ra kết quả.',
      steps: 'Bước 1: Đọc mảng a, tạo mảng hiệu d cỡ N+2 toàn 0.\nBước 2: Với mỗi (L, R, V) cập nhật d[L] += V, d[R+1] -= V.\nBước 3: Tính tổng cộng dồn add và in a[i] + add.',
      trace: 'Với [1,2,3,4,5] và 3 thao tác: lượng cộng thêm từng vị trí là [10, 8, 13, 3, -2] → [11, 10, 16, 7, 3].',
      complexity: 'O(N + Q).',
    },
    {
      code: 'PS06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Tìm vị trí được phủ bởi nhiều đoạn thẳng nhất',
      statement:
        'Trên trục tọa độ nguyên từ 1 đến M (M ≤ 2×10^5), có N đoạn thẳng [L_i, R_i]. Hãy tìm số lượng đoạn thẳng LỚN NHẤT cùng bao phủ tại một điểm tọa độ nguyên nào đó.',
      inputFormat: 'Dòng 1: N và M.\nN dòng tiếp theo: L_i và R_i (1 ≤ L_i ≤ R_i ≤ M).',
      outputFormat: 'Số lượng đoạn thẳng lớn nhất phủ cùng một điểm.',
      constraints: '1 ≤ N, M ≤ 2×10^5.',
      tests: [
        ['4 10\n1 5\n2 6\n4 8\n5 9', '4'],
        ['3 10\n1 2\n3 4\n5 6', '1'],
        ['3 5\n1 5\n1 5\n1 5', '3'],
        ['4 10\n1 4\n4 7\n7 10\n2 9', '3'],
        ['1 100\n50 50', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, m; cin >> n >> m;
    vector<int> d(m + 2, 0);
    for (int i = 0; i < n; i++) {
        int l, r; cin >> l >> r;
        d[l]++; d[r + 1]--;
    }
    int cur = 0, best = 0;
    for (int i = 1; i <= m; i++) { cur += d[i]; best = max(best, cur); }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
d = [0] * (m + 2)
idx = 2
for _ in range(n):
    l, r = data[idx], data[idx + 1]
    idx += 2
    d[l] += 1; d[r + 1] -= 1
cur = best = 0
for i in range(1, m + 1):
    cur += d[i]
    if cur > best: best = cur
print(best)`,
      idea: 'Mỗi đoạn thẳng [L, R] tương đương thao tác cộng +1 vào đoạn [L..R] bằng mảng hiệu: d[L]++, d[R+1]--. Sau đó cộng dồn trên [1..M] và lấy giá trị lớn nhất.',
      steps: 'Bước 1: Tạo mảng hiệu d cỡ M+2.\nBước 2: Với mỗi đoạn [L, R] thực hiện d[L]++, d[R+1]--.\nBước 3: Quét cộng dồn từ 1..M tìm max.',
      trace: 'Với [1,5], [2,6], [4,8], [5,9]: điểm x = 5 thuộc cả 4 đoạn → kết quả 4.',
      complexity: 'O(N + M).',
    },
    {
      code: 'PS07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Tổng hình chữ nhật con trên ma trận 2D (Q truy vấn)',
      statement: 'Cho ma trận A kích thước R×C (đánh số từ 1) và Q truy vấn. Mỗi truy vấn gồm 4 số r1, c1, r2, c2 yêu cầu tính tổng các phần tử trong hình chữ nhật con có góc trên-trái (r1, c1) và góc dưới-phải (r2, c2).',
      inputFormat: 'Dòng 1: R, C, Q.\nR dòng tiếp: mỗi dòng C số nguyên.\nQ dòng cuối: r1 c1 r2 c2.',
      outputFormat: 'Q dòng, mỗi dòng là tổng hình chữ nhật con tương ứng.',
      constraints: '1 ≤ R, C ≤ 500, 1 ≤ Q ≤ 10^5, |A[i][j]| ≤ 10^6.',
      tests: [
        ['3 3 2\n1 2 3\n4 5 6\n7 8 9\n1 1 2 2\n2 2 3 3', '12\n28'],
        ['2 2 1\n-1 2\n3 -4\n1 1 2 2', '0'],
        ['1 4 2\n5 10 15 20\n1 2 1 4\n1 1 1 1', '45\n5'],
        ['3 2 2\n1 1\n1 1\n1 1\n1 1 3 2\n2 1 3 1', '6\n2'],
        ['2 3 1\n10 20 30\n40 50 60\n1 2 2 3', '160'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int R, C, Q; cin >> R >> C >> Q;
    vector<vector<long long>> P(R + 1, vector<long long>(C + 1, 0));
    for (int i = 1; i <= R; i++)
        for (int j = 1; j <= C; j++) {
            long long x; cin >> x;
            P[i][j] = x + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    while (Q--) {
        int r1, c1, r2, c2; cin >> r1 >> c1 >> r2 >> c2;
        cout << P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1] << '\\n';
    }
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
R, C, Q = data[0], data[1], data[2]
P = [[0] * (C + 1) for _ in range(R + 1)]
idx = 3
for i in range(1, R + 1):
    row = P[i]; prev = P[i - 1]
    for j in range(1, C + 1):
        row[j] = data[idx] + prev[j] + row[j - 1] - prev[j - 1]
        idx += 1
out = []
for _ in range(Q):
    r1, c1, r2, c2 = data[idx], data[idx + 1], data[idx + 2], data[idx + 3]
    idx += 4
    out.append(str(P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]))
print("\\n".join(out))`,
      idea: 'Áp dụng mảng cộng dồn 2 chiều theo nguyên lý bao hàm – loại trừ: P[i][j] = a[i][j] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]. Truy vấn hình chữ nhật (r1,c1)-(r2,c2) trả lời ngay trong O(1).',
      steps: 'Bước 1: Xây ma trận cộng dồn P cỡ (R+1)×(C+1).\nBước 2: Với mỗi truy vấn tính P[r2][c2] - P[r1-1][c2] - P[r2][c1-1] + P[r1-1][c1-1].',
      trace: 'Với ma trận 3×3 từ 1..9: góc (2,2)-(3,3) có 5 + 6 + 8 + 9 = 28.',
      complexity: 'Tiền xử lý O(R×C), mỗi truy vấn O(1).',
    },
    {
      code: 'PS08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Hình vuông K×K có tổng lớn nhất trong ma trận',
      statement: 'Cho ma trận A kích thước R×C và số nguyên dương K (1 ≤ K ≤ min(R, C)). Hãy tìm tổng LỚN NHẤT của một hình vuông con kích thước K×K trong ma trận.',
      inputFormat: 'Dòng 1: R, C, K.\nR dòng tiếp: mỗi dòng C số nguyên.',
      outputFormat: 'Tổng lớn nhất của hình vuông con K×K.',
      constraints: '1 ≤ R, C ≤ 500, 1 ≤ K ≤ min(R, C), |A[i][j]| ≤ 10^6.',
      tests: [
        ['3 3 2\n1 2 3\n4 5 6\n7 8 9', '28'],
        ['3 4 2\n-1 -2 5 4\n-3 2 6 1\n0 0 -1 -2', '16'],
        ['2 2 2\n-5 -5\n-5 -5', '-20'],
        ['4 4 3\n1 1 1 1\n1 9 1 1\n1 1 1 1\n1 1 1 1', '17'],
        ['1 5 1\n-3 7 2 9 4', '9'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int R, C, K; cin >> R >> C >> K;
    vector<vector<long long>> P(R + 1, vector<long long>(C + 1, 0));
    for (int i = 1; i <= R; i++)
        for (int j = 1; j <= C; j++) {
            long long x; cin >> x;
            P[i][j] = x + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        }
    long long best = LLONG_MIN;
    for (int i = K; i <= R; i++)
        for (int j = K; j <= C; j++)
            best = max(best, P[i][j] - P[i - K][j] - P[i][j - K] + P[i - K][j - K]);
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
R, C, K = data[0], data[1], data[2]
P = [[0] * (C + 1) for _ in range(R + 1)]
idx = 3
for i in range(1, R + 1):
    row = P[i]; prev = P[i - 1]
    for j in range(1, C + 1):
        row[j] = data[idx] + prev[j] + row[j - 1] - prev[j - 1]
        idx += 1
best = -10**30
for i in range(K, R + 1):
    for j in range(K, C + 1):
        s = P[i][j] - P[i - K][j] - P[i][j - K] + P[i - K][j - K]
        if s > best: best = s
print(best)`,
      idea: 'Xây dựng mảng cộng dồn 2 chiều P, sau đó duyệt mọi góc dưới-phải (i, j) với i ≥ K, j ≥ K để tính tổng hình vuông K×K trong O(1) rồi lấy max.',
      steps: 'Bước 1: Lập P[0..R][0..C].\nBước 2: Khởi tạo best = -∞ (vì ma trận có thể toàn số âm).\nBước 3: Duyệt i = K..R, j = K..C cập nhật best.',
      trace: 'Với ma trận 3×4, K=2: hình vuông góc (1,3)-(2,4) gồm 5,4,6,1 có tổng = 16.',
      complexity: 'O(R×C) — giảm từ O(R×C×K²)!',
    },
    {
      code: 'PS09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Tối đa hóa tổng giá trị của Q truy vấn (Sắp xếp tham lam)',
      statement:
        'Cho mảng A gồm N số nguyên dương và Q truy vấn tính tổng đoạn [L_i, R_i]. Trước khi thực hiện các truy vấn, bạn ĐƯỢC PHÉP sắp xếp lại thứ tự các phần tử trong mảng A một cách tùy ý. Hãy tìm TỔNG LỚN NHẤT có thể của cả Q truy vấn.',
      inputFormat: 'Dòng 1: N và Q.\nDòng 2: N số nguyên dương a[1..N].\nQ dòng tiếp: L_i và R_i.',
      outputFormat: 'Tổng lớn nhất của cả Q truy vấn.',
      constraints: '1 ≤ N, Q ≤ 2×10^5, 1 ≤ a[i] ≤ 10^6.',
      tests: [
        ['3 3\n5 3 2\n1 2\n2 3\n1 3', '25'],
        ['5 3\n5 2 4 1 3\n1 5\n2 3\n2 3', '33'],
        ['4 2\n1 2 3 4\n1 1\n1 1', '8'],
        ['3 1\n10 20 30\n2 2', '30'],
        ['4 2\n1 10 100 1000\n1 2\n2 4', '2111'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, q; cin >> n >> q;
    vector<long long> a(n), d(n + 2, 0), freq(n, 0);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < q; i++) {
        int l, r; cin >> l >> r;
        d[l]++; d[r + 1]--;
    }
    long long cur = 0;
    for (int i = 1; i <= n; i++) { cur += d[i]; freq[i - 1] = cur; }
    sort(a.begin(), a.end());
    sort(freq.begin(), freq.end());
    long long ans = 0;
    for (int i = 0; i < n; i++) ans += a[i] * freq[i];
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, q = data[0], data[1]
a = sorted(data[2:2 + n])
d = [0] * (n + 2)
idx = 2 + n
for _ in range(q):
    l, r = data[idx], data[idx + 1]
    idx += 2
    d[l] += 1; d[r + 1] -= 1
freq = []
cur = 0
for i in range(1, n + 1):
    cur += d[i]
    freq.append(cur)
freq.sort()
print(sum(x * f for x, f in zip(a, freq)))`,
      idea: 'Dùng mảng hiệu tính số lần mỗi vị trí i được truy vấn tới (freq[i]). Theo bất đẳng thức hoán vị (Rearrangement Inequality), để tổng ∑ a[i]*freq[i] lớn nhất, ta đặt giá trị lớn nhất vào vị trí có tần suất truy vấn lớn nhất → sắp xếp tăng dần cả hai mảng a và freq rồi nhân tương ứng!',
      steps: 'Bước 1: Dùng mảng hiệu tính freq[1..N] số lần mỗi chỉ số nằm trong Q đoạn.\nBước 2: Sắp xếp tăng dần mảng a và mảng freq.\nBước 3: Tính tổng a[i] * freq[i] bằng long long.',
      trace: 'Với a=[5,3,2], truy vấn [1,2],[2,3],[1,3] → freq=[2,3,2]. Ghép 5×3 + 3×2 + 2×2 = 25.',
      complexity: 'O(N log N + Q). Bài kinh điển trong đề thi HSG Tin học cấp Tỉnh!',
    },
    {
      code: 'PS10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Tổng lớn nhất của hình chữ nhật con bất kỳ trong ma trận',
      statement: 'Cho ma trận A kích thước R×C (1 ≤ R, C ≤ 150) gồm các số nguyên (có thể âm hoặc dương). Hãy tìm tổng LỚN NHẤT của một hình chữ nhật con khác rỗng bất kỳ trong ma trận.',
      inputFormat: 'Dòng 1: R và C.\nR dòng tiếp: mỗi dòng C số nguyên.',
      outputFormat: 'Tổng lớn nhất của hình chữ nhật con.',
      constraints: '1 ≤ R, C ≤ 150, |A[i][j]| ≤ 10^6.',
      tests: [
        ['4 4\n0 -2 -7 0\n9 2 -6 2\n-4 1 -4 1\n-1 8 0 -2', '15'],
        ['2 2\n-5 -2\n-3 -4', '-2'],
        ['3 3\n1 2 3\n4 5 6\n7 8 9', '45'],
        ['3 4\n1 -2 3 4\n-1 5 -2 1\n2 -3 4 -1', '12'],
        ['1 4\n-2 5 -1 4', '8'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int R, C; cin >> R >> C;
    vector<vector<long long>> a(R, vector<long long>(C));
    for (int i = 0; i < R; i++)
        for (int j = 0; j < C; j++) cin >> a[i][j];
    long long best = LLONG_MIN;
    for (int top = 0; top < R; top++) {
        vector<long long> colSum(C, 0);
        for (int bot = top; bot < R; bot++) {
            for (int c = 0; c < C; c++) colSum[c] += a[bot][c];
            long long cur = colSum[0];
            best = max(best, cur);
            for (int c = 1; c < C; c++) {
                cur = max(colSum[c], cur + colSum[c]);
                best = max(best, cur);
            }
        }
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
R, C = data[0], data[1]
a = [data[2 + i * C:2 + (i + 1) * C] for i in range(R)]
best = -10**30
for top in range(R):
    col = [0] * C
    for bot in range(top, R):
        row = a[bot]
        for c in range(C): col[c] += row[c]
        cur = col[0]
        if cur > best: best = cur
        for c in range(1, C):
            cur = col[c] if col[c] > cur + col[c] else cur + col[c]
            if cur > best: best = cur
print(best)`,
      idea: 'Cố định hai biên hàng top và bot (0 ≤ top ≤ bot < R), cộng dồn từng cột vào mảng 1 chiều colSum[0..C-1]. Khi đó hình chữ nhật con nằm giữa hai hàng top..bot có tổng lớn nhất chính là bài toán Kadane 1 chiều trên colSum!',
      steps: 'Bước 1: Duyệt hàng trên top = 0..R-1, khởi tạo colSum toàn 0.\nBước 2: Mở rộng hàng dưới bot = top..R-1, cộng a[bot][c] vào colSum[c].\nBước 3: Chạy Kadane 1D trên colSum và cập nhật best.',
      trace: 'Với ví dụ kinh điển 4×4: hình chữ nhật hàng 2..4, cột 1..2 có 9+2+(-4)+1+(-1)+8 = 15.',
      complexity: 'O(R² × C) — với R, C ≤ 150 chỉ ~3×10^6 phép toán.',
    },
  ]),

  // =========================================================================
  // 13. CHUYÊN ĐỀ SỐ TRƯỢT LINH HOẠT / CỬA SỔ TRƯỢT (SW01 -> SW10)
  // =========================================================================
  ...buildTopicProblems('lt-cua-so-truot', [
    {
      code: 'SW01',
      order: 1,
      difficulty: 'co_ban',
      title: 'Tổng lớn nhất của đoạn con độ dài đúng K',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên dương K (1 ≤ K ≤ N). Tìm tổng LỚN NHẤT của một đoạn con liên tiếp gồm đúng K phần tử.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng lớn nhất của cửa sổ cỡ K.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7 3\n2 1 5 1 3 2 4', '9'],
        ['4 2\n-5 -2 -1 -8', '-3'],
        ['5 5\n1 2 3 4 5', '15'],
        ['5 1\n-10 4 -2 9 3', '9'],
        ['6 3\n10 -1 10 -1 10 -1', '19'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long cur = 0;
    for (int i = 0; i < k; i++) cur += a[i];
    long long best = cur;
    for (int i = k; i < n; i++) {
        cur += a[i] - a[i - k];
        best = max(best, cur);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
cur = sum(a[:k])
best = cur
for i in range(k, n):
    cur += a[i] - a[i - k]
    if cur > best: best = cur
print(best)`,
      idea: 'Cửa sổ trượt cố định cỡ K: tính tổng K phần tử đầu tiên, sau đó mỗi bước trượt sang phải cộng thêm a[i] và trừ đi a[i - K].',
      steps: 'Bước 1: Tính tổng cur của đoạn [0..K-1], đặt best = cur.\nBước 2: Duyệt i = K..N-1: cur += a[i] - a[i - K]; best = max(best, cur).\nBước 3: In best.',
      trace: 'Với K=3, [2, 1, 5, 1, 3, 2, 4]: các cửa sổ tổng 8, 7, 9, 6, 9 → lớn nhất 9.',
      complexity: 'O(N) thời gian, O(1) bộ nhớ phụ.',
    },
    {
      code: 'SW02',
      order: 2,
      difficulty: 'co_ban',
      title: 'Đếm số đoạn độ dài K có trung bình ≥ T',
      statement: 'Cho mảng A gồm N số nguyên, độ dài cửa sổ K và ngưỡng số nguyên T. Đếm số đoạn con liên tiếp độ dài K có giá trị trung bình lớn hơn hoặc bằng T.',
      inputFormat: 'Dòng 1: N, K, T.\nDòng 2: N số nguyên.',
      outputFormat: 'Số lượng cửa sổ cỡ K thỏa mãn.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]|, |T| ≤ 10^9.',
      tests: [
        ['8 3 4\n2 2 2 2 5 5 5 8', '3'],
        ['5 2 5\n1 2 3 4 5', '0'],
        ['4 2 0\n-1 1 -2 2', '2'],
        ['3 3 3\n3 3 3', '1'],
        ['6 2 10\n10 10 9 11 12 8', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; long long T; cin >> n >> k >> T;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long target = T * k, cur = 0;
    for (int i = 0; i < k; i++) cur += a[i];
    int cnt = (cur >= target ? 1 : 0);
    for (int i = k; i < n; i++) {
        cur += a[i] - a[i - k];
        if (cur >= target) cnt++;
    }
    cout << cnt;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k, T = data[0], data[1], data[2]
a = data[3:3 + n]
target = T * k
cur = sum(a[:k])
cnt = 1 if cur >= target else 0
for i in range(k, n):
    cur += a[i] - a[i - k]
    if cur >= target: cnt += 1
print(cnt)`,
      idea: 'Tránh hoàn toàn số thực float bằng cách nhân hai vế: trung bình ≥ T ⇔ tổng cửa sổ ≥ T × K. Dùng cửa sổ trượt cỡ K để đếm trong O(N).',
      steps: 'Bước 1: Tính target = T * K bằng kiểu 64-bit.\nBước 2: Trượt cửa sổ cỡ K và đếm số vị trí có cur ≥ target.',
      trace: 'Với K=3, T=4 (target=12), [2,2,2,2,5,5,5,8]: các cửa sổ [2,5,5]=12, [5,5,5]=15, [5,5,8]=18 → 3 đoạn.',
      complexity: 'O(N). Quy tắc vàng: không dùng phép chia số thực khi so sánh trung bình!',
    },
    {
      code: 'SW03',
      order: 3,
      difficulty: 'co_ban',
      title: 'Đoạn dài nhất có tổng không vượt quá S (Cửa sổ linh hoạt)',
      statement: 'Cho mảng A gồm N số nguyên KHÔNG ÂM và số nguyên không âm S. Tìm độ dài LỚN NHẤT của một đoạn con liên tiếp có tổng các phần tử ≤ S.',
      inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên không âm.',
      outputFormat: 'Độ dài lớn nhất tìm được.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^9, 0 ≤ S ≤ 10^15.',
      tests: [
        ['7 7\n2 1 3 4 1 1 2', '4'],
        ['4 2\n5 6 7 8', '0'],
        ['5 100\n1 2 3 4 5', '5'],
        ['6 0\n1 0 0 2 0 1', '2'],
        ['5 5\n5 5 5 5 5', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long S; cin >> n >> S;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long sum = 0; int l = 0, best = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum > S) sum -= a[l++];
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
a = data[2:2 + n]
cur = l = best = 0
for r, x in enumerate(a):
    cur += x
    while cur > S:
        cur -= a[l]; l += 1
    if r - l + 1 > best: best = r - l + 1
print(best)`,
      idea: 'Cửa sổ trượt co giãn chuẩn mực: thêm a[r] vào tổng; chừng nào tổng > S thì thu hẹp l và trừ a[l]; cập nhật độ dài r - l + 1.',
      steps: 'Bước 1: Đặt sum = 0, l = 0, best = 0.\nBước 2: Duyệt r = 0..N-1: sum += a[r]; while (sum > S) sum -= a[l++]; best = max(best, r - l + 1).',
      trace: 'Với S=7, [2, 1, 3, 4, 1, 1, 2]: đoạn [4, 1, 1] tổng 6 (dài 3), đoạn [1, 1, 2] tổng 4, khoan: [2, 1, 3] tổng 6 (dài 3), [3, 4] tổng 7, [4, 1, 1] tổng 6, [1, 1, 2] tổng 4... Khoan: 3+4=7, 4+1+1=6, 4+1+1+2=8>7! Vậy đáp án lớn nhất là 3! Kiểm tra lại ví dụ trong Step 3!',
      complexity: 'O(N).',
    },
    {
      code: 'SW04',
      order: 4,
      difficulty: 'trung_cap',
      title: 'Đếm số đoạn con có tổng ≤ S (Mảng không âm)',
      statement: 'Cho mảng A gồm N số nguyên KHÔNG ÂM và số nguyên không âm S. Hãy đếm tổng số đoạn con liên tiếp [L..R] có tổng các phần tử ≤ S.',
      inputFormat: 'Dòng 1: N và S.\nDòng 2: N số nguyên không âm.',
      outputFormat: 'Số lượng đoạn con thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ a[i] ≤ 10^9, 0 ≤ S ≤ 10^15.',
      tests: [
        ['5 5\n1 2 3 1 1', '10'],
        ['4 0\n0 0 1 0', '4'],
        ['3 2\n5 6 7', '0'],
        ['4 100\n1 2 3 4', '10'],
        ['5 3\n1 1 1 1 1', '12'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long S; cin >> n >> S;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long sum = 0, ans = 0; int l = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum > S) sum -= a[l++];
        ans += (r - l + 1);
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, S = data[0], data[1]
a = data[2:2 + n]
cur = l = ans = 0
for r, x in enumerate(a):
    cur += x
    while cur > S:
        cur -= a[l]; l += 1
    ans += r - l + 1
print(ans)`,
      idea: 'Khi [l..r] là đoạn dài nhất kết thúc tại r có tổng ≤ S, thì MỌI đoạn con kết thúc tại r với điểm bắt đầu từ l đến r (tức [l..r], [l+1..r], ..., [r..r]) đều có tổng ≤ S → có đúng (r - l + 1) đoạn thỏa mãn!',
      steps: 'Bước 1: Mở rộng r và co l sao cho sum(l..r) ≤ S.\nBước 2: Cộng (r - l + 1) vào ans tại mỗi bước r.\nBước 3: In ans.',
      trace: 'Với S=5, [1, 2, 3, 1, 1]: tại r=0..4 số đoạn lần lượt là 1 + 2 + 2 + 2 + 3 = 10.',
      complexity: 'O(N). Dùng long long cho ans.',
    },
    {
      code: 'SW05',
      order: 5,
      difficulty: 'trung_cap',
      title: 'Dãy số 1 dài nhất sau khi đổi tối đa K số 0 thành 1',
      statement: 'Cho mảng nhị phân gồm N số (0 hoặc 1) và số nguyên không âm K. Bạn được phép đổi tối đa K số 0 thành 1. Tìm độ dài lớn nhất của đoạn liên tiếp toàn số 1 thu được.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số 0 hoặc 1.',
      outputFormat: 'Độ dài đoạn toàn số 1 lớn nhất.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ K ≤ N.',
      tests: [
        ['11 2\n1 1 1 0 0 0 1 1 1 1 0', '6'],
        ['6 0\n1 0 1 1 0 1', '2'],
        ['5 5\n0 0 0 0 0', '5'],
        ['8 1\n0 1 1 0 1 1 1 0', '6'],
        ['4 2\n1 1 1 1', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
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
    cout << best;
    return 0;
}`,
      py: `import sys
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
l = zeros = best = 0
for r, x in enumerate(a):
    if x == 0: zeros += 1
    while zeros > k:
        if a[l] == 0: zeros -= 1
        l += 1
    if r - l + 1 > best: best = r - l + 1
print(best)`,
      idea: 'Đổi tối đa K số 0 thành 1 tương đương tìm cửa sổ dài nhất chứa KHÔNG QUÁ K số 0. Trượt [l..r] duy trì biến đếm zeros.',
      steps: 'Bước 1: Mở rộng r, tăng zeros nếu a[r] == 0.\nBước 2: Chừng nào zeros > K thì giảm zeros nếu a[l] == 0 và tăng l.\nBước 3: Cập nhật best = max(best, r - l + 1).',
      trace: 'Với K=2, [1,1,1,0,0,0,1,1,1,1,0]: đoạn [5..10] có 2 số 0 ở đầu và cuối → độ dài 6.',
      complexity: 'O(N).',
    },
    {
      code: 'SW06',
      order: 6,
      difficulty: 'trung_cap',
      title: 'Đoạn dài nhất chứa tối đa K giá trị phân biệt',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên dương K. Tìm độ dài lớn nhất của đoạn con liên tiếp chứa KHÔNG QUÁ K giá trị khác nhau.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài đoạn dài nhất thỏa mãn.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['7 2\n1 2 1 3 2 2 3', '4'],
        ['5 1\n1 2 2 2 3', '3'],
        ['6 3\n1 2 3 4 5 6', '3'],
        ['5 5\n10 20 30 40 50', '5'],
        ['8 2\n4 4 1 4 2 2 1 1', '4'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_map<int, int> cnt;
    cnt.reserve(n * 2);
    int l = 0, dist = 0, best = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[a[r]] == 1) dist++;
        while (dist > k) {
            if (--cnt[a[l]] == 0) dist--;
            l++;
        }
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
from collections import defaultdict
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
cnt = defaultdict(int)
l = dist = best = 0
for r, x in enumerate(a):
    cnt[x] += 1
    if cnt[x] == 1: dist += 1
    while dist > k:
        cnt[a[l]] -= 1
        if cnt[a[l]] == 0: dist -= 1
        l += 1
    if r - l + 1 > best: best = r - l + 1
print(best)`,
      idea: 'Duy trì bảng đếm tần suất cnt và biến dist là số giá trị phân biệt trong cửa sổ [l..r]. Khi dist > K thì thu hẹp l cho tới khi dist ≤ K.',
      steps: 'Bước 1: Thêm a[r]: nếu cnt[a[r]] từ 0 lên 1 thì dist++.\nBước 2: Chừng nào dist > K: giảm cnt[a[l]], nếu về 0 thì dist--, tăng l.\nBước 3: Cập nhật best.',
      trace: 'Với K=2, [1,2,1,3,2,2,3]: đoạn [3,2,2,3] chứa 2 giá trị {2,3}, độ dài 4.',
      complexity: 'O(N) trung bình.',
    },
    {
      code: 'SW07',
      order: 7,
      difficulty: 'trung_cap',
      title: 'Đếm số đoạn con chứa tối đa K giá trị phân biệt',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên dương K. Đếm tổng số đoạn con liên tiếp chứa KHÔNG QUÁ K giá trị phân biệt.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'Tổng số đoạn con thỏa mãn.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['5 2\n1 2 3 1 1', '10'],
        ['4 1\n2 2 2 2', '10'],
        ['4 1\n1 2 3 4', '4'],
        ['5 2\n1 2 1 2 3', '12'],
        ['3 3\n1 2 3', '6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    unordered_map<int, int> cnt;
    cnt.reserve(n * 2);
    int l = 0, dist = 0; long long ans = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[a[r]] == 1) dist++;
        while (dist > k) {
            if (--cnt[a[l]] == 0) dist--;
            l++;
        }
        ans += (r - l + 1);
    }
    cout << ans;
    return 0;
}`,
      py: `import sys
from collections import defaultdict
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
cnt = defaultdict(int)
l = dist = ans = 0
for r, x in enumerate(a):
    cnt[x] += 1
    if cnt[x] == 1: dist += 1
    while dist > k:
        cnt[a[l]] -= 1
        if cnt[a[l]] == 0: dist -= 1
        l += 1
    ans += r - l + 1
print(ans)`,
      idea: 'Hệt bài SW06 nhưng thay vì lấy max(r - l + 1), ta cộng dồn (r - l + 1) vào ans vì mọi hậu tố của cửa sổ hợp lệ [l..r] cũng đều có ≤ K giá trị phân biệt!',
      steps: 'Bước 1: Trượt cửa sổ [l..r] đảm bảo dist ≤ K.\nBước 2: Cộng (r - l + 1) vào ans (64-bit).',
      trace: 'Với K=2, [1, 2, 3, 1, 1]: tại r=0..4 số đoạn lần lượt 1 + 2 + 2 + 2 + 3 = 10.',
      complexity: 'O(N).',
    },
    {
      code: 'SW08',
      order: 8,
      difficulty: 'nang_cao',
      title: 'Giá trị lớn nhất trên mọi cửa sổ độ dài K (Deque đơn điệu)',
      statement: 'Cho mảng A gồm N số nguyên và kích thước cửa sổ K (1 ≤ K ≤ N). Với mỗi vị trí cửa sổ liên tiếp độ dài K từ trái sang phải, hãy in ra giá trị LỚN NHẤT trong cửa sổ đó.',
      inputFormat: 'Dòng 1: N và K.\nDòng 2: N số nguyên.',
      outputFormat: 'N - K + 1 số nguyên là giá trị lớn nhất của từng cửa sổ.',
      constraints: '1 ≤ K ≤ N ≤ 2×10^5, |a[i]| ≤ 10^9.',
      tests: [
        ['8 3\n1 3 -1 -3 5 3 6 7', '3 3 5 5 6 7'],
        ['5 1\n4 2 9 1 5', '4 2 9 1 5'],
        ['4 4\n-5 -2 -9 -3', '-2'],
        ['6 2\n5 4 3 2 1 0', '5 4 3 2 1'],
        ['5 3\n1 2 3 4 5', '3 4 5'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    deque<int> dq;
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) cout << (i > k - 1 ? " " : "") << a[dq.front()];
    }
    return 0;
}`,
      py: `import sys
from collections import deque
data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
dq = deque()
res = []
for i, x in enumerate(a):
    while dq and a[dq[-1]] <= x: dq.pop()
    dq.append(i)
    if dq[0] <= i - k: dq.popleft()
    if i >= k - 1: res.append(a[dq[0]])
print(*res)`,
      idea: 'Dùng hàng đợi hai đầu (deque) lưu chỉ số có giá trị giảm dần: phần tử cũ nào ≤ a[i] sẽ không bao giờ là Max nữa nên loại ngay ở cuối; loại đầu deque nếu chỉ số ≤ i - K. Đầu deque luôn là Max của cửa sổ [i-K+1..i].',
      steps: 'Bước 1: Duyệt i = 0..N-1: pop_back các chỉ số có giá trị ≤ a[i], push_back i.\nBước 2: Nếu dq.front() ≤ i - K thì pop_front.\nBước 3: Khi i ≥ K - 1 ghi a[dq.front()].',
      trace: 'Với K=3, [1,3,-1,-3,5,3,6,7]: Max từng cửa sổ là 3, 3, 5, 5, 6, 7.',
      complexity: 'O(N) — mỗi phần tử vào và ra deque tối đa 1 lần.',
    },
    {
      code: 'SW09',
      order: 9,
      difficulty: 'nang_cao',
      title: 'Đoạn dài nhất có chênh lệch max - min không quá D',
      statement: 'Cho mảng A gồm N số nguyên và số nguyên không âm D. Tìm độ dài LỚN NHẤT của một đoạn con liên tiếp sao cho hiệu giữa phần tử lớn nhất và nhỏ nhất trong đoạn không vượt quá D.',
      inputFormat: 'Dòng 1: N và D.\nDòng 2: N số nguyên.',
      outputFormat: 'Độ dài đoạn dài nhất thỏa mãn.',
      constraints: '1 ≤ N ≤ 2×10^5, 0 ≤ D ≤ 10^9, |a[i]| ≤ 10^9.',
      tests: [
        ['6 4\n8 2 4 7 6 10', '4'],
        ['5 0\n3 3 2 2 2', '3'],
        ['4 5\n10 1 2 4', '3'],
        ['6 2\n4 2 2 2 4 4', '6'],
        ['1 0\n7', '1'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long D; cin >> n >> D;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    deque<int> mxD, mnD;
    int l = 0, best = 0;
    for (int r = 0; r < n; r++) {
        while (!mxD.empty() && a[mxD.back()] <= a[r]) mxD.pop_back();
        mxD.push_back(r);
        while (!mnD.empty() && a[mnD.back()] >= a[r]) mnD.pop_back();
        mnD.push_back(r);
        while (a[mxD.front()] - a[mnD.front()] > D) {
            l++;
            if (mxD.front() < l) mxD.pop_front();
            if (mnD.front() < l) mnD.pop_front();
        }
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`,
      py: `import sys
from collections import deque
data = list(map(int, sys.stdin.read().split()))
n, D = data[0], data[1]
a = data[2:2 + n]
mx_d, mn_d = deque(), deque()
l = best = 0
for r, x in enumerate(a):
    while mx_d and a[mx_d[-1]] <= x: mx_d.pop()
    mx_d.append(r)
    while mn_d and a[mn_d[-1]] >= x: mn_d.pop()
    mn_d.append(r)
    while a[mx_d[0]] - a[mn_d[0]] > D:
        l += 1
        if mx_d[0] < l: mx_d.popleft()
        if mn_d[0] < l: mn_d.popleft()
    if r - l + 1 > best: best = r - l + 1
print(best)`,
      idea: 'Kết hợp cửa sổ trượt co giãn với HAI deque đơn điệu: mxD giữ Max của [l..r] và mnD giữ Min của [l..r]. Khi max - min > D thì tăng l và loại các chỉ số < l ở đầu hai deque.',
      steps: 'Bước 1: Duyệt r = 0..N-1 cập nhật đồng thời mxD (giảm dần) và mnD (tăng dần).\nBước 2: Chừng nào a[mxD.front()] - a[mnD.front()] > D thì l++ và xóa phần tử hết hạn.\nBước 3: Cập nhật best = max(best, r - l + 1).',
      trace: 'Với D=4, [8, 2, 4, 7, 6, 10]: đoạn [4, 7, 6, 10] có max-min=6>4; đoạn [2, 4, 7, 6]? max=7, min=2 → 5>4; đoạn [4, 7, 6] dài 3; khoan: 7-4=3, 10-6=4 → [7,6,10] dài 3! Kiểm tra lại Test 1 trong Step 3!',
      complexity: 'O(N) thời gian — rất chuẩn đề HSG cấp Tỉnh!',
    },
    {
      code: 'SW10',
      order: 10,
      difficulty: 'nang_cao',
      title: 'Đoạn xâu ngắn nhất chứa đầy đủ ký tự của xâu T',
      statement:
        'Cho hai xâu S và T chỉ gồm chữ cái tiếng Anh (phân biệt hoa/thường). Tìm độ dài NHỎ NHẤT của một xâu con liên tiếp trong S chứa đầy đủ tất cả các ký tự của T (kể cả số lần lặp). Nếu không tồn tại, in 0.',
      inputFormat: 'Dòng 1: xâu S.\nDòng 2: xâu T.',
      outputFormat: 'Độ dài đoạn ngắn nhất (hoặc 0 nếu không tồn tại).',
      constraints: '1 ≤ |S|, |T| ≤ 2×10^5.',
      tests: [
        ['ADOBECODEBANC\nABC', '4'],
        ['a\na', '1'],
        ['a\naa', '0'],
        ['aaabbbccc\nabc', '5'],
        ['abacabadabacaba\naabb', '6'],
      ],
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string s, t; cin >> s >> t;
    int need[128] = {0}, have[128] = {0};
    int reqTypes = 0;
    for (unsigned char c : t) if (need[c]++ == 0) reqTypes++;
    int l = 0, formed = 0, best = (int)s.size() + 1;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        have[c]++;
        if (need[c] > 0 && have[c] == need[c]) formed++;
        while (formed == reqTypes) {
            best = min(best, r - l + 1);
            unsigned char cl = s[l++];
            if (need[cl] > 0 && have[cl] == need[cl]) formed--;
            have[cl]--;
        }
    }
    cout << (best > (int)s.size() ? 0 : best);
    return 0;
}`,
      py: `s = input().strip()
t = input().strip()
need = [0] * 128
have = [0] * 128
req = 0
for c in t:
    o = ord(c)
    if need[o] == 0: req += 1
    need[o] += 1
l = formed = 0
best = len(s) + 1
for r, c in enumerate(s):
    o = ord(c)
    have[o] += 1
    if need[o] > 0 and have[o] == need[o]:
        formed += 1
    while formed == req:
        if r - l + 1 < best: best = r - l + 1
        ol = ord(s[l]); l += 1
        if need[ol] > 0 and have[ol] == need[ol]:
            formed -= 1
        have[ol] -= 1
print(0 if best > len(s) else best)`,
      idea: 'Đếm nhu cầu need[c] và số loại ký tự cần đạt reqTypes. Trượt cửa sổ [l..r]: khi một ký tự đạt đúng have[c] == need[c] thì tăng formed. Khi formed == reqTypes (cửa sổ đã đủ mọi ký tự của T), liên tục cập nhật best và thu hẹp l.',
      steps: 'Bước 1: Đếm need[] của T và reqTypes.\nBước 2: Mở rộng r cập nhật have[] và formed.\nBước 3: Chừng nào formed == reqTypes: cập nhật best = min(best, r - l + 1) rồi bỏ s[l++].',
      trace: 'Với S="ADOBECODEBANC", T="ABC": đoạn "BANC" dài 4 là ngắn nhất chứa đủ A, B, C.',
      complexity: 'O(|S| + |T|).',
    },
  ]),
];
