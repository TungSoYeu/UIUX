export const currentUser = {
  name: "Alex Johnson",
  email: "alex.j@university.edu",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=faces",
  university: "Đại học Quốc gia",
  major: "Khoa học Máy tính"
};

export const subjects = [
  { id: "cs301", name: "Cấu trúc Dữ liệu", code: "CS301", color: "bg-indigo-500", text: "text-indigo-500", bgLight: "bg-indigo-50" },
  { id: "mgt201", name: "Đạo đức Kinh doanh", code: "MGT201", color: "bg-emerald-500", text: "text-emerald-500", bgLight: "bg-emerald-50" },
  { id: "mat202", name: "Đại số Tuyến tính", code: "MAT202", color: "bg-cyan-500", text: "text-cyan-500", bgLight: "bg-cyan-50" },
  { id: "eng101", name: "Văn học Hiện đại", code: "ENG101", color: "bg-amber-500", text: "text-amber-500", bgLight: "bg-amber-50" },
];

export const deadlines = [
  {
    id: "d1",
    title: "Đồ án Giữa kỳ: Triển khai B-Tree",
    subjectId: "cs301",
    dueDate: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Trong 2 ngày
    type: "Bài tập",
    priority: "Cao",
    urgencyScore: 92,
    status: "Đang làm",
    description: "Triển khai cấu trúc B-Tree đầy đủ chức năng bằng C++ bao gồm thêm, xóa, và tìm kiếm."
  },
  {
    id: "d2",
    title: "Bài tập tình huống Chương 4",
    subjectId: "mgt201",
    dueDate: new Date(new Date().getTime() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    type: "Đọc hiểu",
    priority: "Trung bình",
    urgencyScore: 65,
    status: "Chưa bắt đầu",
    description: "Đọc tình huống Enron và viết 2 trang nhận xét về quản trị doanh nghiệp."
  },
  {
    id: "d3",
    title: "Thi Giữa kỳ",
    subjectId: "mat202",
    dueDate: new Date(new Date().getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(), // Ngày mai
    type: "Kiểm tra",
    priority: "Cao",
    urgencyScore: 98,
    status: "Sắp tới",
    description: "Nội dung từ chương 1 đến 5. Mang theo máy tính bỏ túi."
  },
  {
    id: "d4",
    title: "Bản thảo Tiểu luận",
    subjectId: "eng101",
    dueDate: new Date(new Date().getTime() + 8 * 24 * 60 * 60 * 1000).toISOString(),
    type: "Bài tập",
    priority: "Thấp",
    urgencyScore: 30,
    status: "Chưa bắt đầu",
    description: "Bản thảo đầu tiên của bài tiểu luận phân tích văn học hậu hiện đại."
  }
];

export const notifications = [
  { id: "n1", title: "Deadline Gấp", message: "Bài thi giữa kỳ môn Đại số Tuyến tính sẽ diễn ra vào ngày mai!", time: "2 giờ trước", type: "alert", read: false },
  { id: "n2", title: "Nhập AI Thành công", message: "Chúng tôi đã tìm thấy 5 deadline mới từ đề cương bạn tải lên.", time: "5 giờ trước", type: "success", read: false },
  { id: "n3", title: "Tóm tắt Hàng ngày", message: "Bạn có 2 nhiệm vụ cần hoàn thành hôm nay. Cố lên nhé!", time: "1 ngày trước", type: "info", read: true },
];

export const heatmapData = Array.from({ length: 90 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - 45 + i);
  // Khối lượng công việc ngẫu nhiên từ 0 đến 4
  const workload = Math.floor(Math.random() * 5);
  return {
    date: date.toISOString().split('T')[0],
    workload
  };
});

