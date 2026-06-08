import { useNavigate } from "react-router";
import { ArrowLeft, Calendar as CalendarIcon, Clock, Folder, AlertCircle, Type, AlignLeft, Sparkles } from "lucide-react";
import { subjects } from "../../data/mockData";

export function AddDeadlinePage() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/app");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto pb-24 font-['Inter']">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Quay lại
      </button>

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight">Thêm Công Việc Mới</h1>
        <p className="text-slate-500 mt-2 font-medium text-lg">Tạo deadline mới và thêm vào môn học của bạn để quản lý dễ dàng hơn.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Khối 1: Thông tin cơ bản */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 p-6 sm:p-10 space-y-8 transition-all hover:shadow-2xl hover:border-slate-300">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100/80 pb-5 mb-5 flex items-center gap-3 font-['Outfit']">
            <div className="p-2 bg-indigo-50 rounded-xl">
              <Type className="w-5 h-5 text-indigo-500" />
            </div>
            Thông tin Cơ bản
          </h2>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">Tên công việc</label>
            <input 
              type="text" 
              required 
              className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 font-semibold shadow-sm placeholder:text-slate-400"
              placeholder="Vd: Thiết kế Database Schema"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2 uppercase tracking-wide">
                <Folder className="w-4 h-4 text-indigo-500" /> Môn học
              </label>
              <select defaultValue="" className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 appearance-none font-semibold shadow-sm">
                <option value="" disabled>Chọn môn học</option>
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2 uppercase tracking-wide">
                <AlertCircle className="w-4 h-4 text-indigo-500" /> Loại công việc
              </label>
              <select className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 appearance-none font-semibold shadow-sm">
                <option value="development">Phát triển phần mềm</option>
                <option value="design">Thiết kế</option>
                <option value="research">Nghiên cứu</option>
                <option value="writing">Viết báo cáo / Tiểu luận</option>
                <option value="exam">Ôn thi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Khối 2: Lịch trình & Độ ưu tiên */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 p-6 sm:p-10 space-y-8 transition-all hover:shadow-2xl hover:border-slate-300">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100/80 pb-5 mb-5 flex items-center gap-3 font-['Outfit']">
            <div className="p-2 bg-purple-50 rounded-xl">
              <CalendarIcon className="w-5 h-5 text-purple-500" /> 
            </div>
            Lịch trình & Độ ưu tiên
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2 uppercase tracking-wide">
                  <CalendarIcon className="w-4 h-4 text-purple-500" /> Hạn chót
                </label>
                <input 
                  type="date" 
                  required 
                  className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all text-slate-900 font-semibold shadow-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2 uppercase tracking-wide">
                  <Clock className="w-4 h-4 text-purple-500" /> Thời gian
                </label>
                <input 
                  type="time" 
                  className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all text-slate-900 font-semibold shadow-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">Mức độ ưu tiên</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'thấp', label: 'Thấp', colorClass: 'peer-checked:border-emerald-500 peer-checked:bg-emerald-50 peer-checked:text-emerald-700' },
                  { value: 'trung bình', label: 'Trung bình', colorClass: 'peer-checked:border-amber-500 peer-checked:bg-amber-50 peer-checked:text-amber-700' },
                  { value: 'cao', label: 'Cao', colorClass: 'peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-700' }
                ].map((p) => (
                  <label key={p.value} className="cursor-pointer group">
                    <input type="radio" name="priority" className="peer sr-only" value={p.value} defaultChecked={p.value === 'trung bình'} />
                    <div className={`text-center px-3 py-4 rounded-2xl border-2 border-slate-200 bg-slate-50/50 text-slate-500 font-bold ${p.colorClass} transition-all hover:bg-slate-100 text-sm shadow-sm`}>
                      {p.label}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Khối 3: Ghi chú bổ sung */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 p-6 sm:p-10 space-y-8 transition-all hover:shadow-2xl hover:border-slate-300">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100/80 pb-5 mb-5 flex items-center gap-3 font-['Outfit']">
            <div className="p-2 bg-emerald-50 rounded-xl">
              <AlignLeft className="w-5 h-5 text-emerald-500" />
            </div>
            Ghi chú Bổ sung
          </h2>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide">Mô tả & Ghi chú</label>
            <textarea 
              rows={5}
              className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-slate-900 font-medium resize-none shadow-sm placeholder:text-slate-400 leading-relaxed"
              placeholder="Thêm chi tiết, liên kết tài liệu, hoặc yêu cầu cụ thể vào đây..."
            ></textarea>
          </div>
        </div>

        {/* Khối Nút bấm */}
        <div className="pt-6 flex flex-col-reverse sm:flex-row items-center justify-end gap-4">
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all bg-white border border-slate-200 shadow-sm hover:shadow-md"
          >
            Hủy bỏ
          </button>
          <button 
            type="submit" 
            className="w-full sm:w-auto px-10 py-4 rounded-2xl font-extrabold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all shadow-xl shadow-indigo-200 hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-2 text-lg"
          >
            <Sparkles className="w-5 h-5" />
            Tạo Công Việc
          </button>
        </div>

      </form>
    </div>
  );
}
