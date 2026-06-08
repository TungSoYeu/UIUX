import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar as CalendarIcon, CheckCircle2, Play, Trophy, Shield, BookOpen, FileText, ArrowRight, Loader2 } from 'lucide-react';

const MOCK_SPRINTS = [
  {
    id: 's1',
    title: 'Sprint 1: Phân tích & Thiết kế Database',
    duration: 'Tuần 1 (05/06 - 12/06)',
    exp: 300,
    status: 'completed',
    tasks: [
      { id: 't1', title: 'Thu thập yêu cầu hệ thống', done: true },
      { id: 't2', title: 'Vẽ ERD & Class Diagram', done: true },
      { id: 't3', title: 'Viết script tạo tables MySQL', done: true },
    ]
  },
  {
    id: 's2',
    title: 'Sprint 2: Code Backend Logic',
    duration: 'Tuần 2 (13/06 - 20/06)',
    exp: 400,
    status: 'active',
    tasks: [
      { id: 't4', title: 'Setup project Maven & JDBC', done: true },
      { id: 't5', title: 'Code các entities & DAO', done: false },
      { id: 't6', title: 'Unit test cho DAO', done: false },
    ]
  },
  {
    id: 's3',
    title: 'Sprint 3: Xây dựng UI JavaFX',
    duration: 'Tuần 3 (21/06 - 27/06)',
    exp: 400,
    status: 'pending',
    tasks: [
      { id: 't7', title: 'Design file FXML cho Login & Dashboard', done: false },
      { id: 't8', title: 'Code Controller bind data', done: false },
    ]
  },
  {
    id: 's4',
    title: 'Sprint 4: Testing & Viết báo cáo',
    duration: 'Tuần 4 (28/06 - 01/07)',
    exp: 400,
    status: 'pending',
    tasks: [
      { id: 't9', title: 'Tích hợp End-to-End', done: false },
      { id: 't10', title: 'Viết báo cáo Word/Slide', done: false },
    ]
  }
];

