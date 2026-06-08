import { format, isToday, isTomorrow } from "date-fns";
import { vi } from "date-fns/locale";
import { Clock, CheckCircle2, AlertCircle, BookOpen, ChevronRight, AlertTriangle, Sparkles, Target, Zap, Inbox } from "lucide-react";
import { Link } from "react-router";
import { deadlines, subjects } from "../../data/mockData";


export function DashboardPage() {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Cao": return "text-rose-700 bg-rose-50 border-rose-200 shadow-rose-100";
      case "Trung bình": return "text-amber-700 bg-amber-50 border-amber-200 shadow-amber-100";
      case "Thấp": return "text-emerald-700 bg-emerald-50 border-emerald-200 shadow-emerald-100";
      default: return "text-slate-700 bg-slate-50 border-slate-200 shadow-slate-100";
    }
  };

  const sortedDeadlines = [...deadlines].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  const urgentDeadlines = sortedDeadlines.filter(d => d.priority === "Cao").slice(0, 3);
  const upcomingDeadlines = sortedDeadlines.filter(d => d.priority !== "Cao").slice(0, 4);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-['Inter']">
      {/* Header with Gamification */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 p-8 sm:p-10 rounded-3xl shadow-2xl shadow-indigo-200 text-white relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
           <Sparkles className="w-48 h-48 text-white" />
        </div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3 tracking-tight font-['Outfit']">Chào buổi sáng, Alex!</h1>
          <p className="text-indigo-100 text-lg font-medium">Sẵn sàng chinh phục deadline hôm nay chưa? 🚀</p>
        </div>
        
        <div className="relative z-10 flex items-center gap-4 sm:gap-6 bg-white/10 p-5 rounded-2xl backdrop-blur-md border border-white/20 w-full lg:w-auto shadow-xl">
          <div className="flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1.5">Cấp độ</span>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 flex items-center justify-center text-slate-900 font-black text-3xl border-4 border-white/30 shadow-inner">
              12
            </div>
          </div>
          
          <div className="flex-1 min-w-[140px] sm:min-w-[220px]">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-bold text-white flex items-center gap-1.5">
                Học giả
              </span>
              <span className="text-xs font-bold text-indigo-200">2400 / 3000</span>
            </div>
            <div className="w-full h-3.5 bg-black/20 rounded-full overflow-hidden border border-white/10 shadow-inner">
              <div className="h-full bg-gradient-to-r from-amber-300 via-orange-400 to-emerald-400 rounded-full w-4/5 relative">
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>
            </div>
            <p className="text-[11px] text-indigo-200 mt-2 text-right font-medium">Còn 600 EXP để lên cấp</p>
          </div>
          
          <div className="hidden sm:flex flex-col items-center justify-center pl-6 border-l border-white/20">
            <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest mb-1.5">Chuỗi</span>
            <span className="text-3xl font-black flex items-center gap-1.5 drop-shadow-md">
              <span className="text-orange-400 animate-bounce">🔥</span> 14
            </span>
          </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/60 shadow-lg shadow-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-100 to-rose-100 text-rose-600 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Khẩn cấp hôm nay</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{urgentDeadlines.length}</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/60 shadow-lg shadow-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-100 to-blue-100 text-indigo-600 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Sắp tới trong tuần</p>
            <p className="text-3xl font-black text-slate-900 mt-1">4</p>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/60 shadow-lg shadow-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex items-center gap-5 group">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-600 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Đã hoàn thành (7 ngày)</p>
            <p className="text-3xl font-black text-slate-900 mt-1">12</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Deadlines */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Urgent Section */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2.5 font-['Outfit']">
                <AlertCircle className="w-6 h-6 text-rose-500" />
                Cần chú ý khẩn cấp
              </h2>
            </div>
            <div className="space-y-4">
              {urgentDeadlines.map((deadline) => {
                const subject = subjects.find(s => s.id === deadline.subjectId);
                const dateObj = new Date(deadline.dueDate);
                return (
                  <Link key={deadline.id} to={`/app/deadlines/${deadline.id}`} className="block bg-white/90 backdrop-blur-md border border-slate-200/60 hover:border-indigo-300 hover:shadow-xl shadow-md transition-all duration-300 rounded-2xl p-5 relative overflow-hidden group hover:-translate-y-0.5">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-rose-400 to-rose-600"></div>
                    <div className="flex justify-between items-start gap-4 ml-1">
                      <div>
                        <div className="flex items-center gap-2.5 mb-2.5">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${subject?.bgLight} ${subject?.text}`}>
                            {subject?.code}
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md">
                            {deadline.type}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{deadline.title}</h3>
                        <p className="text-sm text-slate-500 mt-2 flex items-center gap-1.5 font-medium">
                          <Clock className="w-4 h-4 text-rose-500" />
                          {isToday(dateObj) ? "Hôm nay" : isTomorrow(dateObj) ? "Ngày mai" : format(dateObj, "dd MMM, yyyy", { locale: vi })}
                        </p>
                      </div>
                      <div className={`px-4 py-3 rounded-xl border flex flex-col items-center justify-center min-w-[85px] shadow-sm ${getPriorityColor(deadline.priority)}`}>
                        <span className="text-sm font-black leading-none uppercase tracking-wide">{deadline.priority}</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest mt-1.5 opacity-70">Ưu tiên</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Upcoming Section */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-extrabold text-slate-900 font-['Outfit']">Sắp tới</h2>
              <Link to="/app/calendar" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">
                Xem tất cả <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/60 overflow-hidden shadow-lg shadow-slate-100">
              <ul className="divide-y divide-slate-100/80">
                {upcomingDeadlines.map((deadline) => {
                  const subject = subjects.find(s => s.id === deadline.subjectId);
                  return (
                    <li key={deadline.id}>
                      <Link to={`/app/deadlines/${deadline.id}`} className="flex items-center gap-5 p-5 hover:bg-slate-50/80 transition-colors group">
                        <div className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center bg-slate-50 border border-slate-200/60 shrink-0 group-hover:border-indigo-200 group-hover:bg-indigo-50/50 transition-colors shadow-sm">
                          <span className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1 group-hover:text-indigo-400">Thg {format(new Date(deadline.dueDate), "MM")}</span>
                          <span className="text-xl font-black text-slate-700 leading-none group-hover:text-indigo-600">{format(new Date(deadline.dueDate), "d")}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-lg font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">{deadline.title}</h4>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className={`w-2.5 h-2.5 rounded-full ${subject?.color} shadow-sm`}></span>
                            <span className="text-sm font-medium text-slate-500">{subject?.name}</span>
                          </div>
                        </div>
                        <div className="hidden sm:flex flex-col items-end w-28">
                          <span className={`text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-lg border shadow-sm ${getPriorityColor(deadline.priority)}`}>
                            {deadline.priority}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>

        {/* Right Column: Subject Progress */}
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-extrabold text-slate-900 mb-5 font-['Outfit']">Tiến độ Môn học</h2>
            <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/60 p-6 shadow-lg shadow-slate-100 space-y-7">
              {subjects.map((subject, idx) => {
                const progress = [75, 40, 90, 20][idx]; // Mock progress
                return (
                  <div key={subject.id} className="group">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${subject.bgLight} ${subject.text} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-slate-900 text-sm tracking-wide">{subject.code}</span>
                      </div>
                      <span className="text-sm font-black text-slate-700">{progress}%</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full rounded-full ${subject.color} relative overflow-hidden transition-all duration-1000 ease-out`}
                        style={{ width: `${progress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Quick Actions */}
          <section>
             <h2 className="text-xl font-extrabold text-slate-900 mb-5 font-['Outfit']">Tính năng & Hành động</h2>
             <div className="grid grid-cols-2 gap-4">
               <Link to="/app/deadlines/drafts" className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-3xl hover:shadow-xl hover:shadow-emerald-100 transition-all duration-300 border border-emerald-100 group relative hover:-translate-y-1">
                 <div className="absolute -top-2 -right-2 bg-gradient-to-r from-rose-500 to-red-500 text-white text-xs font-black px-3 py-1 rounded-full animate-bounce shadow-md">3 Mới</div>
                 <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 group-hover:scale-110 transition-transform duration-300 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-emerald-200">
                   <Inbox className="w-7 h-7 text-white" />
                 </div>
                 <span className="text-sm font-extrabold text-emerald-950 text-center leading-tight">Hộp thư nháp</span>
                 <span className="text-[10px] font-semibold text-emerald-600/80 mt-1.5 uppercase tracking-wider">Email đã phân tích</span>
               </Link>
               
               <Link to="/app/planner" className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50/50 rounded-3xl hover:shadow-xl hover:shadow-indigo-100 transition-all duration-300 border border-indigo-100 group hover:-translate-y-1">
                 <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 group-hover:scale-110 transition-transform duration-300 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
                   <Target className="w-7 h-7 text-white" />
                 </div>
                 <span className="text-sm font-extrabold text-indigo-950 text-center leading-tight">Lập kế hoạch Sprint</span>
                 <span className="text-[10px] font-semibold text-indigo-600/80 mt-1.5 uppercase tracking-wider">Tự động chia nhỏ</span>
               </Link>
               
               <Link to="/app/deadlines/add" className="flex flex-col items-center justify-center py-5 bg-white/80 backdrop-blur-md rounded-2xl hover:bg-slate-50 transition-colors border border-slate-200/60 shadow-sm hover:shadow-md group">
                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2 group-hover:bg-slate-200 transition-colors">
                    <Zap className="w-5 h-5 text-slate-600" />
                 </div>
                 <span className="text-xs font-bold text-slate-700">Nhập thủ công</span>
               </Link>
               
               <Link to="/app/import" className="flex flex-col items-center justify-center py-5 bg-white/80 backdrop-blur-md rounded-2xl hover:bg-slate-50 transition-colors border border-slate-200/60 shadow-sm hover:shadow-md group">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2 group-hover:bg-slate-200 transition-colors">
                    <Clock className="w-5 h-5 text-slate-600" />
                 </div>
                 <span className="text-xs font-bold text-slate-700">Nhập hình ảnh</span>
               </Link>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}

