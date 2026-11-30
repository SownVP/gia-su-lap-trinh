window.GAME_DATA = {
  "doan-output": [
    {
      "id": "do-001",
      "lv": 1,
      "tag": "nhap-mon",
      "code": "int a = 7, b = 3;\ncout << a / b << ' ' << a % b;",
      "a": [
        "2 1",
        "2.33 1",
        "2 0",
        "3 1"
      ],
      "ok": 0,
      "why": "Chia nguyên 7 / 3 được 2, dư 7 % 3 bằng 1.",
      "trace": [
        [
          "a",
          "b",
          "a/b",
          "a%b"
        ],
        [
          "7",
          "3",
          "2",
          "1"
        ]
      ]
    },
    {
      "id": "do-002",
      "lv": 1,
      "tag": "nhap-mon",
      "code": "int x = 5;\nif (x > 3 && x < 10) x += 4;\nelse x -= 2;\ncout << x;",
      "a": [
        "9",
        "3",
        "5",
        "14"
      ],
      "ok": 0,
      "why": "5 vừa > 3 vừa < 10 nên vào nhánh if, x = 5 + 4 = 9.",
      "trace": [
        [
          "x",
          "x>3 && x<10",
          "x mới"
        ],
        [
          "5",
          "true",
          "9"
        ]
      ]
    },
    {
      "id": "do-003",
      "lv": 1,
      "tag": "nhap-mon",
      "code": "int a = 4, b = 9;\nint m = (a > b) ? a : b;\ncout << m * 2;",
      "a": [
        "18",
        "8",
        "13",
        "9"
      ],
      "ok": 0,
      "why": "Toán tử ba ngôi chọn max(4, 9) = 9, nhân 2 được 18.",
      "trace": [
        [
          "a",
          "b",
          "m",
          "m*2"
        ],
        [
          "4",
          "9",
          "9",
          "18"
        ]
      ]
    },
    {
      "id": "do-004",
      "lv": 2,
      "tag": "nhap-mon",
      "code": "int x = 10;\nif (x % 2 == 0) {\n    if (x % 5 == 0) cout << \"AB\";\n    else cout << \"A\";\n} else cout << \"B\";",
      "a": [
        "AB",
        "A",
        "B",
        "ABA"
      ],
      "ok": 0,
      "why": "10 chia hết cho cả 2 và 5 nên in AB.",
      "trace": [
        [
          "x",
          "x%2==0",
          "x%5==0"
        ],
        [
          "10",
          "true",
          "true"
        ]
      ]
    },
    {
      "id": "do-005",
      "lv": 2,
      "tag": "nhap-mon",
      "code": "int a = 1, b = 2, c = 3;\na = b;\nb = c;\nc = a;\ncout << a << b << c;",
      "a": [
        "232",
        "231",
        "123",
        "332"
      ],
      "ok": 0,
      "why": "Sau a=b thì a=2; b=c thì b=3; c=a lấy giá trị mới của a là 2.",
      "trace": [
        [
          "Lệnh",
          "a",
          "b",
          "c"
        ],
        [
          "đầu",
          "1",
          "2",
          "3"
        ],
        [
          "a=b",
          "2",
          "2",
          "3"
        ],
        [
          "b=c",
          "2",
          "3",
          "3"
        ],
        [
          "c=a",
          "2",
          "3",
          "2"
        ]
      ]
    },
    {
      "id": "do-006",
      "lv": 1,
      "tag": "vong-lap",
      "code": "int s = 0;\nfor (int i = 1; i <= 4; i++) s += i;\ncout << s;",
      "a": [
        "10",
        "4",
        "15",
        "0"
      ],
      "ok": 0,
      "why": "Tổng 1 + 2 + 3 + 4 = 10.",
      "trace": [
        [
          "i",
          "s"
        ],
        [
          "1",
          "1"
        ],
        [
          "2",
          "3"
        ],
        [
          "3",
          "6"
        ],
        [
          "4",
          "10"
        ]
      ]
    },
    {
      "id": "do-007",
      "lv": 1,
      "tag": "vong-lap",
      "code": "int n = 123, c = 0;\nwhile (n > 0) {\n    c += n % 10;\n    n /= 10;\n}\ncout << c;",
      "a": [
        "6",
        "3",
        "123",
        "5"
      ],
      "ok": 0,
      "why": "Cộng lần lượt các chữ số 3 + 2 + 1 = 6.",
      "trace": [
        [
          "n",
          "n%10",
          "c"
        ],
        [
          "123",
          "3",
          "3"
        ],
        [
          "12",
          "2",
          "5"
        ],
        [
          "1",
          "1",
          "6"
        ],
        [
          "0",
          "-",
          "6"
        ]
      ]
    },
    {
      "id": "do-008",
      "lv": 2,
      "tag": "vong-lap",
      "code": "int s = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 3 == 0) continue;\n    if (i > 6) break;\n    s += i;\n}\ncout << s;",
      "a": [
        "12",
        "21",
        "15",
        "9"
      ],
      "ok": 0,
      "why": "Cộng 1+2+4+5 = 12 (bỏ 3 và 6, gặp 7 thì dừng).",
      "trace": [
        [
          "i",
          "hành động",
          "s"
        ],
        [
          "1",
          "+1",
          "1"
        ],
        [
          "2",
          "+2",
          "3"
        ],
        [
          "3",
          "continue",
          "3"
        ],
        [
          "4",
          "+4",
          "7"
        ],
        [
          "5",
          "+5",
          "12"
        ],
        [
          "6",
          "continue",
          "12"
        ],
        [
          "7",
          "break",
          "12"
        ]
      ]
    },
    {
      "id": "do-009",
      "lv": 2,
      "tag": "vong-lap",
      "code": "int cnt = 0;\nfor (int i = 1; i <= 3; i++)\n    for (int j = i; j <= 3; j++)\n        cnt++;\ncout << cnt;",
      "a": [
        "6",
        "9",
        "3",
        "4"
      ],
      "ok": 0,
      "why": "i=1 chạy 3 lần, i=2 chạy 2 lần, i=3 chạy 1 lần: 3+2+1 = 6.",
      "trace": [
        [
          "i",
          "số lần j",
          "cnt"
        ],
        [
          "1",
          "3",
          "3"
        ],
        [
          "2",
          "2",
          "5"
        ],
        [
          "3",
          "1",
          "6"
        ]
      ]
    },
    {
      "id": "do-010",
      "lv": 2,
      "tag": "vong-lap",
      "code": "int x = 1;\nwhile (x < 20) x *= 2;\ncout << x;",
      "a": [
        "32",
        "16",
        "20",
        "64"
      ],
      "ok": 0,
      "why": "x nhân đôi qua 1, 2, 4, 8, 16 rồi lên 32 mới hết < 20.",
      "trace": [
        [
          "vòng",
          "x"
        ],
        [
          "đầu",
          "1"
        ],
        [
          "1",
          "2"
        ],
        [
          "2",
          "4"
        ],
        [
          "3",
          "8"
        ],
        [
          "4",
          "16"
        ],
        [
          "5",
          "32"
        ]
      ]
    },
    {
      "id": "do-011",
      "lv": 1,
      "tag": "mang",
      "code": "int a[5] = {3, 8, 2, 9, 4};\nint mx = a[0];\nfor (int i = 1; i < 5; i++)\n    if (a[i] > mx) mx = a[i];\ncout << mx;",
      "a": [
        "9",
        "8",
        "4",
        "3"
      ],
      "ok": 0,
      "why": "Tìm phần tử lớn nhất trong mảng là 9.",
      "trace": [
        [
          "i",
          "a[i]",
          "mx"
        ],
        [
          "0",
          "3",
          "3"
        ],
        [
          "1",
          "8",
          "8"
        ],
        [
          "2",
          "2",
          "8"
        ],
        [
          "3",
          "9",
          "9"
        ],
        [
          "4",
          "4",
          "9"
        ]
      ]
    },
    {
      "id": "do-012",
      "lv": 1,
      "tag": "mang",
      "code": "int a[4] = {10, 20, 30, 40};\ncout << a[1] + a[3];",
      "a": [
        "60",
        "40",
        "50",
        "30"
      ],
      "ok": 0,
      "why": "Chỉ số tính từ 0 nên a[1] = 20 và a[3] = 40, tổng 60.",
      "trace": [
        [
          "chỉ số",
          "giá trị"
        ],
        [
          "a[1]",
          "20"
        ],
        [
          "a[3]",
          "40"
        ]
      ]
    },
    {
      "id": "do-013",
      "lv": 2,
      "tag": "mang",
      "code": "int a[5] = {1, 2, 3, 4, 5};\nfor (int i = 0; i < 2; i++) swap(a[i], a[4 - i]);\nfor (int x : a) cout << x;",
      "a": [
        "54321",
        "12345",
        "52341",
        "45312"
      ],
      "ok": 0,
      "why": "Đổi chỗ (0,4) và (1,3) làm đảo ngược cả mảng thành 54321.",
      "trace": [
        [
          "i",
          "đổi",
          "mảng"
        ],
        [
          "0",
          "a[0],a[4]",
          "5 2 3 4 1"
        ],
        [
          "1",
          "a[1],a[3]",
          "5 4 3 2 1"
        ]
      ]
    },
    {
      "id": "do-014",
      "lv": 2,
      "tag": "mang",
      "code": "int a[6] = {2, 2, 5, 5, 5, 8};\nint c = 1;\nfor (int i = 1; i < 6; i++)\n    if (a[i] != a[i - 1]) c++;\ncout << c;",
      "a": [
        "3",
        "6",
        "2",
        "4"
      ],
      "ok": 0,
      "why": "Đếm số giá trị khác nhau trong mảng đã sắp: 2, 5, 8 là 3.",
      "trace": [
        [
          "i",
          "a[i]!=a[i-1]",
          "c"
        ],
        [
          "1",
          "2!=2 (sai)",
          "1"
        ],
        [
          "2",
          "5!=2 (đúng)",
          "2"
        ],
        [
          "5",
          "8!=5 (đúng)",
          "3"
        ]
      ]
    },
    {
      "id": "do-015",
      "lv": 2,
      "tag": "mang",
      "code": "int a[4] = {1, 3, 5, 7};\nfor (int i = 1; i < 4; i++) a[i] += a[i - 1];\ncout << a[3] - a[0];",
      "a": [
        "15",
        "16",
        "7",
        "12"
      ],
      "ok": 0,
      "why": "Mảng cộng dồn thành {1, 4, 9, 16}; a[3] - a[0] = 16 - 1 = 15.",
      "trace": [
        [
          "i",
          "a[i] mới"
        ],
        [
          "0",
          "1"
        ],
        [
          "1",
          "4"
        ],
        [
          "2",
          "9"
        ],
        [
          "3",
          "16"
        ]
      ]
    },
    {
      "id": "do-016",
      "lv": 1,
      "tag": "mang-2-chieu",
      "code": "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\ncout << a[1][0] + a[0][2];",
      "a": [
        "7",
        "5",
        "6",
        "9"
      ],
      "ok": 0,
      "why": "a[1][0] = 4 và a[0][2] = 3, tổng bằng 7.",
      "trace": [
        [
          "ô",
          "giá trị"
        ],
        [
          "a[1][0]",
          "4"
        ],
        [
          "a[0][2]",
          "3"
        ]
      ]
    },
    {
      "id": "do-017",
      "lv": 2,
      "tag": "mang-2-chieu",
      "code": "int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i][i];\ncout << s;",
      "a": [
        "15",
        "12",
        "18",
        "45"
      ],
      "ok": 0,
      "why": "Tổng đường chéo chính 1 + 5 + 9 = 15.",
      "trace": [
        [
          "i",
          "a[i][i]",
          "s"
        ],
        [
          "0",
          "1",
          "1"
        ],
        [
          "1",
          "5",
          "6"
        ],
        [
          "2",
          "9",
          "15"
        ]
      ]
    },
    {
      "id": "do-018",
      "lv": 2,
      "tag": "mang-2-chieu",
      "code": "int a[2][3] = {{2, 7, 1}, {5, 3, 4}};\nint best = 0;\nfor (int i = 0; i < 2; i++) {\n    int r = 0;\n    for (int j = 0; j < 3; j++) r += a[i][j];\n    best = max(best, r);\n}\ncout << best;",
      "a": [
        "12",
        "10",
        "22",
        "7"
      ],
      "ok": 0,
      "why": "Hàng 0 tổng 10, hàng 1 tổng 12 nên max là 12.",
      "trace": [
        [
          "hàng i",
          "tổng r",
          "best"
        ],
        [
          "0",
          "10",
          "10"
        ],
        [
          "1",
          "12",
          "12"
        ]
      ]
    },
    {
      "id": "do-019",
      "lv": 2,
      "tag": "mang-2-chieu",
      "code": "int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};\nint s = 0;\nfor (int i = 0; i < 3; i++) s += a[i][2 - i];\ncout << s;",
      "a": [
        "15",
        "12",
        "18",
        "9"
      ],
      "ok": 0,
      "why": "Đường chéo phụ là a[0][2]=3, a[1][1]=5, a[2][0]=7; tổng 15.",
      "trace": [
        [
          "i",
          "2-i",
          "a[i][2-i]",
          "s"
        ],
        [
          "0",
          "2",
          "3",
          "3"
        ],
        [
          "1",
          "1",
          "5",
          "8"
        ],
        [
          "2",
          "0",
          "7",
          "15"
        ]
      ]
    },
    {
      "id": "do-020",
      "lv": 2,
      "tag": "mang-2-chieu",
      "code": "int a[2][2] = {{1, 2}, {3, 4}};\nfor (int j = 0; j < 2; j++)\n    for (int i = 0; i < 2; i++)\n        cout << a[i][j];",
      "a": [
        "1324",
        "1234",
        "2413",
        "3142"
      ],
      "ok": 0,
      "why": "Vòng ngoài duyệt cột j, vòng trong duyệt hàng i nên in theo cột: 1, 3, 2, 4.",
      "trace": [
        [
          "j",
          "i",
          "a[i][j]"
        ],
        [
          "0",
          "0",
          "1"
        ],
        [
          "0",
          "1",
          "3"
        ],
        [
          "1",
          "0",
          "2"
        ],
        [
          "1",
          "1",
          "4"
        ]
      ]
    },
    {
      "id": "do-021",
      "lv": 1,
      "tag": "xau",
      "code": "string s = \"VOI2025\";\ncout << s.size() << ' ' << s[2];",
      "a": [
        "7 I",
        "7 O",
        "6 I",
        "7 2"
      ],
      "ok": 0,
      "why": "Xâu dài 7 ký tự, s[2] (tính từ 0) là 'I'.",
      "trace": [
        [
          "s.size()",
          "s[0]",
          "s[1]",
          "s[2]"
        ],
        [
          "7",
          "V",
          "O",
          "I"
        ]
      ]
    },
    {
      "id": "do-022",
      "lv": 1,
      "tag": "xau",
      "code": "string s = \"abc\";\ns += \"de\";\ns[1] = 'Z';\ncout << s;",
      "a": [
        "aZcde",
        "Zbcde",
        "abZde",
        "abcde"
      ],
      "ok": 0,
      "why": "Nối thành \"abcde\" rồi sửa vị trí 1 thành 'Z'.",
      "trace": [
        [
          "bước",
          "s"
        ],
        [
          "đầu",
          "abc"
        ],
        [
          "s+=\"de\"",
          "abcde"
        ],
        [
          "s[1]='Z'",
          "aZcde"
        ]
      ]
    },
    {
      "id": "do-023",
      "lv": 2,
      "tag": "xau",
      "code": "string s = \"ababa\";\nint c = 0;\nfor (char ch : s) if (ch == 'a') c++;\ncout << c;",
      "a": [
        "3",
        "2",
        "5",
        "1"
      ],
      "ok": 0,
      "why": "Ký tự 'a' xuất hiện 3 lần ở các vị trí 0, 2, 4.",
      "trace": [
        [
          "ch",
          "c"
        ],
        [
          "a",
          "1"
        ],
        [
          "b",
          "1"
        ],
        [
          "a",
          "2"
        ],
        [
          "b",
          "2"
        ],
        [
          "a",
          "3"
        ]
      ]
    },
    {
      "id": "do-024",
      "lv": 2,
      "tag": "xau",
      "code": "string s = \"12345\";\nint sum = 0;\nfor (char c : s) sum += c - '0';\ncout << sum;",
      "a": [
        "15",
        "255",
        "12345",
        "5"
      ],
      "ok": 0,
      "why": "c - '0' chuyển ký tự số thành giá trị 1..5, tổng 15.",
      "trace": [
        [
          "c",
          "c-'0'",
          "sum"
        ],
        [
          "'1'",
          "1",
          "1"
        ],
        [
          "'2'",
          "2",
          "3"
        ],
        [
          "'3'",
          "3",
          "6"
        ],
        [
          "'4'",
          "4",
          "10"
        ],
        [
          "'5'",
          "5",
          "15"
        ]
      ]
    },
    {
      "id": "do-025",
      "lv": 2,
      "tag": "xau",
      "code": "string s = \"hello\";\ncout << s.substr(1, 3);",
      "a": [
        "ell",
        "hel",
        "llo",
        "el"
      ],
      "ok": 0,
      "why": "substr(1, 3) lấy 3 ký tự bắt đầu từ vị trí 1 là \"ell\".",
      "trace": [
        [
          "vị trí",
          "0",
          "1",
          "2",
          "3",
          "4"
        ],
        [
          "ký tự",
          "h",
          "e",
          "l",
          "l",
          "o"
        ]
      ]
    },
    {
      "id": "do-026",
      "lv": 1,
      "tag": "ham",
      "code": "int f(int x) { return x * x + 1; }\nint main() {\n    cout << f(3) + f(1);\n}",
      "a": [
        "12",
        "10",
        "11",
        "8"
      ],
      "ok": 0,
      "why": "f(3) = 10 và f(1) = 2, tổng bằng 12.",
      "trace": [
        [
          "lời gọi",
          "giá trị"
        ],
        [
          "f(3)",
          "10"
        ],
        [
          "f(1)",
          "2"
        ]
      ]
    },
    {
      "id": "do-027",
      "lv": 2,
      "tag": "ham",
      "code": "void tang(int a, int &b) { a += 5; b += 5; }\nint main() {\n    int x = 1, y = 1;\n    tang(x, y);\n    cout << x << ' ' << y;\n}",
      "a": [
        "1 6",
        "6 6",
        "6 1",
        "1 1"
      ],
      "ok": 0,
      "why": "a truyền tham trị nên x giữ 1; b truyền tham chiếu (&) nên y thành 6.",
      "trace": [
        [
          "biến",
          "trước",
          "sau tang(x,y)"
        ],
        [
          "x (tham trị)",
          "1",
          "1"
        ],
        [
          "y (tham chiếu)",
          "1",
          "6"
        ]
      ]
    },
    {
      "id": "do-028",
      "lv": 2,
      "tag": "ham",
      "code": "int g(int a, int b) {\n    return b == 0 ? a : g(b, a % b);\n}\nint main() { cout << g(18, 12); }",
      "a": [
        "6",
        "12",
        "3",
        "36"
      ],
      "ok": 0,
      "why": "Thuật toán Euclid tìm ƯCLN(18, 12) = 6.",
      "trace": [
        [
          "a",
          "b",
          "a%b"
        ],
        [
          "18",
          "12",
          "6"
        ],
        [
          "12",
          "6",
          "0"
        ],
        [
          "6",
          "0",
          "trả 6"
        ]
      ]
    },
    {
      "id": "do-029",
      "lv": 2,
      "tag": "ham",
      "code": "int f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}\nint main() { cout << f(4); }",
      "a": [
        "24",
        "10",
        "16",
        "120"
      ],
      "ok": 0,
      "why": "Tính giai thừa 4! = 4 × 3 × 2 × 1 = 24.",
      "trace": [
        [
          "n",
          "trả về"
        ],
        [
          "1",
          "1"
        ],
        [
          "2",
          "2"
        ],
        [
          "3",
          "6"
        ],
        [
          "4",
          "24"
        ]
      ]
    },
    {
      "id": "do-030",
      "lv": 2,
      "tag": "ham",
      "code": "int x = 5;\nint f(int x) { return x + 2; }\nint main() {\n    cout << f(3) << ' ' << x;\n}",
      "a": [
        "5 5",
        "5 7",
        "3 5",
        "7 7"
      ],
      "ok": 0,
      "why": "Tham số x trong f là biến cục bộ nên biến toàn cục x vẫn bằng 5.",
      "trace": [
        [
          "phạm vi",
          "x"
        ],
        [
          "f(3)",
          "3 -> 5"
        ],
        [
          "main x toàn cục",
          "5"
        ]
      ]
    },
    {
      "id": "do-031",
      "lv": 3,
      "tag": "tien-to",
      "code": "int a[5] = {0, 2, 5, 1, 4};\nint s[5] = {0};\nfor (int i = 1; i <= 4; i++) s[i] = s[i-1] + a[i];\ncout << s[4] - s[1];",
      "a": [
        "10",
        "12",
        "8",
        "7"
      ],
      "ok": 0,
      "why": "s[4] - s[1] là tổng đoạn [2..4]: 5 + 1 + 4 = 10.",
      "trace": [
        [
          "i",
          "0",
          "1",
          "2",
          "3",
          "4"
        ],
        [
          "s[i]",
          "0",
          "2",
          "7",
          "8",
          "12"
        ]
      ]
    },
    {
      "id": "do-032",
      "lv": 3,
      "tag": "tien-to",
      "code": "int d[6] = {0};\nauto add = [&](int l, int r, int v){ d[l] += v; d[r+1] -= v; };\nadd(1, 3, 5); add(2, 4, 2);\nfor (int i = 1; i <= 4; i++) d[i] += d[i-1];\ncout << d[2] << ' ' << d[4];",
      "a": [
        "7 2",
        "5 2",
        "7 7",
        "5 7"
      ],
      "ok": 0,
      "why": "Mảng hiệu cộng 5 vào [1..3] và 2 vào [2..4]: vị trí 2 là 7, vị trí 4 là 2.",
      "trace": [
        [
          "i",
          "1",
          "2",
          "3",
          "4"
        ],
        [
          "giá trị",
          "5",
          "7",
          "7",
          "2"
        ]
      ]
    },
    {
      "id": "do-033",
      "lv": 3,
      "tag": "tien-to",
      "code": "int a[4] = {2, -1, 3, -2};\nint s = 0, mn = 0, ans = -1e9;\nfor (int x : a) { s += x; ans = max(ans, s - mn); mn = min(mn, s); }\ncout << ans;",
      "a": [
        "4",
        "2",
        "3",
        "5"
      ],
      "ok": 0,
      "why": "Tổng đoạn con lớn nhất là [2, -1, 3] với s=4, mn=0.",
      "trace": [
        [
          "x",
          "s",
          "ans",
          "mn"
        ],
        [
          "2",
          "2",
          "2",
          "0"
        ],
        [
          "-1",
          "1",
          "2",
          "0"
        ],
        [
          "3",
          "4",
          "4",
          "0"
        ],
        [
          "-2",
          "2",
          "4",
          "0"
        ]
      ]
    },
    {
      "id": "do-034",
      "lv": 4,
      "tag": "tien-to",
      "code": "int a[4] = {1, 2, 1, 2};\nmap<int,int> mp; mp[0] = 1;\nint s = 0, ans = 0;\nfor (int x : a) { s = (s + x) % 3; ans += mp[s]++; }\ncout << ans;",
      "a": [
        "4",
        "2",
        "3",
        "1"
      ],
      "ok": 0,
      "why": "Số dư tiền tố mod 3 lần lượt là 0, 1, 0, 1, 0: có 3 cặp 0 và 1 cặp 1 → 4 đoạn.",
      "trace": [
        [
          "x",
          "s",
          "mp[s] trước",
          "ans"
        ],
        [
          "1",
          "1",
          "0",
          "0"
        ],
        [
          "2",
          "0",
          "1",
          "1"
        ],
        [
          "1",
          "1",
          "1",
          "2"
        ],
        [
          "2",
          "0",
          "2",
          "4"
        ]
      ]
    },
    {
      "id": "do-035",
      "lv": 3,
      "tag": "tien-to",
      "code": "int a[4] = {3, 1, 2, 4};\nint tot = 10, L = 0, cnt = 0;\nfor (int i = 0; i < 4; i++) {\n    if (L == tot - L - a[i]) cnt++;\n    L += a[i];\n}\ncout << cnt;",
      "a": [
        "1",
        "0",
        "2",
        "4"
      ],
      "ok": 0,
      "why": "Tại i=2 (a[2]=2), tổng trái L = 3+1 = 4 bằng tổng phải 4.",
      "trace": [
        [
          "i",
          "L",
          "phải",
          "khớp"
        ],
        [
          "0",
          "0",
          "7",
          "sai"
        ],
        [
          "1",
          "3",
          "6",
          "sai"
        ],
        [
          "2",
          "4",
          "4",
          "đúng"
        ],
        [
          "3",
          "6",
          "0",
          "sai"
        ]
      ]
    },
    {
      "id": "do-036",
      "lv": 3,
      "tag": "hai-con-tro",
      "code": "int a[5] = {1, 2, 4, 5, 7};\nint l = 0, r = 4, c = 0;\nwhile (l < r) {\n    int s = a[l] + a[r];\n    if (s == 9) { c++; l++; r--; }\n    else if (s < 9) l++; else r--;\n}\ncout << c;",
      "a": [
        "2",
        "1",
        "3",
        "0"
      ],
      "ok": 0,
      "why": "Hai cặp có tổng 9 là (2, 7) và (4, 5).",
      "trace": [
        [
          "l",
          "r",
          "a[l]+a[r]",
          "c"
        ],
        [
          "0",
          "4",
          "8 < 9",
          "0"
        ],
        [
          "1",
          "4",
          "9 == 9",
          "1"
        ],
        [
          "2",
          "3",
          "9 == 9",
          "2"
        ]
      ]
    },
    {
      "id": "do-037",
      "lv": 3,
      "tag": "hai-con-tro",
      "code": "int a[5] = {2, 1, 1, 3, 1};\nint l = 0, s = 0, best = 0;\nfor (int r = 0; r < 5; r++) {\n    s += a[r];\n    while (s > 4) s -= a[l++];\n    best = max(best, r - l + 1);\n}\ncout << best;",
      "a": [
        "3",
        "2",
        "4",
        "1"
      ],
      "ok": 0,
      "why": "Đoạn dài nhất có tổng ≤ 4 là [2, 1, 1] gồm 3 phần tử.",
      "trace": [
        [
          "r",
          "l",
          "s",
          "best"
        ],
        [
          "0",
          "0",
          "2",
          "1"
        ],
        [
          "1",
          "0",
          "3",
          "2"
        ],
        [
          "2",
          "0",
          "4",
          "3"
        ],
        [
          "3",
          "2",
          "4",
          "3"
        ],
        [
          "4",
          "3",
          "4",
          "3"
        ]
      ]
    },
    {
      "id": "do-038",
      "lv": 3,
      "tag": "hai-con-tro",
      "code": "int a[3] = {1, 4, 7}, b[3] = {2, 3, 8};\nint i = 0, j = 0, c = 0;\nwhile (i < 3 && j < 3) {\n    if (a[i] < b[j]) i++;\n    else { c += 3 - i; j++; }\n}\ncout << c;",
      "a": [
        "4",
        "3",
        "5",
        "6"
      ],
      "ok": 0,
      "why": "Với b[0]=2 có 2 số a>2 (4,7); với b[1]=3 có 2 số a>3 (4,7); tổng 4.",
      "trace": [
        [
          "i",
          "j",
          "a[i]<b[j]",
          "c"
        ],
        [
          "0",
          "0",
          "1<2",
          "0"
        ],
        [
          "1",
          "0",
          "4>=2",
          "2"
        ],
        [
          "1",
          "1",
          "4>=3",
          "4"
        ]
      ]
    },
    {
      "id": "do-039",
      "lv": 4,
      "tag": "hai-con-tro",
      "code": "int a[6] = {1, 2, 2, 3, 4, 4};\nint l = 0, r = 0;\nfor (; r < 6; r++) {\n    if (r == 0 || a[r] != a[r-1]) l++;\n}\ncout << l;",
      "a": [
        "4",
        "6",
        "3",
        "5"
      ],
      "ok": 0,
      "why": "Đếm số phần tử phân biệt trong dãy đã sắp tăng là 4.",
      "trace": [
        [
          "r",
          "a[r]",
          "l"
        ],
        [
          "0",
          "1",
          "1"
        ],
        [
          "1",
          "2",
          "2"
        ],
        [
          "3",
          "3",
          "3"
        ],
        [
          "4",
          "4",
          "4"
        ]
      ]
    },
    {
      "id": "do-040",
      "lv": 4,
      "tag": "hai-con-tro",
      "code": "int a[5] = {1, 3, 5, 8, 10};\nint l = 0, r = 0, ans = 0;\nfor (; r < 5; r++) {\n    while (a[r] - a[l] > 4) l++;\n    ans = max(ans, r - l + 1);\n}\ncout << ans;",
      "a": [
        "3",
        "2",
        "4",
        "1"
      ],
      "ok": 0,
      "why": "Đoạn có hiệu max - min ≤ 4 dài nhất là [1, 3, 5] gồm 3 phần tử.",
      "trace": [
        [
          "r",
          "l",
          "a[r]-a[l]",
          "ans"
        ],
        [
          "2",
          "0",
          "4",
          "3"
        ],
        [
          "3",
          "2",
          "3",
          "3"
        ],
        [
          "4",
          "3",
          "2",
          "3"
        ]
      ]
    },
    {
      "id": "do-041",
      "lv": 3,
      "tag": "nhi-phan",
      "code": "vector<int> a = {2, 5, 5, 8, 12};\ncout << lower_bound(a.begin(), a.end(), 5) - a.begin();",
      "a": [
        "1",
        "2",
        "0",
        "3"
      ],
      "ok": 0,
      "why": "lower_bound tìm vị trí đầu tiên ≥ 5, đó là chỉ số 1.",
      "trace": [
        [
          "chỉ số",
          "0",
          "1",
          "2",
          "3",
          "4"
        ],
        [
          "giá trị",
          "2",
          "5",
          "5",
          "8",
          "12"
        ]
      ]
    },
    {
      "id": "do-042",
      "lv": 3,
      "tag": "nhi-phan",
      "code": "vector<int> a = {2, 5, 5, 8, 12};\ncout << upper_bound(a.begin(), a.end(), 5) - a.begin();",
      "a": [
        "3",
        "1",
        "2",
        "4"
      ],
      "ok": 0,
      "why": "upper_bound tìm vị trí đầu tiên > 5, đó là chỉ số 3 (giá trị 8).",
      "trace": [
        [
          "chỉ số",
          "0",
          "1",
          "2",
          "3",
          "4"
        ],
        [
          "giá trị",
          "2",
          "5",
          "5",
          "8",
          "12"
        ]
      ]
    },
    {
      "id": "do-043",
      "lv": 3,
      "tag": "nhi-phan",
      "code": "int lo = 0, hi = 10, ans = 0;\nwhile (lo <= hi) {\n    int mid = (lo + hi) / 2;\n    if (mid * mid <= 30) { ans = mid; lo = mid + 1; }\n    else hi = mid - 1;\n}\ncout << ans;",
      "a": [
        "5",
        "6",
        "4",
        "3"
      ],
      "ok": 0,
      "why": "Tìm số nguyên lớn nhất có bình phương ≤ 30 là 5 (5² = 25).",
      "trace": [
        [
          "lo",
          "hi",
          "mid",
          "mid²<=30",
          "ans"
        ],
        [
          "0",
          "10",
          "5",
          "đúng",
          "5"
        ],
        [
          "6",
          "10",
          "8",
          "sai",
          "5"
        ],
        [
          "6",
          "7",
          "6",
          "sai",
          "5"
        ]
      ]
    },
    {
      "id": "do-044",
      "lv": 4,
      "tag": "nhi-phan",
      "code": "vector<int> a = {1, 4, 4, 4, 9};\nint l = lower_bound(a.begin(), a.end(), 4) - a.begin();\nint r = upper_bound(a.begin(), a.end(), 4) - a.begin();\ncout << r - l;",
      "a": [
        "3",
        "2",
        "4",
        "1"
      ],
      "ok": 0,
      "why": "r - l là số lần xuất hiện của giá trị 4: 4 - 1 = 3.",
      "trace": [
        [
          "l (≥4)",
          "r (>4)",
          "r-l"
        ],
        [
          "1",
          "4",
          "3"
        ]
      ]
    },
    {
      "id": "do-045",
      "lv": 4,
      "tag": "nhi-phan",
      "code": "vector<int> a = {3, 7, 11};\nauto it = lower_bound(a.begin(), a.end(), 20);\ncout << (it == a.end() ? -1 : *it);",
      "a": [
        "-1",
        "11",
        "20",
        "0"
      ],
      "ok": 0,
      "why": "Không có phần tử nào ≥ 20 nên it == a.end(), in -1.",
      "trace": [
        [
          "it == a.end()",
          "kết quả"
        ],
        [
          "true",
          "-1"
        ]
      ]
    },
    {
      "id": "do-046",
      "lv": 3,
      "tag": "quay-lui",
      "code": "int cnt = 0;\nvoid go(int i, int s) {\n    if (i == 3) { if (s == 2) cnt++; return; }\n    go(i + 1, s);\n    go(i + 1, s + 1);\n}\nint main() { go(0, 0); cout << cnt; }",
      "a": [
        "3",
        "1",
        "6",
        "8"
      ],
      "ok": 0,
      "why": "Số dãy nhị phân độ dài 3 có đúng 2 bit 1 là C(3, 2) = 3.",
      "trace": [
        [
          "nhánh",
          "độ dài",
          "tổng s"
        ],
        [
          "011, 101, 110",
          "3",
          "2"
        ]
      ]
    },
    {
      "id": "do-047",
      "lv": 3,
      "tag": "quay-lui",
      "code": "int f(int n) {\n    if (n <= 2) return 1;\n    return f(n - 1) + f(n - 2);\n}\nint main() { cout << f(6); }",
      "a": [
        "8",
        "5",
        "13",
        "6"
      ],
      "ok": 0,
      "why": "Dãy Fibonacci: 1, 1, 2, 3, 5, 8 → f(6) = 8.",
      "trace": [
        [
          "n",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6"
        ],
        [
          "f(n)",
          "1",
          "1",
          "2",
          "3",
          "5",
          "8"
        ]
      ]
    },
    {
      "id": "do-048",
      "lv": 4,
      "tag": "quay-lui",
      "code": "vector<int> p = {1, 2, 3};\nint c = 0;\ndo { c++; } while (next_permutation(p.begin(), p.end()));\ncout << c;",
      "a": [
        "6",
        "3",
        "9",
        "5"
      ],
      "ok": 0,
      "why": "next_permutation duyệt hết 3! = 6 hoán vị của {1, 2, 3}.",
      "trace": [
        [
          "lần",
          "hoán vị"
        ],
        [
          "1..6",
          "123..321 (6 hoán vị)"
        ]
      ]
    },
    {
      "id": "do-049",
      "lv": 4,
      "tag": "bitmask",
      "code": "int x = 13; // 1101_2\ncout << __builtin_popcount(x) << ' ' << (x & -x);",
      "a": [
        "3 1",
        "3 4",
        "2 1",
        "4 1"
      ],
      "ok": 0,
      "why": "13 = 1101₂ có 3 bit 1; bit 1 thấp nhất là 2⁰ = 1.",
      "trace": [
        [
          "x",
          "nhị phân",
          "popcount",
          "x&-x"
        ],
        [
          "13",
          "1101",
          "3",
          "1"
        ]
      ]
    },
    {
      "id": "do-050",
      "lv": 4,
      "tag": "bitmask",
      "code": "int a[3] = {2, 3, 5}, cnt = 0;\nfor (int m = 1; m < 8; m++) {\n    int s = 0;\n    for (int i = 0; i < 3; i++) if (m >> i & 1) s += a[i];\n    if (s == 5) cnt++;\n}\ncout << cnt;",
      "a": [
        "2",
        "1",
        "3",
        "4"
      ],
      "ok": 0,
      "why": "Hai tập con khác rỗng tổng bằng 5 là {2, 3} và {5}.",
      "trace": [
        [
          "mask",
          "tập con",
          "tổng"
        ],
        [
          "011 (3)",
          "{2,3}",
          "5"
        ],
        [
          "100 (4)",
          "{5}",
          "5"
        ]
      ]
    },
    {
      "id": "do-051",
      "lv": 3,
      "tag": "stl",
      "code": "set<int> s = {5, 2, 5, 1, 2};\ncout << s.size() << ' ' << *s.begin();",
      "a": [
        "3 1",
        "5 1",
        "3 5",
        "3 2"
      ],
      "ok": 0,
      "why": "set tự loại phần tử trùng và sắp tăng dần: {1, 2, 5}, size=3, đầu=1.",
      "trace": [
        [
          "tập s",
          "size",
          "*s.begin()"
        ],
        [
          "{1, 2, 5}",
          "3",
          "1"
        ]
      ]
    },
    {
      "id": "do-052",
      "lv": 3,
      "tag": "stl",
      "code": "stack<int> st;\nst.push(3); st.push(7); st.pop(); st.push(5);\ncout << st.top();",
      "a": [
        "5",
        "7",
        "3",
        "2"
      ],
      "ok": 0,
      "why": "Vào 3, vào 7, bỏ 7, vào 5 → đỉnh ngăn xếp là 5.",
      "trace": [
        [
          "lệnh",
          "ngăn xếp"
        ],
        [
          "push 3,7",
          "[3, 7]"
        ],
        [
          "pop",
          "[3]"
        ],
        [
          "push 5",
          "[3, 5]"
        ]
      ]
    },
    {
      "id": "do-053",
      "lv": 3,
      "tag": "stl",
      "code": "queue<int> q;\nq.push(4); q.push(9); q.pop(); q.push(2);\ncout << q.front();",
      "a": [
        "9",
        "4",
        "2",
        "1"
      ],
      "ok": 0,
      "why": "Vào 4, vào 9, bỏ 4 (đầu hàng đợi), vào 2 → đầu hàng đợi là 9.",
      "trace": [
        [
          "lệnh",
          "hàng đợi"
        ],
        [
          "push 4,9",
          "[4, 9]"
        ],
        [
          "pop",
          "[9]"
        ],
        [
          "push 2",
          "[9, 2]"
        ]
      ]
    },
    {
      "id": "do-054",
      "lv": 4,
      "tag": "stl",
      "code": "priority_queue<int, vector<int>, greater<int>> pq;\npq.push(8); pq.push(2); pq.push(5); pq.pop();\ncout << pq.top();",
      "a": [
        "5",
        "8",
        "2",
        "3"
      ],
      "ok": 0,
      "why": "Min-heap đẩy 8, 2, 5; pop() bỏ phần tử nhỏ nhất là 2, còn đỉnh 5.",
      "trace": [
        [
          "lệnh",
          "min-heap"
        ],
        [
          "push 8,2,5",
          "{2, 5, 8}"
        ],
        [
          "pop",
          "{5, 8}"
        ]
      ]
    },
    {
      "id": "do-055",
      "lv": 4,
      "tag": "stl",
      "code": "vector<int> v = {4, 1, 4, 2, 1};\nsort(v.begin(), v.end());\nv.erase(unique(v.begin(), v.end()), v.end());\ncout << v.size();",
      "a": [
        "3",
        "5",
        "4",
        "2"
      ],
      "ok": 0,
      "why": "sort + unique + erase lọc trùng còn {1, 2, 4}, kích thước 3.",
      "trace": [
        [
          "bước",
          "v"
        ],
        [
          "sort",
          "1 1 2 4 4"
        ],
        [
          "unique+erase",
          "1 2 4"
        ]
      ]
    },
    {
      "id": "do-056",
      "lv": 3,
      "tag": "so-hoc",
      "code": "long long p = 1, a = 2, n = 5, M = 100;\nwhile (n > 0) {\n    if (n & 1) p = p * a % M;\n    a = a * a % M; n >>= 1;\n}\ncout << p;",
      "a": [
        "32",
        "16",
        "64",
        "10"
      ],
      "ok": 0,
      "why": "Luỹ thừa nhanh tính 2⁵ mod 100 = 32.",
      "trace": [
        [
          "n",
          "n&1",
          "a",
          "p"
        ],
        [
          "5",
          "1",
          "2->4",
          "2"
        ],
        [
          "2",
          "0",
          "4->16",
          "2"
        ],
        [
          "1",
          "1",
          "16->56",
          "32"
        ]
      ]
    },
    {
      "id": "do-057",
      "lv": 3,
      "tag": "so-hoc",
      "code": "int n = 12, c = 0;\nfor (int i = 1; i * i <= n; i++)\n    if (n % i == 0) c += (i * i == n ? 1 : 2);\ncout << c;",
      "a": [
        "6",
        "4",
        "5",
        "3"
      ],
      "ok": 0,
      "why": "Các ước của 12 là 1, 2, 3, 4, 6, 12 → 6 ước.",
      "trace": [
        [
          "i",
          "cặp ước",
          "c"
        ],
        [
          "1",
          "(1,12)",
          "2"
        ],
        [
          "2",
          "(2,6)",
          "4"
        ],
        [
          "3",
          "(3,4)",
          "6"
        ]
      ]
    },
    {
      "id": "do-058",
      "lv": 4,
      "tag": "qhd",
      "code": "int dp[6] = {1, 1};\nfor (int i = 2; i <= 5; i++) dp[i] = dp[i-1] + dp[i-2];\ncout << dp[5];",
      "a": [
        "8",
        "5",
        "13",
        "3"
      ],
      "ok": 0,
      "why": "dp = {1, 1, 2, 3, 5, 8} → dp[5] = 8.",
      "trace": [
        [
          "i",
          "0",
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        [
          "dp[i]",
          "1",
          "1",
          "2",
          "3",
          "5",
          "8"
        ]
      ]
    },
    {
      "id": "do-059",
      "lv": 4,
      "tag": "qhd",
      "code": "int w[3]={2,3,4}, v[3]={3,4,5}, dp[6]={0};\nfor (int i=0;i<3;i++) for (int j=5;j>=w[i];j--)\n    dp[j]=max(dp[j], dp[j-w[i]]+v[i]);\ncout << dp[5];",
      "a": [
        "7",
        "8",
        "5",
        "9"
      ],
      "ok": 0,
      "why": "Cái túi 0/1 sức chứa 5: chọn đồ (2,3) và (3,4) được tổng giá trị 7.",
      "trace": [
        [
          "i",
          "dp[0..5]"
        ],
        [
          "0 (2,3)",
          "0 0 3 3 3 3"
        ],
        [
          "1 (3,4)",
          "0 0 3 4 4 7"
        ],
        [
          "2 (4,5)",
          "0 0 3 4 5 7"
        ]
      ]
    },
    {
      "id": "do-060",
      "lv": 4,
      "tag": "modulo",
      "code": "long long a = 1000000005LL, b = 10;\ncout << (a + b) % 1000000007LL;",
      "a": [
        "8",
        "15",
        "1000000015",
        "7"
      ],
      "ok": 0,
      "why": "1000000015 chia 1000000007 dư 8.",
      "trace": [
        [
          "a+b",
          "MOD",
          "(a+b)%MOD"
        ],
        [
          "1000000015",
          "1000000007",
          "8"
        ]
      ]
    }
  ],
  "xep-code": [
    {
      "id": "xc-001",
      "lv": 1,
      "tag": "vong-lap",
      "de": "In tổng các số chẵn từ 2 đến n.",
      "lines": [
        "int n; cin >> n;",
        "long long s = 0;",
        "for (int i = 2; i <= n; i += 2)",
        "    s += i;",
        "cout << s;"
      ],
      "bay": [
        "for (int i = 1; i < n; i++)"
      ],
      "tests": [
        [
          "6",
          "12"
        ],
        [
          "1",
          "0"
        ],
        [
          "10",
          "30"
        ]
      ]
    },
    {
      "id": "xc-002",
      "lv": 1,
      "tag": "nhap-mon",
      "de": "Đọc hai số nguyên a, b và in ra số lớn hơn.",
      "lines": [
        "int a, b; cin >> a >> b;",
        "if (a > b)",
        "    cout << a;",
        "else",
        "    cout << b;"
      ],
      "bay": [
        "if (a = b)"
      ],
      "tests": [
        [
          "3 9",
          "9"
        ],
        [
          "10 4",
          "10"
        ],
        [
          "5 5",
          "5"
        ]
      ]
    },
    {
      "id": "xc-003",
      "lv": 1,
      "tag": "vong-lap",
      "de": "Đếm số chữ số của số nguyên dương n.",
      "lines": [
        "long long n; cin >> n;",
        "int c = 0;",
        "while (n > 0) {",
        "    c++; n /= 10;",
        "}",
        "cout << c;"
      ],
      "bay": [
        "n %= 10;"
      ],
      "tests": [
        [
          "1234",
          "4"
        ],
        [
          "7",
          "1"
        ],
        [
          "100000",
          "6"
        ]
      ]
    },
    {
      "id": "xc-004",
      "lv": 1,
      "tag": "mang",
      "de": "Tìm giá trị lớn nhất trong mảng n phần tử.",
      "lines": [
        "int n; cin >> n;",
        "vector<int> a(n);",
        "for (int &x : a) cin >> x;",
        "int mx = a[0];",
        "for (int x : a) mx = max(mx, x);",
        "cout << mx;"
      ],
      "bay": [
        "int mx = 0;"
      ],
      "tests": [
        [
          "4\n-5 -2 -9 -3",
          "-2"
        ],
        [
          "3\n1 9 4",
          "9"
        ],
        [
          "1\n7",
          "7"
        ]
      ]
    },
    {
      "id": "xc-005",
      "lv": 1,
      "tag": "xau",
      "de": "Đếm số lần ký tự 'a' xuất hiện trong xâu s.",
      "lines": [
        "string s; cin >> s;",
        "int c = 0;",
        "for (char ch : s)",
        "    if (ch == 'a') c++;",
        "cout << c;"
      ],
      "bay": [
        "if (ch = 'a') c++;"
      ],
      "tests": [
        [
          "banana",
          "3"
        ],
        [
          "xyz",
          "0"
        ],
        [
          "aaaa",
          "4"
        ]
      ]
    },
    {
      "id": "xc-006",
      "lv": 2,
      "tag": "ham",
      "de": "Tính ước chung lớn nhất của hai số nguyên dương a và b bằng Euclid.",
      "lines": [
        "long long a, b; cin >> a >> b;",
        "while (b != 0) {",
        "    long long r = a % b;",
        "    a = b; b = r;",
        "}",
        "cout << a;"
      ],
      "bay": [
        "a = a / b;"
      ],
      "tests": [
        [
          "18 12",
          "6"
        ],
        [
          "7 5",
          "1"
        ],
        [
          "24 8",
          "8"
        ]
      ]
    },
    {
      "id": "xc-007",
      "lv": 2,
      "tag": "so-hoc",
      "de": "Kiểm tra n có phải số nguyên tố không (in YES hoặc NO).",
      "lines": [
        "long long n; cin >> n;",
        "bool ok = (n >= 2);",
        "for (long long i = 2; i * i <= n; i++)",
        "    if (n % i == 0) { ok = false; break; }",
        "cout << (ok ? \"YES\" : \"NO\");"
      ],
      "bay": [
        "bool ok = true;"
      ],
      "tests": [
        [
          "1",
          "NO"
        ],
        [
          "17",
          "YES"
        ],
        [
          "15",
          "NO"
        ]
      ]
    },
    {
      "id": "xc-008",
      "lv": 2,
      "tag": "mang",
      "de": "Đảo ngược mảng n phần tử và in ra cách nhau bởi dấu cách.",
      "lines": [
        "int n; cin >> n;",
        "vector<int> a(n);",
        "for (int &x : a) cin >> x;",
        "for (int i = 0; i < n / 2; i++)",
        "    swap(a[i], a[n - 1 - i]);",
        "for (int x : a) cout << x << ' ';"
      ],
      "bay": [
        "for (int i = 0; i < n; i++)"
      ],
      "tests": [
        [
          "4\n1 2 3 4",
          "4 3 2 1"
        ],
        [
          "3\n9 5 2",
          "2 5 9"
        ],
        [
          "1\n8",
          "8"
        ]
      ]
    },
    {
      "id": "xc-009",
      "lv": 2,
      "tag": "xau",
      "de": "Kiểm tra xâu s có đối xứng (palindrome) không.",
      "lines": [
        "string s; cin >> s;",
        "int l = 0, r = (int)s.size() - 1;",
        "bool ok = true;",
        "while (l < r) {",
        "    if (s[l++] != s[r--]) { ok = false; break; }",
        "}",
        "cout << (ok ? \"YES\" : \"NO\");"
      ],
      "bay": [
        "int l = 0, r = s.size();"
      ],
      "tests": [
        [
          "abba",
          "YES"
        ],
        [
          "abc",
          "NO"
        ],
        [
          "a",
          "YES"
        ]
      ]
    },
    {
      "id": "xc-010",
      "lv": 2,
      "tag": "sap-xep",
      "de": "Đếm số giá trị phân biệt trong mảng n phần tử.",
      "lines": [
        "int n; cin >> n;",
        "vector<int> a(n);",
        "for (int &x : a) cin >> x;",
        "sort(a.begin(), a.end());",
        "a.erase(unique(a.begin(), a.end()), a.end());",
        "cout << a.size();"
      ],
      "bay": [
        "reverse(a.begin(), a.end());"
      ],
      "tests": [
        [
          "5\n3 1 3 2 1",
          "3"
        ],
        [
          "3\n7 7 7",
          "1"
        ],
        [
          "4\n1 2 3 4",
          "4"
        ]
      ]
    },
    {
      "id": "xc-011",
      "lv": 2,
      "tag": "tien-to",
      "de": "Tính mảng tổng tiền tố rồi trả lời tổng đoạn [l, r] (1-index).",
      "lines": [
        "int n, l, r; cin >> n >> l >> r;",
        "vector<long long> s(n + 1, 0);",
        "for (int i = 1; i <= n; i++) {",
        "    long long x; cin >> x;",
        "    s[i] = s[i - 1] + x;",
        "}",
        "cout << s[r] - s[l - 1];"
      ],
      "bay": [
        "cout << s[r] - s[l];"
      ],
      "tests": [
        [
          "5 2 4\n1 2 3 4 5",
          "9"
        ],
        [
          "3 1 3\n10 20 30",
          "60"
        ],
        [
          "4 3 3\n5 6 7 8",
          "7"
        ]
      ]
    },
    {
      "id": "xc-012",
      "lv": 2,
      "tag": "ngan-xep",
      "de": "Kiểm tra xâu ngoặc tròn '(' và ')' có hợp lệ không.",
      "lines": [
        "string s; cin >> s;",
        "int bal = 0;",
        "for (char c : s) {",
        "    bal += (c == '(' ? 1 : -1);",
        "    if (bal < 0) break;",
        "}",
        "cout << (bal == 0 ? \"YES\" : \"NO\");"
      ],
      "bay": [
        "cout << \"YES\";"
      ],
      "tests": [
        [
          "(())",
          "YES"
        ],
        [
          "())(",
          "NO"
        ],
        [
          "(()",
          "NO"
        ]
      ]
    },
    {
      "id": "xc-013",
      "lv": 3,
      "tag": "nhi-phan",
      "de": "Tìm vị trí (0-index) của x trong mảng tăng dần, không thấy in -1.",
      "lines": [
        "int n, x; cin >> n >> x;",
        "vector<int> a(n);",
        "for (int &v : a) cin >> v;",
        "int lo = 0, hi = n - 1, ans = -1;",
        "while (lo <= hi) {",
        "    int m = (lo + hi) / 2;",
        "    if (a[m] == x) { ans = m; break; }",
        "    if (a[m] < x) lo = m + 1; else hi = m - 1;",
        "}",
        "cout << ans;"
      ],
      "bay": [
        "if (a[m] < x) hi = m - 1;"
      ],
      "tests": [
        [
          "5 7\n1 3 7 9 11",
          "2"
        ],
        [
          "4 5\n1 2 4 8",
          "-1"
        ],
        [
          "1 3\n3",
          "0"
        ]
      ]
    },
    {
      "id": "xc-014",
      "lv": 3,
      "tag": "hai-con-tro",
      "de": "Tìm độ dài đoạn liên tiếp dài nhất có tổng ≤ S (mảng dương).",
      "lines": [
        "int n; long long S; cin >> n >> S;",
        "vector<long long> a(n);",
        "for (auto &x : a) cin >> x;",
        "long long cur = 0; int l = 0, best = 0;",
        "for (int r = 0; r < n; r++) {",
        "    cur += a[r];",
        "    while (cur > S) cur -= a[l++];",
        "    best = max(best, r - l + 1);",
        "}",
        "cout << best;"
      ],
      "bay": [
        "if (cur > S) cur -= a[l++];"
      ],
      "tests": [
        [
          "5 4\n2 1 1 3 1",
          "3"
        ],
        [
          "3 2\n5 6 7",
          "0"
        ],
        [
          "4 10\n1 2 3 4",
          "4"
        ]
      ]
    },
    {
      "id": "xc-015",
      "lv": 3,
      "tag": "modulo",
      "de": "Tính a^b mod 1000000007 bằng luỹ thừa nhanh.",
      "lines": [
        "long long a, b; cin >> a >> b;",
        "long long res = 1, M = 1000000007;",
        "a %= M;",
        "while (b > 0) {",
        "    if (b & 1) res = res * a % M;",
        "    a = a * a % M; b >>= 1;",
        "}",
        "cout << res;"
      ],
      "bay": [
        "b <<= 1;"
      ],
      "tests": [
        [
          "2 10",
          "1024"
        ],
        [
          "3 0",
          "1"
        ],
        [
          "10 9",
          "1000000000"
        ]
      ]
    },
    {
      "id": "xc-016",
      "lv": 3,
      "tag": "qhd",
      "de": "Tìm tổng đoạn con không rỗng lớn nhất (Kadane).",
      "lines": [
        "int n; cin >> n;",
        "long long cur = 0, best = -4e18;",
        "for (int i = 0; i < n; i++) {",
        "    long long x; cin >> x;",
        "    cur = max(x, cur + x);",
        "    best = max(best, cur);",
        "}",
        "cout << best;"
      ],
      "bay": [
        "long long best = 0;"
      ],
      "tests": [
        [
          "6\n-2 5 -1 3 -6 2",
          "7"
        ],
        [
          "3\n-5 -2 -8",
          "-2"
        ],
        [
          "4\n1 2 3 4",
          "10"
        ]
      ]
    },
    {
      "id": "xc-017",
      "lv": 3,
      "tag": "ngan-xep",
      "de": "Tìm vị trí (1-index) phần tử lớn hơn gần nhất bên trái, không có in 0.",
      "lines": [
        "int n; cin >> n;",
        "vector<int> a(n + 1), st;",
        "for (int i = 1; i <= n; i++) {",
        "    cin >> a[i];",
        "    while (!st.empty() && a[st.back()] <= a[i]) st.pop_back();",
        "    cout << (st.empty() ? 0 : st.back()) << ' ';",
        "    st.push_back(i);",
        "}"
      ],
      "bay": [
        "while (!st.empty() && a[st.back()] >= a[i])"
      ],
      "tests": [
        [
          "6\n4 2 5 1 6 3",
          "0 1 0 3 0 5"
        ],
        [
          "3\n1 2 3",
          "0 0 0"
        ],
        [
          "3\n3 2 1",
          "0 1 2"
        ]
      ]
    },
    {
      "id": "xc-018",
      "lv": 3,
      "tag": "do-thi",
      "de": "Đếm số đỉnh đi tới được từ đỉnh 1 trong đồ thị vô hướng.",
      "lines": [
        "int n, m; cin >> n >> m;",
        "vector<vector<int>> g(n + 1);",
        "for (int i = 0, u, v; i < m; i++) { cin >> u >> v; g[u].push_back(v); g[v].push_back(u); }",
        "vector<int> vis(n + 1, 0), q = {1}; vis[1] = 1;",
        "for (size_t i = 0; i < q.size(); i++)",
        "    for (int v : g[q[i]]) if (!vis[v]) { vis[v] = 1; q.push_back(v); }",
        "cout << q.size();"
      ],
      "bay": [
        "cout << n;"
      ],
      "tests": [
        [
          "4 2\n1 2\n2 3",
          "3"
        ],
        [
          "3 0",
          "1"
        ],
        [
          "3 2\n1 2\n1 3",
          "3"
        ]
      ]
    },
    {
      "id": "xc-019",
      "lv": 4,
      "tag": "dsu",
      "de": "Đếm số thành phần liên thông sau m cạnh bằng DSU.",
      "lines": [
        "int n, m; cin >> n >> m;",
        "vector<int> p(n + 1); iota(p.begin(), p.end(), 0);",
        "auto f = [&](int u) { while (p[u] != u) u = p[u] = p[p[u]]; return u; };",
        "int comps = n;",
        "while (m--) { int u, v; cin >> u >> v; u = f(u); v = f(v); if (u != v) { p[u] = v; comps--; } }",
        "cout << comps;"
      ],
      "bay": [
        "comps++;"
      ],
      "tests": [
        [
          "5 3\n1 2\n2 3\n4 5",
          "2"
        ],
        [
          "4 0",
          "4"
        ],
        [
          "3 3\n1 2\n2 3\n1 3",
          "1"
        ]
      ]
    },
    {
      "id": "xc-020",
      "lv": 4,
      "tag": "qhd",
      "de": "Tính độ dài dãy con tăng nghiêm ngặt dài nhất (LIS) O(n log n).",
      "lines": [
        "int n; cin >> n;",
        "vector<int> d;",
        "for (int i = 0, x; i < n; i++) {",
        "    cin >> x;",
        "    auto it = lower_bound(d.begin(), d.end(), x);",
        "    if (it == d.end()) d.push_back(x); else *it = x;",
        "}",
        "cout << d.size();"
      ],
      "bay": [
        "auto it = upper_bound(d.begin(), d.end(), x);"
      ],
      "tests": [
        [
          "6\n3 1 4 1 5 9",
          "4"
        ],
        [
          "4\n5 4 3 2",
          "1"
        ],
        [
          "5\n1 2 2 3 4",
          "4"
        ]
      ]
    },
    {
      "id": "xc-021",
      "lv": 4,
      "tag": "so-hoc",
      "de": "Đếm số nguyên tố không vượt quá n bằng sàng Eratosthenes.",
      "lines": [
        "int n; cin >> n;",
        "vector<bool> p(n + 1, true); p[0] = p[1] = false;",
        "for (int i = 2; i * i <= n; i++)",
        "    if (p[i]) for (int j = i * i; j <= n; j += i) p[j] = false;",
        "int c = 0; for (int i = 2; i <= n; i++) if (p[i]) c++;",
        "cout << c;"
      ],
      "bay": [
        "p[0] = p[1] = true;"
      ],
      "tests": [
        [
          "10",
          "4"
        ],
        [
          "2",
          "1"
        ],
        [
          "20",
          "8"
        ]
      ]
    },
    {
      "id": "xc-022",
      "lv": 4,
      "tag": "bitmask",
      "de": "Đếm số tập con khác rỗng của n số có tổng chẵn.",
      "lines": [
        "int n; cin >> n;",
        "vector<int> a(n); for (int &x : a) cin >> x;",
        "int ans = 0;",
        "for (int m = 1; m < (1 << n); m++) {",
        "    int s = 0; for (int i = 0; i < n; i++) if (m >> i & 1) s += a[i];",
        "    if (s % 2 == 0) ans++;",
        "}",
        "cout << ans;"
      ],
      "bay": [
        "for (int m = 0; m < (1 << n); m++)"
      ],
      "tests": [
        [
          "3\n1 2 3",
          "3"
        ],
        [
          "2\n2 4",
          "3"
        ],
        [
          "1\n5",
          "0"
        ]
      ]
    },
    {
      "id": "xc-023",
      "lv": 4,
      "tag": "cay-phan-doan",
      "de": "Cài đặt hai hàm add và sum cho cây Fenwick (BIT).",
      "lines": [
        "int n, q; cin >> n >> q;",
        "vector<long long> bit(n + 1, 0);",
        "auto add = [&](int i, long long v) { for (; i <= n; i += i & -i) bit[i] += v; };",
        "auto sum = [&](int i) { long long s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };",
        "while (q--) { int t, a, b; cin >> t >> a >> b; if (t == 1) add(a, b); else cout << sum(b) - sum(a - 1) << ' '; }"
      ],
      "bay": [
        "for (; i >= 0; i -= i & -i)"
      ],
      "tests": [
        [
          "4 3\n1 2 5\n1 4 3\n2 1 4",
          "8"
        ],
        [
          "3 2\n1 1 10\n2 1 2",
          "10"
        ],
        [
          "2 2\n1 2 7\n2 2 2",
          "7"
        ]
      ]
    },
    {
      "id": "xc-024",
      "lv": 4,
      "tag": "topo",
      "de": "Đếm số đỉnh đưa vào thứ tự topo (kiểm tra DAG không chu trình).",
      "lines": [
        "int n, m; cin >> n >> m;",
        "vector<vector<int>> g(n + 1); vector<int> in(n + 1, 0);",
        "for (int i = 0, u, v; i < m; i++) { cin >> u >> v; g[u].push_back(v); in[v]++; }",
        "queue<int> q; for (int i = 1; i <= n; i++) if (!in[i]) q.push(i);",
        "int cnt = 0; while (!q.empty()) { int u = q.front(); q.pop(); cnt++; for (int v : g[u]) if (!--in[v]) q.push(v); }",
        "cout << cnt;"
      ],
      "bay": [
        "if (++in[v] == 0)"
      ],
      "tests": [
        [
          "3 2\n1 2\n2 3",
          "3"
        ],
        [
          "3 3\n1 2\n2 3\n3 1",
          "0"
        ],
        [
          "4 2\n1 3\n2 4",
          "4"
        ]
      ]
    }
  ],
  "robot-voi": [
    {
      "id": "rv-01",
      "lv": 1,
      "tag": "nhap-mon",
      "w": 5,
      "h": 5,
      "start": [
        0,
        2,
        "E"
      ],
      "goal": [
        3,
        2
      ],
      "wall": [
        [
          1,
          1
        ],
        [
          1,
          3
        ]
      ],
      "toiUu": 3,
      "canF": false,
      "goi": "Đi thẳng 3 bước sang phải để tới chuối."
    },
    {
      "id": "rv-02",
      "lv": 1,
      "tag": "nhap-mon",
      "w": 5,
      "h": 5,
      "start": [
        1,
        3,
        "E"
      ],
      "goal": [
        3,
        1
      ],
      "wall": [
        [
          2,
          2
        ],
        [
          3,
          3
        ]
      ],
      "toiUu": 5,
      "canF": false,
      "goi": "Tiến 2 bước, quay trái, rồi tiến 2 bước lên trên."
    },
    {
      "id": "rv-03",
      "lv": 1,
      "tag": "nhap-mon",
      "w": 5,
      "h": 5,
      "start": [
        0,
        4,
        "N"
      ],
      "goal": [
        2,
        1
      ],
      "wall": [
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ]
      ],
      "toiUu": 7,
      "canF": false,
      "goi": "Đi vòng qua bức tường chữ L ở giữa sân."
    },
    {
      "id": "rv-04",
      "lv": 1,
      "tag": "nhap-mon",
      "w": 5,
      "h": 5,
      "start": [
        4,
        0,
        "S"
      ],
      "goal": [
        1,
        3
      ],
      "wall": [
        [
          3,
          0
        ],
        [
          3,
          1
        ],
        [
          2,
          2
        ],
        [
          1,
          2
        ]
      ],
      "toiUu": 7,
      "canF": false,
      "goi": "Đi xuống dưới rồi rẽ phải vòng qua tường tới đích."
    },
    {
      "id": "rv-05",
      "lv": 1,
      "tag": "vong-lap",
      "w": 6,
      "h": 5,
      "start": [
        0,
        2,
        "E"
      ],
      "goal": [
        5,
        2
      ],
      "wall": [
        [
          2,
          1
        ],
        [
          3,
          3
        ]
      ],
      "toiUu": 2,
      "canF": false,
      "goi": "Dùng khối Lặp 5 lần [ Tiến ] chỉ tốn 2 khối lệnh!"
    },
    {
      "id": "rv-06",
      "lv": 2,
      "tag": "vong-lap",
      "w": 6,
      "h": 6,
      "start": [
        0,
        5,
        "E"
      ],
      "goal": [
        5,
        0
      ],
      "wall": [
        [
          1,
          4
        ],
        [
          2,
          3
        ],
        [
          3,
          2
        ],
        [
          4,
          1
        ]
      ],
      "toiUu": 5,
      "canF": false,
      "goi": "Lặp 5 lần Tiến, Quay trái, rồi Lặp 5 lần Tiến."
    },
    {
      "id": "rv-07",
      "lv": 2,
      "tag": "vong-lap",
      "w": 6,
      "h": 6,
      "start": [
        0,
        5,
        "N"
      ],
      "goal": [
        3,
        2
      ],
      "wall": [
        [
          1,
          5
        ],
        [
          0,
          3
        ],
        [
          2,
          4
        ],
        [
          1,
          2
        ],
        [
          3,
          3
        ]
      ],
      "toiUu": 5,
      "canF": false,
      "goi": "Leo bậc thang: Lặp 3 lần [ Tiến, Quay phải, Tiến, Quay trái ]!"
    },
    {
      "id": "rv-08",
      "lv": 2,
      "tag": "vong-lap",
      "w": 7,
      "h": 6,
      "start": [
        1,
        4,
        "E"
      ],
      "goal": [
        5,
        1
      ],
      "wall": [
        [
          2,
          4
        ],
        [
          3,
          3
        ],
        [
          4,
          2
        ]
      ],
      "toiUu": 5,
      "canF": false,
      "goi": "Đi lên 3 bước rồi sang phải 4 bước bằng hai vòng Lặp."
    },
    {
      "id": "rv-09",
      "lv": 2,
      "tag": "ham",
      "w": 6,
      "h": 6,
      "start": [
        0,
        5,
        "E"
      ],
      "goal": [
        4,
        1
      ],
      "wall": [
        [
          0,
          4
        ],
        [
          2,
          4
        ],
        [
          2,
          2
        ],
        [
          4,
          2
        ]
      ],
      "toiUu": 7,
      "canF": true,
      "goi": "Định nghĩa F() là [ Tiến, Quay trái, Tiến, Quay phải ] rồi gọi F() nhiều lần."
    },
    {
      "id": "rv-10",
      "lv": 2,
      "tag": "ham",
      "w": 7,
      "h": 6,
      "start": [
        0,
        2,
        "E"
      ],
      "goal": [
        6,
        2
      ],
      "wall": [
        [
          1,
          2
        ],
        [
          3,
          2
        ],
        [
          5,
          2
        ],
        [
          2,
          1
        ],
        [
          4,
          1
        ]
      ],
      "toiUu": 9,
      "canF": true,
      "goi": "Dùng F() để nhảy vòng xuống dưới qua một hòn đá rồi gọi lại."
    },
    {
      "id": "rv-11",
      "lv": 3,
      "tag": "ham",
      "w": 7,
      "h": 7,
      "start": [
        0,
        6,
        "E"
      ],
      "goal": [
        6,
        0
      ],
      "wall": [
        [
          1,
          6
        ],
        [
          1,
          5
        ],
        [
          3,
          4
        ],
        [
          3,
          3
        ],
        [
          5,
          2
        ],
        [
          5,
          1
        ]
      ],
      "toiUu": 8,
      "canF": true,
      "goi": "Mỗi đoạn đi lên 2 bước rồi sang phải 2 bước — đóng gói vào F()!"
    },
    {
      "id": "rv-12",
      "lv": 3,
      "tag": "ham",
      "w": 7,
      "h": 7,
      "start": [
        1,
        1,
        "E"
      ],
      "goal": [
        5,
        5
      ],
      "wall": [
        [
          2,
          1
        ],
        [
          1,
          3
        ],
        [
          3,
          2
        ],
        [
          2,
          4
        ],
        [
          4,
          3
        ],
        [
          3,
          5
        ],
        [
          5,
          4
        ]
      ],
      "toiUu": 7,
      "canF": true,
      "goi": "Đi theo đường chéo bậc thang bằng hàm F() lặp lại."
    },
    {
      "id": "rv-13",
      "lv": 3,
      "tag": "vong-lap",
      "w": 7,
      "h": 7,
      "start": [
        0,
        6,
        "N"
      ],
      "goal": [
        6,
        0
      ],
      "wall": [
        [
          1,
          6
        ],
        [
          0,
          4
        ],
        [
          2,
          5
        ],
        [
          2,
          3
        ],
        [
          4,
          4
        ],
        [
          4,
          2
        ],
        [
          6,
          3
        ]
      ],
      "toiUu": 6,
      "canF": true,
      "goi": "Đặt một bậc thang vào F(), rồi dùng Lặp 3 lần [ F() ]? Thực chất Lặp + F() cực gọn!"
    },
    {
      "id": "rv-14",
      "lv": 3,
      "tag": "ham",
      "w": 8,
      "h": 7,
      "start": [
        0,
        3,
        "E"
      ],
      "goal": [
        7,
        3
      ],
      "wall": [
        [
          1,
          3
        ],
        [
          2,
          3
        ],
        [
          4,
          3
        ],
        [
          5,
          3
        ],
        [
          6,
          3
        ],
        [
          3,
          2
        ],
        [
          3,
          4
        ]
      ],
      "toiUu": 8,
      "canF": true,
      "goi": "Vòng qua hai bức tường dài bằng Lặp kết hợp F()."
    },
    {
      "id": "rv-15",
      "lv": 4,
      "tag": "ham",
      "w": 8,
      "h": 8,
      "start": [
        0,
        7,
        "E"
      ],
      "goal": [
        7,
        0
      ],
      "wall": [
        [
          1,
          7
        ],
        [
          2,
          6
        ],
        [
          3,
          5
        ],
        [
          4,
          4
        ],
        [
          5,
          3
        ],
        [
          6,
          2
        ],
        [
          7,
          1
        ]
      ],
      "toiUu": 5,
      "canF": true,
      "goi": "Đi dọc cạnh dưới? Không, có thể leo sát tường bằng Lặp 7 lần hoặc F()!"
    },
    {
      "id": "rv-16",
      "lv": 4,
      "tag": "ham",
      "w": 8,
      "h": 8,
      "start": [
        0,
        0,
        "E"
      ],
      "goal": [
        7,
        7
      ],
      "wall": [
        [
          0,
          1
        ],
        [
          2,
          0
        ],
        [
          1,
          2
        ],
        [
          3,
          1
        ],
        [
          2,
          3
        ],
        [
          4,
          2
        ],
        [
          3,
          4
        ],
        [
          5,
          3
        ],
        [
          4,
          5
        ],
        [
          6,
          4
        ],
        [
          5,
          6
        ],
        [
          7,
          5
        ],
        [
          6,
          7
        ]
      ],
      "toiUu": 6,
      "canF": true,
      "goi": "Đường bậc thang xuyên mê cung 8×8: đặt 1 bậc vào F() rồi Lặp 7 lần!"
    }
  ]
};
