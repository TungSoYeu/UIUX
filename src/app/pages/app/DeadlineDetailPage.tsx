import { useParams, useNavigate, Link } from "react-router";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { ArrowLeft, Clock, Calendar as CalendarIcon, BookOpen, AlertCircle, Edit, Trash2, CheckCircle2, Focus, Paperclip, ChevronRight } from "lucide-react";
import { deadlines, subjects } from "../../data/mockData";

export function DeadlineDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const deadline = deadlines.find(d => d.id === id) || deadlines[0]; // fallback for demo
  const subject = subjects.find(s => s.id === deadline.subjectId);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto font-['Inter'] pb-24">
      <nav className="flex items-center gap-2 text-sm font-medium text-slate-500 mb-6">
        <button 
          onClick={() => navigate(-1)} 
          className="hover:text-indigo-600 transition-colors flex items-center gap-1 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Quay lại
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-slate-400 truncate max-w-[200px] sm:max-w-none">{deadline.title}</span>
      </nav>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
        
        {/* Header */}
        <div className="p-6 sm:p-10 border-b border-slate-100 bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-lg text-xs font-extrabold uppercase tracking-wide shadow-sm ${subject?.bgLight} ${subject?.text.replace('text-', 'text-opacity-90 text-')}`}>
                {subject?.code} - {subject?.name}
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide bg-slate-50 border border-slate-200 text-slate-600 shadow-sm">
                {deadline.type === 'Assignment' ? 'Bài tập' : deadline.type === 'Exam' ? 'Kiểm tra' : deadline.type === 'Project' ? 'Đồ án' : 'Khác'}
              </span>
              <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wide shadow-sm border ${
                deadline.priority === 'High' ? 'bg-rose-50 text-rose-600 border-rose-200' : 
                deadline.priority === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                'bg-emerald-50 text-emerald-600 border-emerald-200'
              }`}>
                {deadline.priority === 'High' ? 'Cao' : deadline.priority === 'Medium' ? 'Trung bình' : 'Thấp'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight leading-tight">{deadline.title}</h1>
          </div>

          <div className="flex gap-3 w-full sm:w-auto shrink-0">
            <button className="flex-1 sm:flex-none p-3 text-slate-400 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 rounded-xl transition-all border border-slate-100 shadow-sm flex items-center justify-center gap-2">
              <Edit className="w-5 h-5" />
            </button>
            <button className="flex-1 sm:flex-none p-3 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 rounded-xl transition-all border border-slate-100 shadow-sm flex items-center justify-center gap-2">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-10 relative z-10 bg-slate-50/30">
          
          <div className="lg:col-span-2 space-y-10">
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-xl font-extrabold text-slate-900 mb-4 font-['Outfit'] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-500" /> Mô tả
              </h2>
              <div className="text-slate-600 leading-relaxed whitespace-pre-line text-lg font-medium">
                {deadline.description}
              </div>
            </section>

            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-xl font-extrabold text-slate-900 mb-4 font-['Outfit'] flex items-center gap-2">
                <Paperclip className="w-5 h-5 text-amber-500" /> Đính kèm & Ghi chú
              </h2>
              <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-2xl p-10 text-center flex flex-col items-center hover:border-indigo-400 hover:bg-indigo-50 transition-all cursor-pointer group">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:bg-indigo-100 transition-colors">
                  <Paperclip className="w-8 h-8 text-indigo-300 group-hover:text-indigo-600 transition-colors" />
                </div>
                <p className="text-base font-bold text-slate-900 mb-1">Kéo thả file vào đây để đính kèm</p>
                <p className="text-sm font-medium text-slate-500 mb-4">hoặc nhấp để chọn từ máy tính</p>
                <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-white border border-slate-200 px-6 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all">Chọn file</button>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-lg shadow-slate-200/50">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                Chi tiết
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                    <CalendarIcon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Hạn chót</p>
                    <p className="text-base font-extrabold text-slate-900">{format(new Date(deadline.dueDate), "EEEE, d MMMM, yyyy", { locale: vi })}</p>
                  </div>
                </div>
                
                <div className="w-full h-px bg-slate-100"></div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Thời gian</p>
                    <p className="text-base font-extrabold text-slate-900">23:59</p>
                  </div>
                </div>
                
                <div className="w-full h-px bg-slate-100"></div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
                    <AlertCircle className="w-5 h-5 text-rose-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Độ Khẩn cấp</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-2xl font-black leading-none font-['Outfit'] ${
                        deadline.urgencyScore >= 80 ? 'text-rose-600' : 'text-emerald-600'
                      }`}>{deadline.urgencyScore}</span>
                      <span className="text-sm font-bold text-slate-400">/ 100</span>
                    </div>
                    {deadline.urgencyScore >= 80 && (
                      <p className="text-xs font-bold text-rose-500 mt-2 bg-rose-50 inline-block px-2 py-0.5 rounded">Rất gấp!</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <Link 
                to="/app/focus"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-extrabold text-white bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <Focus className="w-5 h-5" />
                Bắt đầu Tập trung
              </Link>
              <button 
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-extrabold text-slate-700 bg-white border-2 border-slate-200 hover:bg-slate-50 hover:border-emerald-200 hover:text-emerald-700 transition-all shadow-sm group"
              >
                <CheckCircle2 className="w-6 h-6 text-emerald-500 group-hover:scale-110 transition-transform" />
                Đánh dấu Hoàn thành
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
