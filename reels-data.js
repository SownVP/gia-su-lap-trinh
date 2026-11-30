window.REELS = [
  {
    id: 'tien-to-1',
    type: 'html',
    src: 'minh-hoa/tien-to.html',
    topic: 'tien-to',
    title: 'Tổng tiền tố',
    cap: 'Xây mảng S một lần trong O(n). Sau đó tổng mọi đoạn [l, r] chỉ là một phép trừ S[r] − S[l−1].',
    dur: 21.7,
    lv: 2,
    quiz: {
      q: 'Có mảng tổng tiền tố S (đánh số từ 1, S[0] = 0), tổng đoạn [l..r] bằng?',
      a: ['S[r] - S[l - 1]', 'S[r] - S[l]', 'S[r + 1] - S[l]', 'S[l] - S[r - 1]'],
      ok: 0,
      why: 'S[r] chứa tổng từ 1..r, trừ S[l - 1] để bỏ phần 1..(l - 1).'
    }
  },
  {
    id: 'hai-con-tro-1',
    type: 'html',
    src: 'minh-hoa/hai-con-tro.html',
    topic: 'hai-con-tro',
    title: 'Hai con trỏ: cửa sổ trượt',
    cap: 'Con trỏ r mở rộng đoạn, con trỏ l thu hẹp khi tổng vượt quá S. Mỗi con trỏ chỉ đi tiến nên tổng cộng O(n) bước.',
    dur: 20.7,
    lv: 2,
    quiz: {
      q: 'Điều kiện để cửa sổ trượt tìm đoạn dài nhất tổng ≤ S chạy đúng là gì?',
      a: ['Mọi phần tử ≥ 0', 'Mảng đã sắp xếp tăng', 'Các phần tử đôi một khác nhau', 'Mảng chỉ chứa số nguyên tố'],
      ok: 0,
      why: 'Cần phần tử không âm để thu hẹp l chắc chắn làm tổng không tăng.'
    }
  },
  {
    id: 'sap-xep-bubble',
    type: 'html',
    src: 'minh-hoa/bubble.html',
    topic: 'sap-xep',
    title: 'Bubble Sort với đàn Bé VOI',
    cap: 'Voi lớn hơn nhảy qua voi nhỏ hơn đứng cạnh. Sau mỗi lượt, voi lớn nhất còn lại "nổi" về cuối hàng.',
    dur: 26.9,
    lv: 1,
    quiz: {
      q: 'Độ phức tạp xấu nhất của Bubble Sort với mảng n phần tử là?',
      a: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      ok: 2,
      why: 'Hai vòng lặp lồng nhau duyệt tối đa khoảng n(n - 1)/2 cặp kề nhau.'
    }
  },
  {
    id: 'sap-xep-merge',
    type: 'html',
    src: 'minh-hoa/sap-xep-merge.html',
    topic: 'sap-xep',
    title: 'Merge Sort: chia đôi rồi trộn',
    cap: 'Hàng voi được chia đôi đến khi còn từng con, rồi trộn hai nửa đã xếp bằng cách so hai voi đứng đầu.',
    dur: 21.5,
    lv: 2,
    quiz: {
      q: 'Merge Sort có độ phức tạp thời gian trong trường hợp xấu nhất là?',
      a: ['O(n²)', 'O(n log n)', 'O(n)', 'O(n² log n)'],
      ok: 1,
      why: 'Chia đôi tạo log₂n tầng, mỗi tầng trộn hết O(n) phần tử.'
    }
  },
  {
    id: 'nhi-phan-1',
    type: 'html',
    src: 'minh-hoa/binary.html',
    topic: 'nhi-phan',
    title: 'Tìm kiếm nhị phân với Bé VOI',
    cap: 'Hỏi voi đứng giữa, rồi bỏ hẳn một nửa hàng. 7 voi chỉ cần tối đa 3 lần hỏi; 1 triệu voi cũng chỉ cần 20 lần.',
    dur: 17.1,
    lv: 2,
    quiz: {
      q: 'Tìm kiếm nhị phân trên 1.000.000 phần tử cần tối đa khoảng bao nhiêu bước?',
      a: ['20 bước', '1000 bước', '500.000 bước', '100 bước'],
      ok: 0,
      why: 'Mỗi bước giảm một nửa không gian tìm kiếm; 2²⁰ > 1.000.000 nên chỉ cần 20 bước.'
    }
  },
  {
    id: 'vong-lap-1',
    type: 'html',
    src: 'minh-hoa/vong-lap.html',
    topic: 'vong-lap',
    title: 'Tách chữ số bằng vòng lặp while',
    cap: 'Mỗi vòng lấy chữ số cuối bằng n % 10 rồi bỏ nó đi bằng n / 10. Số có d chữ số chạy đúng d lần.',
    dur: 19.6,
    lv: 1,
    quiz: {
      q: 'Nếu dùng while (n > 0) để đếm chữ số, trường hợp n = 0 cho ra kết quả nào?',
      a: ['1', '0', 'Lỗi chạy', 'Vòng lặp vô hạn'],
      ok: 1,
      why: 'Điều kiện n > 0 sai ngay từ đầu nên vòng while không chạy lần nào.'
    }
  },
  {
    id: 'xau-1',
    type: 'html',
    src: 'minh-hoa/xau.html',
    topic: 'xau',
    title: 'Kiểm tra xâu đối xứng (palindrome)',
    cap: 'Hai con trỏ đi từ hai đầu xâu vào giữa, so từng cặp ký tự. Chỉ cần |s|/2 lần so sánh.',
    dur: 17.2,
    lv: 1,
    quiz: {
      q: 'Kiểm tra xâu đối xứng bằng hai con trỏ từ hai đầu tốn bộ nhớ phụ bao nhiêu?',
      a: ['O(1)', 'O(|s|)', 'O(|s|²)', 'O(log |s|)'],
      ok: 0,
      why: 'Chỉ dùng hai biến chỉ số i, j mà không cần tạo bản sao xâu đảo ngược.'
    }
  },
  {
    id: 'mang-danh-dau-1',
    type: 'html',
    src: 'minh-hoa/mang-danh-dau.html',
    topic: 'mang-danh-dau',
    title: 'Mảng đánh dấu (mảng đếm)',
    cap: 'Mỗi giá trị được đếm vào ô cnt của nó. Suy ra ngay số giá trị khác nhau, MEX và dãy đã sắp xếp trong O(n + V).',
    dur: 20.5,
    lv: 2,
    quiz: {
      q: 'Giá trị MEX của dãy [0, 1, 3, 4] là bao nhiêu?',
      a: ['0', '2', '5', '1'],
      ok: 1,
      why: 'MEX là số nguyên không âm nhỏ nhất không xuất hiện trong dãy, tức là 2.'
    }
  },
  {
    id: 'so-hoc-1',
    type: 'html',
    src: 'minh-hoa/so-hoc.html',
    topic: 'so-hoc',
    title: 'Sàng Eratosthenes',
    cap: 'Lấy số nhỏ nhất chưa bị gạch (là số nguyên tố) rồi gạch hết bội của nó, bắt đầu từ p². Chỉ xét p ≤ √N.',
    dur: 19.8,
    lv: 2,
    quiz: {
      q: 'Vì sao sàng Eratosthenes chỉ cần bắt đầu gạch bội của p từ p²?',
      a: ['Các bội nhỏ hơn p² đã bị ước nhỏ hơn gạch', 'Bội nhỏ hơn p² đều là số lẻ', 'Để tránh tràn bộ nhớ', 'p² là bội lớn nhất của p'],
      ok: 0,
      why: 'Mọi hợp số k·p với k < p đều có ước nguyên tố ≤ k < p nên đã bị gạch trước đó.'
    }
  },
  {
    id: 'modulo-1',
    type: 'html',
    src: 'minh-hoa/modulo.html',
    topic: 'modulo',
    title: 'Luỹ thừa nhanh',
    cap: 'Viết số mũ ở dạng nhị phân, mỗi bước bình phương cơ số và nhân vào kết quả khi gặp bit 1. Mũ 10¹⁸ chỉ ~60 bước.',
    dur: 20.5,
    lv: 2,
    quiz: {
      q: 'Độ phức tạp của phép tính a^b mod M bằng luỹ thừa nhị phân là?',
      a: ['O(b)', 'O(log b)', 'O(√b)', 'O(b²)'],
      ok: 1,
      why: 'Mỗi vòng lặp dịch phải số mũ b đi 1 bit nên chỉ chạy ⌊log₂ b⌋ + 1 lần.'
    }
  },
  {
    id: 'quay-lui-1',
    type: 'html',
    src: 'minh-hoa/quay-lui.html',
    topic: 'quay-lui',
    title: 'Quay lui: sinh dãy nhị phân',
    cap: 'Bé VOI đi xuống cây lựa chọn, chọn 0 rồi 1 ở mỗi tầng. Tới lá thì in kết quả, rồi quay lui lên thử nhánh khác.',
    dur: 19.6,
    lv: 2,
    quiz: {
      q: 'Cây quay lui sinh mọi dãy nhị phân độ dài n có bao nhiêu lá?',
      a: ['n²', '2ⁿ', 'n!', '2n'],
      ok: 1,
      why: 'Mỗi vị trí có 2 lựa chọn (0 hoặc 1) nên có tổng cộng 2ⁿ dãy.'
    }
  },
  {
    id: 'bitmask-1',
    type: 'html',
    src: 'minh-hoa/bitmask.html',
    topic: 'bitmask',
    title: 'Duyệt tập con bằng bitmask',
    cap: 'Mỗi số mask từ 0 đến 2ⁿ−1 ứng với đúng một tập con: bit thứ i bật nghĩa là chọn phần tử i.',
    dur: 18.8,
    lv: 2,
    quiz: {
      q: 'Biểu thức nào kiểm tra bit thứ i của số nguyên mask có đang bật (bằng 1) không?',
      a: ['(mask >> i) & 1', 'mask | (1 << i)', 'mask ^ (1 << i)', 'mask & ~(1 << i)'],
      ok: 0,
      why: 'Dịch phải mask đi i bit rồi AND với 1 sẽ trả về đúng giá trị bit thứ i.'
    }
  },
  {
    id: 'qhd-1',
    type: 'html',
    src: 'minh-hoa/qhd.html',
    topic: 'qhd',
    title: 'Quy hoạch động: leo cầu thang',
    cap: 'Số cách lên bậc i bằng tổng số cách lên bậc i−1 và i−2. Mỗi bậc chỉ tính đúng một lần nên mất O(n).',
    dur: 20.3,
    lv: 2,
    quiz: {
      q: 'Lợi ích chính của Quy hoạch động so với đệ quy ngây thơ trong bài leo cầu thang là?',
      a: ['Giảm từ O(2ⁿ) xuống O(n)', 'Không cần mảng nhớ', 'Dùng ít biến hơn', 'Cho kết quả khác nhau'],
      ok: 0,
      why: 'Lưu kết quả các bậc đã tính giúp mỗi bài toán con chỉ giải một lần.'
    }
  },
  {
    id: 'do-thi-1',
    type: 'html',
    src: 'minh-hoa/do-thi.html',
    topic: 'do-thi',
    title: 'Loang BFS trên lưới',
    cap: 'BFS đi theo từng lớp khoảng cách bằng hàng đợi. Lần đầu chạm tới ô đích luôn là đường ngắn nhất.',
    dur: 25.9,
    lv: 2,
    quiz: {
      q: 'Vì sao BFS tìm được đường đi ngắn nhất trên đồ thị không trọng số?',
      a: ['Vì BFS duyệt đỉnh theo khoảng cách tăng dần từng lớp', 'Vì BFS dùng ngăn xếp LIFO', 'Vì BFS luôn đi theo cạnh nhỏ nhất', 'Vì BFS duyệt ngẫu nhiên'],
      ok: 0,
      why: 'Hàng đợi FIFO đảm bảo mọi đỉnh cách nguồn d bước được thăm trước đỉnh cách d + 1 bước.'
    }
  },
  {
    id: 'ngan-xep-1',
    type: 'html',
    src: 'minh-hoa/ngan-xep.html',
    topic: 'ngan-xep',
    title: 'Ngăn xếp đơn điệu',
    cap: 'Với mỗi voi, bỏ khỏi ngăn xếp các voi không cao hơn nó; đỉnh còn lại chính là voi cao hơn gần nhất bên trái.',
    dur: 25.8,
    lv: 3,
    quiz: {
      q: 'Vì sao thuật toán ngăn xếp đơn điệu chỉ mất O(n) dù có vòng while bên trong for?',
      a: ['Mỗi phần tử vào và ra ngăn xếp tối đa 1 lần', 'Ngăn xếp chỉ chứa tối đa 2 phần tử', 'Vòng while chạy tối đa log n lần', 'Vòng while luôn kết thúc ngay'],
      ok: 0,
      why: 'Tổng số lần push và pop trên toàn bộ mảng không vượt quá 2n.'
    }
  },
  {
    id: 'dsu-1',
    type: 'html',
    src: 'minh-hoa/dsu.html',
    topic: 'dsu',
    title: 'DSU: các tập rời nhau',
    cap: 'Gộp nhóm nhỏ vào nhóm lớn và nén đường đi khi tìm gốc, nên mỗi thao tác gần như O(1).',
    dur: 21.4,
    lv: 3,
    quiz: {
      q: 'Hai kỹ thuật giúp DSU đạt độ phức tạp gần như O(1) mỗi truy vấn là?',
      a: ['Nén đường đi và gộp theo kích thước/hạng', 'Sắp xếp cạnh và BFS', 'Mảng hiệu và tổng tiền tố', 'Hàng đợi ưu tiên và DFS'],
      ok: 0,
      why: 'Path compression làm phẳng cây tìm gốc, union by size giữ chiều cao cây rất nhỏ.'
    }
  },
  {
    id: 'mst-1',
    type: 'html',
    src: 'minh-hoa/mst.html',
    topic: 'mst',
    title: 'Cây khung nhỏ nhất (Kruskal)',
    cap: 'Xét cạnh theo trọng số tăng dần, chỉ lấy cạnh nối hai nhóm khác nhau (kiểm tra bằng DSU). Dừng khi đủ n−1 cạnh.',
    dur: 20.7,
    lv: 3,
    quiz: {
      q: 'Cây khung của đồ thị liên thông có n đỉnh luôn gồm đúng bao nhiêu cạnh?',
      a: ['n cạnh', 'n - 1 cạnh', 'n + 1 cạnh', '2n cạnh'],
      ok: 1,
      why: 'Một cây có n đỉnh luôn có đúng n - 1 cạnh và không chứa chu trình.'
    }
  },
  {
    id: 'dijkstra-1',
    type: 'html',
    src: 'minh-hoa/dijkstra.html',
    topic: 'dijkstra',
    title: 'Thuật toán Dijkstra',
    cap: 'Luôn lấy đỉnh có khoảng cách nhỏ nhất ra khỏi hàng đợi ưu tiên rồi nới các cạnh đi ra. Độ phức tạp O((n+m) log n).',
    dur: 24.25,
    lv: 3,
    quiz: {
      q: 'Thuật toán Dijkstra chuẩn KHÔNG đảm bảo đúng khi đồ thị có gì?',
      a: ['Cạnh trọng số âm', 'Đồ thị có hướng', 'Đỉnh cô lập', 'Cạnh song song'],
      ok: 0,
      why: 'Trọng số âm có thể làm đỉnh đã chốt vẫn giảm được khoảng cách sau này.'
    }
  },
  {
    id: 'topo-1',
    type: 'html',
    src: 'minh-hoa/topo.html',
    topic: 'topo',
    title: 'Sắp xếp topo (Kahn)',
    cap: 'Đưa các đỉnh không còn cạnh vào (indeg = 0) vào hàng đợi; lấy ra một đỉnh thì giảm indeg các đỉnh kề.',
    dur: 19.3,
    lv: 3,
    quiz: {
      q: 'Nếu kết thúc thuật toán Kahn mà số đỉnh lấy ra nhỏ hơn n thì đồ thị có tính chất gì?',
      a: ['Đồ thị có chu trình có hướng', 'Đồ thị là cây', 'Đồ thị hai phía', 'Đồ thị liên thông mạnh'],
      ok: 0,
      why: 'Các đỉnh thuộc chu trình có hướng luôn có bậc vào ≥ 1 nên không bao giờ vào hàng đợi.'
    }
  },
  {
    id: 'cay-phan-doan-1',
    type: 'html',
    src: 'minh-hoa/cay-phan-doan.html',
    topic: 'cay-phan-doan',
    title: 'Cây phân đoạn',
    cap: 'Mỗi nút giữ tổng một đoạn. Cả hỏi tổng đoạn lẫn sửa một phần tử chỉ đi qua O(log n) nút.',
    dur: 17.3,
    lv: 3,
    quiz: {
      q: 'Kích thước mảng thường cấp phát cho Cây phân đoạn quản lý n phần tử là?',
      a: ['n', '2 * n', '4 * n', 'n * log n'],
      ok: 2,
      why: 'Cây nhị phân có thể lệch ở tầng cuối nên cấp 4 * n phần tử là an toàn tuyệt đối.'
    }
  },
  {
    id: 'sparse-table-1',
    type: 'html',
    src: 'minh-hoa/sparse-table.html',
    topic: 'sparse-table',
    title: 'Sparse Table: truy vấn min đoạn',
    cap: 'Chuẩn bị bảng min cho các đoạn dài 2ᵏ trong O(n log n). Mỗi truy vấn chỉ ghép hai đoạn chồng nhau, O(1).',
    dur: 16.3,
    lv: 4,
    quiz: {
      q: 'Vì sao Sparse Table trả lời được min/max đoạn trong O(1) nhưng không trả lời tổng đoạn trong O(1)?',
      a: ['Min/max có tính luỹ đẳng (chồng nhau không sai)', 'Tổng bị tràn int', 'Tổng không chia hết cho 2', 'Min/max dùng ít bộ nhớ hơn'],
      ok: 0,
      why: 'min(A, A) = A nên hai đoạn 2^k chồng nhau vẫn đúng; còn tổng bị cộng trùng phần giao.'
    }
  },
  {
    id: 'lca-1',
    type: 'html',
    src: 'minh-hoa/lca.html',
    topic: 'lca',
    title: 'Tổ tiên chung gần nhất (Binary Lifting)',
    cap: 'Đưa hai đỉnh về cùng độ sâu rồi cùng nhảy lên theo luỹ thừa của 2. Mỗi truy vấn mất O(log n).',
    dur: 16.4,
    lv: 4,
    quiz: {
      q: 'Trong nâng nhị phân tìm LCA(u, v), vòng lặp nhảy đồng thời từ k = LOG về 0 dùng điều kiện gì?',
      a: ['up[k][u] != up[k][v]', 'up[k][u] == up[k][v]', 'dep[u] > dep[v]', 'k > 0'],
      ok: 0,
      why: 'Chỉ nhảy khi tổ tiên chưa trùng nhau để dừng ở hai nút con sát dưới LCA.'
    }
  },
  // 6 reel mẹo C++ mới
  {
    id: 'meo-long-long',
    type: 'html',
    src: 'minh-hoa/meo-long-long.html',
    topic: 'nhap-mon',
    title: 'Mẹo C++: Tránh tràn số int',
    cap: 'Hai số int nhân nhau dễ vượt 2·10⁹. Luôn viết 1LL * a * b hoặc khai báo long long.',
    dur: 16.0,
    lv: 1,
    quiz: {
      q: 'Cho int a = 100000, b = 100000; biểu thức nào gán đúng 10¹⁰ vào long long s?',
      a: ['long long s = a * b;', 'long long s = 1LL * a * b;', 'long long s = (int)(a * b);', 'long long s = a + b;'],
      ok: 1,
      why: '1LL ép vế trái sang long long trước khi nhân nên phép nhân không bị tràn 32-bit.'
    }
  },
  {
    id: 'meo-endl',
    type: 'html',
    src: 'minh-hoa/meo-endl.html',
    topic: 'nhap-mon-lap-trinh',
    title: "Mẹo C++: Dùng '\\n' thay endl",
    cap: 'endl xả bộ đệm ở mọi lần in khiến code TLE khi in 10⁵ dòng. Hãy thay bằng \'\\n\'.',
    dur: 15.5,
    lv: 1,
    quiz: {
      q: 'Vì sao dùng endl trong vòng lặp 200.000 lần dễ bị TLE?',
      a: ['Vì endl xả bộ đệm mỗi lần gọi', 'Vì endl không xuống dòng', 'Vì endl dùng nhiều RAM', 'Vì endl chỉ hoạt động trên Linux'],
      ok: 0,
      why: 'Flush bộ đệm 200.000 lần làm tăng mạnh số lần gọi hệ thống ghi ra stdout.'
    }
  },
  {
    id: 'meo-sort-cmp',
    type: 'html',
    src: 'minh-hoa/meo-sort-cmp.html',
    topic: 'sap-xep',
    title: 'Mẹo C++: Hàm so sánh cho sort',
    cap: 'Hàm so sánh cho std::sort phải dùng dấu < hoặc > nghiêm ngặt (trả false khi bằng nhau).',
    dur: 16.0,
    lv: 2,
    quiz: {
      q: 'Viết return x.diem >= y.diem; trong comparator của std::sort có thể gây lỗi gì?',
      a: ['Lỗi runtime (RE / crash)', 'Tự động sắp tăng dần', 'Chạy nhanh hơn', 'Lỗi biên dịch'],
      ok: 0,
      why: 'Vi phạm strict weak ordering khi cmp(x, x) trả true làm std::sort truy cập ngoài mảng.'
    }
  },
  {
    id: 'meo-fast-io',
    type: 'html',
    src: 'minh-hoa/meo-fast-io.html',
    topic: 'nhap-mon-lap-trinh',
    title: 'Mẹo C++: Tăng tốc cin / cout',
    cap: 'Thêm ios::sync_with_stdio(false); cin.tie(nullptr); ở đầu main(), và không trộn với scanf/printf.',
    dur: 16.0,
    lv: 1,
    quiz: {
      q: 'Sau khi gọi ios::sync_with_stdio(false);, điều gì KHÔNG được làm?',
      a: ['Trộn cin/cout với scanf/printf', 'Dùng vector', 'In bằng \'\\n\'', 'Dùng string'],
      ok: 0,
      why: 'Hai luồng đệm tách rời nhau nên trộn cin/scanf sẽ làm rối thứ tự đọc ghi.'
    }
  },
  {
    id: 'meo-lower-bound',
    type: 'html',
    src: 'minh-hoa/meo-lower-bound.html',
    topic: 'stl',
    title: 'Mẹo C++: lower_bound trên set',
    cap: 'Trên std::set và std::map, phải gọi s.lower_bound(x) để chạy O(log n) thay vì hàm chung O(n).',
    dur: 16.5,
    lv: 2,
    quiz: {
      q: 'Độ phức tạp của lower_bound(s.begin(), s.end(), x) khi s là std::set có n phần tử là?',
      a: ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'],
      ok: 1,
      why: 'Iterator của set không hỗ trợ nhảy ngẫu nhiên nên hàm chung phải duyệt tuyến tính O(n).'
    }
  },
  {
    id: 'meo-do-phuc-tap',
    type: 'html',
    src: 'minh-hoa/meo-do-phuc-tap.html',
    topic: 'do-phuc-tap',
    title: 'Mẹo C++: Ước lượng 10⁸ phép/giây',
    cap: 'Nhìn giới hạn n trước khi code: n≤20 chọn 2ⁿ, n≤5000 chọn n², n≤2·10⁵ chọn n log n.',
    dur: 15.8,
    lv: 1,
    quiz: {
      q: 'Với giới hạn 1 giây và n = 200.000, độ phức tạp nào sau đây bị TLE?',
      a: ['O(n²)', 'O(n log n)', 'O(n)', 'O(√n)'],
      ok: 0,
      why: 'Với n = 2·10⁵ thì n² = 4·10¹⁰ phép tính, vượt xa ngưỡng ~10⁸ phép/giây.'
    }
  },
  // 1 mục YouTube mẫu (long:true, yt:'' -> trạng thái Sắp có)
  {
    id: 'gioi-thieu-dsa',
    type: 'youtube',
    yt: '',
    topic: 'nhap-mon-lap-trinh',
    title: 'Lộ trình học Thuật toán từ con số 0',
    cap: 'Video bài giảng tổng quan cách học lập trình thi đấu hiệu quả cho học sinh THCS & THPT.',
    dur: 600,
    lv: 1,
    long: true
  }
];
