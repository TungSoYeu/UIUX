import { useState } from "react";
import { useNavigate } from "react-router";
import { format } from "date-fns";
import { CheckCircle2, Sparkles, Trash2, Edit2, Plus, ArrowLeft } from "lucide-react";
import { subjects } from "../../data/mockData";

export function AIReviewPage() {
  const navigate = useNavigate();

  const [extractedDeadlines, setExtractedDeadlines] = useState([
    { id: "e1", title: "Bản thảo Tiểu luận giữa kỳ", subjectCode: "ENG101", date: "2026-06-15", type: "Assignment", confidence: 95 },
    { id: "e2", title: "Đề cương Đồ án nhóm", subjectCode: "MGT201", date: "2026-06-20", type: "Project", confidence: 88 },
    { id: "e3", title: "Thi Cuối kỳ", subjectCode: "ENG101", date: "2026-07-10", type: "Exam", confidence: 99 },
    { id: "e4", title: "Đọc Chương 4-6", subjectCode: "MAT202", date: "2026-06-05", type: "Reading", confidence: 75 },
  ]);

  const handleDelete = (id: string) => {
    setExtractedDeadlines(prev => prev.filter(d => d.id !== id));
  };

  const handleConfirm = () => {
    // In real app, save to database
    navigate("/app");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto font-['Inter'] pb-24">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
        <div>
          <button 
            onClick={() => navigate("/app/import")} 
            className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Quay lại tải lên
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3 font-['Outfit']">
            <Sparkles className="w-8 h-8 text-indigo-500" />
            Xem xét Deadline đã trích xuất
          </h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Chúng tôi tìm thấy {extractedDeadlines.length} công việc. Vui lòng xem xét và điều chỉnh nếu cần.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-6 py-3.5 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold shadow-sm hover:bg-slate-50 hover:shadow-md transition-all">
            Hủy bỏ
          </button>
          <button onClick={handleConfirm} className="flex-1 sm:flex-none px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:from-indigo-700 hover:to-purple-700 hover:-translate-y-0.5 hover:shadow-xl transition-all flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Xác nhận Nhập
          </button>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-100 border border-slate-200/60 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-widest">
                <th className="p-5 font-extrabold">Tên công việc</th>
                <th className="p-5 font-extrabold">Môn học</th>
                <th className="p-5 font-extrabold">Hạn chót</th>
                <th className="p-5 font-extrabold">Loại</th>
                <th className="p-5 font-extrabold">Độ tin cậy AI</th>
                <th className="p-5 font-extrabold text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/80">
              {extractedDeadlines.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5">
                    <input 
                      type="text" 
                      defaultValue={item.title}
                      className="w-full bg-transparent border-b-2 border-transparent hover:border-slate-200 focus:border-indigo-500 p-1 focus:ring-0 text-sm font-bold text-slate-900 transition-colors"
                    />
                  </td>
                  <td className="p-5">
                    <select 
                      defaultValue={item.subjectCode}
                      className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 py-2 px-3 focus:ring-2 focus:ring-indigo-500 cursor-pointer outline-none transition-all"
                    >
                      {subjects.map(s => <option key={s.code} value={s.code}>{s.code}</option>)}
                      <option value="new">+ Thêm mới</option>
                    </select>
                  </td>
                  <td className="p-5">
                    <input 
                      type="date" 
                      defaultValue={item.date}
                      className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl py-2 px-3 focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-slate-700 transition-all outline-none"
                    />
                  </td>
                  <td className="p-5">
                    <select 
                      defaultValue={item.type}
                      className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 py-2 px-3 focus:ring-2 focus:ring-indigo-500 cursor-pointer outline-none transition-all"
                    >
                      <option value="Assignment">Bài tập</option>
                      <option value="Exam">Kiểm tra</option>
                      <option value="Project">Đồ án</option>
                      <option value="Reading">Đọc tài liệu</option>
                    </select>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-3 bg-slate-50/50 p-2 rounded-xl border border-slate-100">
                      <div className="w-20 h-2 bg-slate-200/60 rounded-full overflow-hidden shadow-inner">
                        <div 
                          className={`h-full rounded-full relative overflow-hidden ${item.confidence > 90 ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : item.confidence > 80 ? 'bg-gradient-to-r from-amber-400 to-amber-500' : 'bg-gradient-to-r from-rose-400 to-rose-500'}`}
                          style={{ width: `${item.confidence}%` }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                      <span className="text-xs font-black text-slate-600">{item.confidence}%</span>
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all shadow-sm">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all shadow-sm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-center">
          <button className="flex items-center gap-2 text-sm font-extrabold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-6 py-3 rounded-2xl transition-all shadow-sm">
            <Plus className="w-5 h-5" /> Thêm công việc bị thiếu
          </button>
        </div>
      </div>
    </div>
  );
}