export function SprintPlannerPage() {
  const [step, setStep] = useState<'input' | 'analyzing' | 'result'>('input');
  const [formData, setFormData] = useState({
    subject: 'IT3100 - Lập trình Java',
    title: 'Đồ án Quản lý Thư viện',
    dueDate: '2026-07-01',
    description: ''
  });

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('analyzing');
    setTimeout(() => {
      setStep('result');
    }, 3000); // Giả lập AI đang phân tích mất 3s
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 p-4 sm:p-6 lg:p-8 font-['Inter']">
      <AnimatePresence mode="wait">
        
        {/* BƯỚC 1: NHẬP ĐỀ BÀI */}
        {step === 'input' && (
          <motion.div 
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl mx-auto mt-4 sm:mt-10"
          >
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 mb-6 shadow-inner relative group">
                <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-3xl group-hover:opacity-40 transition-opacity"></div>
                <Sparkles className="w-10 h-10 relative z-10" />
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 font-['Outfit'] tracking-tight">Lập Kế Hoạch Sprint Bằng AI</h1>
              <p className="text-slate-500 text-lg max-w-xl mx-auto font-medium">
                Dán đề bài báo cáo, đồ án của bạn vào đây. Hệ thống AI sẽ tự động phân tích và "chặt" thành các chặng nhỏ (sprints) giúp bạn dễ dàng hoàn thành.
              </p>
            </div>

            <form onSubmit={handleAnalyze} className="bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/60 p-6 sm:p-10 shadow-xl shadow-slate-100 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
                    <BookOpen className="w-4 h-4 text-indigo-500" /> Chọn môn học
                  </label>
                  <select 
                    className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700 shadow-sm hover:border-slate-300"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option>IT3100 - Lập trình Java</option>
                    <option>IT4040 - Trí tuệ nhân tạo</option>
                    <option>MI2020 - Xác suất thống kê</option>
                  </select>
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
                    <CalendarIcon className="w-4 h-4 text-indigo-500" /> Hạn nộp cuối
                  </label>
                  <input 
                    type="date"
                    required
                    value={formData.dueDate}
                    onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-700 shadow-sm hover:border-slate-300"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
                  <Sparkles className="w-4 h-4 text-indigo-500" /> Tên Đồ án / Bài tập
                </label>
                <input 
                  type="text"
                  required
                  placeholder="Vd: Đồ án Quản lý Thư viện"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-semibold text-slate-900 shadow-sm hover:border-slate-300 placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
                  <FileText className="w-4 h-4 text-indigo-500" /> Mô tả chi tiết (Dán đề bài vào đây)
                </label>
                <textarea 
                  required
                  placeholder="Yêu cầu: Sinh viên xây dựng hệ thống quản lý thư viện sử dụng JavaFX và MySQL. Hệ thống cần có chức năng mượn/trả sách, thống kê..."
                  className="w-full px-5 py-4 bg-slate-50/50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-700 h-48 resize-none shadow-sm hover:border-slate-300 leading-relaxed"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full flex items-center justify-center gap-3 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl font-bold transition-all shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 group hover:-translate-y-0.5 text-lg"
              >
                <Sparkles className="w-6 h-6 text-white animate-pulse" />
                <span>Phân Tích & Lên Kế Hoạch</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </form>
          </motion.div>
        )}

        {/* BƯỚC 2: LOADING */}
        {step === 'analyzing' && (
          <motion.div 
            key="analyzing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center"
          >
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-30 rounded-full animate-pulse"></div>
              <div className="w-28 h-28 bg-white rounded-3xl border border-slate-100 shadow-2xl flex items-center justify-center relative z-10">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
              </div>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3 font-['Outfit']">AI đang băm nhỏ đồ án...</h2>
            <p className="text-slate-500 text-lg font-medium">Đang đọc yêu cầu và chia thành các chặng (sprints)...</p>
            
            <div className="mt-8 flex gap-3">
               <div className="w-3 h-3 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '0ms' }}></div>
               <div className="w-3 h-3 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
               <div className="w-3 h-3 rounded-full bg-fuchsia-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </motion.div>
        )}

        {/* BƯỚC 3: KẾT QUẢ KẾ HOẠCH */}
        {step === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header Result */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-3xl p-8 sm:p-10 shadow-xl shadow-slate-100 relative overflow-hidden">
              <div className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-500/10 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-500/10 blur-3xl rounded-full"></div>
              
              <div className="relative z-10 space-y-4 max-w-2xl">
                <button onClick={() => setStep('input')} className="text-sm font-bold text-slate-500 hover:text-indigo-600 flex items-center gap-1.5 mb-4 transition-colors">
                  ← Tạo kế hoạch khác
                </button>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 text-indigo-700 rounded-full text-[11px] font-black tracking-widest uppercase shadow-sm">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  Tự Động Phân Chia Bằng AI
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-['Outfit']">
                  {formData.title}
                </h1>
                <p className="text-slate-500 text-lg font-medium leading-relaxed">
                  Hệ thống AI đã phân tích và tự động chia đồ án của bạn thành 4 chặng (sprints) nhỏ hợp lý để tối ưu hiệu suất.
                </p>
              </div>

              <div className="relative z-10 flex flex-col items-end gap-4 shrink-0">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-500 mb-1 uppercase tracking-wider">Tổng điểm thưởng</p>
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 flex items-center gap-2 drop-shadow-sm">
                    <Trophy className="w-8 h-8 text-amber-500" />
                    1500 EXP
                  </p>
                </div>
                <button className="px-8 py-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl font-bold shadow-xl shadow-slate-900/20 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                  Bắt đầu Sprint 1 Ngay
                </button>
              </div>
            </div>

            {/* Sprints Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
              {MOCK_SPRINTS.map((sprint, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  key={sprint.id} 
                  className="relative group"
                >
                  <div className={`hidden lg:block absolute top-8 -right-3 w-6 h-[3px] z-0 transition-colors
                    ${index === MOCK_SPRINTS.length - 1 ? 'hidden' : ''}
                    ${sprint.status === 'completed' ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-slate-200'}`}
                  ></div>

                  <div className={`
                    relative z-10 h-full flex flex-col bg-white/90 backdrop-blur-md border-[2px] rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5
                    ${sprint.status === 'completed' ? 'border-emerald-500/40 shadow-xl shadow-emerald-500/10' : 
                      sprint.status === 'active' ? 'border-indigo-500 shadow-2xl shadow-indigo-500/20' : 
                      'border-slate-200 shadow-lg shadow-slate-200/50 hover:border-slate-300 hover:shadow-xl'}
                  `}>
                    <div className="flex items-start justify-between mb-5">
                      <div className={`
                        w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shadow-sm
                        ${sprint.status === 'completed' ? 'bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-700' : 
                          sprint.status === 'active' ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-inner' : 
                          'bg-slate-100 text-slate-400'}
                      `}>
                        {index + 1}
                      </div>
                      <div className="flex items-center gap-1.5 text-amber-600 font-bold bg-amber-50 border border-amber-100 px-2.5 py-1.5 rounded-xl text-sm shadow-sm">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        +{sprint.exp}
                      </div>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-xl leading-tight mb-3 font-['Outfit']">
                      {sprint.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                      <CalendarIcon className="w-4 h-4 text-slate-400" />
                      {sprint.duration}
                    </div>

                    <div className="space-y-3.5 mt-auto">
                      {sprint.tasks.map(task => (
                        <div key={task.id} className="flex items-start gap-3">
                          {task.done ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-slate-300 shrink-0 mt-0.5"></div>
                          )}
                          <span className={`text-sm ${task.done ? 'text-slate-400 line-through' : 'text-slate-700 font-semibold'} leading-tight`}>
                            {task.title}
                          </span>
                        </div>
                      ))}
                    </div>

                    {sprint.status === 'active' && (
                      <button className="w-full mt-8 py-3.5 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 text-indigo-700 font-bold rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all duration-300 flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md active:scale-95">
                        <Play className="w-4 h-4 fill-current" />
                        Tiếp tục làm
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Gamification Promo */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-12 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600 rounded-3xl p-1 relative overflow-hidden shadow-2xl shadow-emerald-200"
            >
              <div className="bg-slate-900 rounded-[22px] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/20 blur-3xl rounded-full"></div>
                
                <div className="flex items-center gap-6 relative z-10">
                  <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 shrink-0 shadow-inner shadow-slate-900">
                    <Shield className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-extrabold text-white mb-2 font-['Outfit']">Mở khóa huy hiệu "Kỷ luật thép"</h4>
                    <p className="text-slate-400 text-base font-medium max-w-lg">Hoàn thành Sprint 2 đúng hạn để nhận thêm <span className="text-emerald-400 font-bold">200 EXP</span> và một huy hiệu giới hạn.</p>
                  </div>
                </div>
                <div className="w-full md:w-72 relative z-10 bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                  <div className="flex justify-between text-sm font-bold text-slate-400 mb-3">
                    <span>Tiến độ</span>
                    <span className="text-emerald-400 font-black">1/3 Tasks</span>
                  </div>
                  <div className="h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-700 shadow-inner">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-1/3 rounded-full relative">
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
