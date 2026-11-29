/* Độ khó (st: 1–4 sao) và gợi ý thuật toán cho từng bài, theo mã bài trên máy chấm.
   Bài chuyên đề Wiki chưa có ở đây thì lấy số sao từ PROBS và gợi ý là tên chuyên đề.
   Nhóm ag bổ sung qua T-017 (work/T-017/pmeta-*.json), claude gộp vào file này. */
window.PMETA = {
 "test-co-ban-a": {"st": 1, "tags": ["Rẽ nhánh", "long long"], "hint": "Tách số kWh thành 3 bậc giá rồi cộng tiền từng bậc. Chú ý k tới 10⁹ nên tiền vượt quá int."},
 "test-co-ban-b": {"st": 1, "tags": ["Mảng", "Tránh số thực"], "hint": "Không cần tính trung bình ra số thực: so sánh a[i] × n với tổng."},
 "test-co-ban-c": {"st": 2, "tags": ["Xâu", "Duyệt một lượt O(n)"], "hint": "Duyệt xâu một lần, đếm độ dài đoạn hiện tại, cập nhật độ dài lớn nhất và số đoạn đạt độ dài đó."},
 "test-thi-dau-a": {"st": 2, "tags": ["Tổng tiền tố"], "hint": "Chuẩn bị mảng cộng dồn S, mỗi truy vấn là S[r] − S[l−1]."},
 "test-thi-dau-b": {"st": 2, "tags": ["Đếm bằng map", "Sắp xếp + hai con trỏ"], "hint": "Với mỗi a[j], số cặp cần là số lượng giá trị k − a[j] đã gặp trước đó."},
 "test-thi-dau-c": {"st": 3, "tags": ["Chặt nhị phân đáp án", "long long"], "hint": "Độ dài L càng lớn thì càng ít đoạn: tìm L lớn nhất mà tổng a[i] / L vẫn ≥ m."},
 "test-nang-cao-a": {"st": 3, "tags": ["BFS 0-1", "deque"], "hint": "Cạnh trọng số 0 đẩy vào đầu deque, cạnh trọng số 1 đẩy vào cuối."},
 "test-nang-cao-b": {"st": 3, "tags": ["Cây phân đoạn", "Min đoạn có cập nhật"], "hint": "Mỗi nút lưu min một đoạn; sửa một điểm và hỏi một đoạn đều O(log n)."},
 "test-nang-cao-c": {"st": 3, "tags": ["Quy hoạch động", "LIS O(n log n)", "lower_bound"], "hint": "Giữ mảng d[k] = phần tử cuối nhỏ nhất của dãy tăng dài k, cập nhật bằng tìm kiếm nhị phân."}
};
