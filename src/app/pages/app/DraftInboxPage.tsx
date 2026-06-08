import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Mail, AlertTriangle, Clock, Calendar, BookOpen, ChevronRight, MoreHorizontal, Inbox, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

// Mock Data
const MOCK_DRAFTS = [
  {
    id: '1',
    confidence: 95,
    source: {
      from: 'prof.nguyen@hust.edu.vn',
      subject: 'Bài tập lớn môn AI - Hạn nộp 15/06',
      receivedAt: new Date('2026-06-03T10:30:00Z'),
    },
    extracted: {
      courseName: 'Trí tuệ nhân tạo',
      title: 'Bài tập lớn môn AI (Final Project)',
      dueDate: new Date('2026-06-15T23:59:00Z'),
      type: 'Project',
    },
    reasoning: 'Email chứa thông tin rõ ràng về bài tập lớn và hạn nộp.',
  },
  {
    id: '2',
    confidence: 78,
    source: {
      from: 'canvas@instructure.com',
      subject: 'Đã chấm điểm: Tiểu luận Giữa kỳ',
      receivedAt: new Date('2026-06-02T14:20:00Z'),
    },
    extracted: {
      courseName: 'Viết học thuật',
      title: 'Nộp lại Tiểu luận Giữa kỳ',
      dueDate: new Date('2026-06-10T17:00:00Z'),
      type: 'Assignment',
    },
    reasoning: 'Hệ thống tìm thấy ngày nộp lại trong nội dung văn bản.',
  },
  {
    id: '3',
    confidence: 45,
    source: {
      from: 'newsletter@coursera.org',
      subject: 'Cơ hội cuối cùng! Ngày mai hết hạn',
      receivedAt: new Date('2026-06-01T09:00:00Z'),
    },
    extracted: {
      courseName: 'Chưa rõ',
      title: 'Đăng ký Khóa học',
      dueDate: new Date('2026-06-04T00:00:00Z'),
      type: 'Other',
    },
    reasoning: 'Có thể là email marketing mặc dù có chứa từ "hết hạn".',
  }
];

export function DraftInboxPage() {
  const [drafts, setDrafts] = useState(MOCK_DRAFTS);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const handleAction = (id: string, action: 'accept' | 'reject') => {
    setIsProcessing(id);
    setTimeout(() => {
      setDrafts(prev => prev.filter(d => d.id !== id));
      setIsProcessing(null);
    }, 400);
  };

  const handleAcceptAll = () => {
    const highConfidence = drafts.filter(d => d.confidence > 80);
    highConfidence.forEach(d => {
      handleAction(d.id, 'accept');
    });
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-200 shadow-emerald-100';
    if (score >= 70) return 'text-amber-600 bg-amber-50 border-amber-200 shadow-amber-100';
    return 'text-rose-600 bg-rose-50 border-rose-200 shadow-rose-100';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 p-4 sm:p-6 lg:p-8 font-['Inter']">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-gradient-to-r from-indigo-50 to-purple-50/50 p-6 sm:p-10 rounded-3xl border border-indigo-100/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <Inbox className="w-48 h-48 text-indigo-500" />
        </div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/60 border border-white rounded-full text-[11px] font-bold tracking-widest text-indigo-600 uppercase mb-4 shadow-sm backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            AI Trích xuất tự động
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3 font-['Outfit'] mb-2">
            Hộp thư nháp AI
          </h1>
          <p className="text-slate-500 text-lg font-medium max-w-xl">
            Các deadline này được hệ thống AI tự động phát hiện và trích xuất từ email của bạn. Hãy duyệt lại trước khi thêm vào lịch.
          </p>
        </div>
        
        {drafts.some(d => d.confidence > 80) && (
          <button 
            onClick={handleAcceptAll}
            className="relative z-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-emerald-200 hover:shadow-xl hover:-translate-y-0.5 group"
          >
            <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Chấp nhận Độ tin cậy cao
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Drafts List */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {drafts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-24 px-4 text-center bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-3xl shadow-lg shadow-slate-100"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                  <Check className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2 font-['Outfit']">Hộp thư trống!</h3>
                <p className="text-slate-500 text-lg max-w-sm font-medium">
                  Bạn đã xử lý hết tất cả các deadline nháp. Hệ thống đang liên tục theo dõi email mới.
                </p>
              </motion.div>
            ) : (
              drafts.map((draft) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  key={draft.id}
                  className={`bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-3xl overflow-hidden shadow-lg shadow-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group ${isProcessing === draft.id ? 'opacity-50 scale-95 pointer-events-none' : ''}`}
                >
                  <div className="p-6 sm:p-8 relative overflow-hidden">
                    {/* Header: AI Score & Source */}
                    <div className="flex items-start justify-between mb-6 pb-6 border-b border-slate-100/80">
                      <div className="flex items-center gap-4 overflow-hidden">
                        <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-slate-100 transition-colors">
                          <Mail className="w-5 h-5 text-slate-500" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate flex items-center gap-2">
                            Từ: {draft.source.from}
                          </p>
                          <p className="text-xs font-medium text-slate-500 truncate mt-1">
                            CĐ: {draft.source.subject}
                          </p>
                        </div>
                      </div>
                      <div className={`shrink-0 px-3.5 py-1.5 rounded-xl border-2 text-xs font-bold flex items-center gap-1.5 shadow-sm ${getConfidenceColor(draft.confidence)}`}>
                        <Sparkles className="w-4 h-4" />
                        Độ chính xác {draft.confidence}%
                      </div>
                    </div>

                    {/* Extracted Content */}
                    <div className="space-y-5">
                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900 mb-3 font-['Outfit'] group-hover:text-indigo-600 transition-colors">
                          {draft.extracted.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100/50 px-3 py-1.5 rounded-lg text-indigo-700 font-bold shadow-sm">
                            <BookOpen className="w-4 h-4" />
                            {draft.extracted.courseName}
                          </span>
                          <span className="flex items-center gap-1.5 text-rose-600 font-bold bg-rose-50 border border-rose-100 px-3 py-1.5 rounded-lg shadow-sm">
                            <Calendar className="w-4 h-4" />
                            {format(draft.extracted.dueDate, "dd MMM, yyyy 'lúc' HH:mm", { locale: vi })}
                          </span>
                        </div>
                      </div>

                      {/* AI Reasoning */}
                      <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 text-sm text-slate-600 font-medium">
                        <span className="font-bold text-slate-900 mr-2 flex items-center gap-1.5 mb-1">
                          <Sparkles className="w-4 h-4 text-amber-500" />
                          Ghi chú của AI:
                        </span>
                        {draft.reasoning}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex items-center justify-end gap-4 pt-6 border-t border-slate-100/80">
                      <button className="p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                      <div className="flex-1"></div>
                      <button 
                        onClick={() => handleAction(draft.id, 'reject')}
                        className="px-6 py-2.5 text-sm font-bold text-rose-600 bg-white border border-rose-200 hover:bg-rose-50 rounded-xl transition-all flex items-center gap-2 shadow-sm hover:shadow-md"
                      >
                        <X className="w-4 h-4" />
                        Từ chối
                      </button>
                      <button 
                        onClick={() => handleAction(draft.id, 'accept')}
                        className="px-6 py-2.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-lg shadow-slate-900/20 transition-all flex items-center gap-2 hover:-translate-y-0.5"
                      >
                        <Check className="w-4 h-4" />
                        Chấp nhận
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-3xl p-8 shadow-lg shadow-slate-100">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Cách hoạt động
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 text-sm font-bold text-slate-500 shadow-sm">1</div>
                <p className="text-sm font-medium text-slate-600 pt-2 leading-relaxed">Email được chuyển tiếp từ hộp thư trường của bạn.</p>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 text-sm font-bold text-slate-500 shadow-sm">2</div>
                <p className="text-sm font-medium text-slate-600 pt-2 leading-relaxed">Hệ thống AI phân tích và trích xuất thông tin deadline.</p>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 text-sm font-bold text-indigo-600 shadow-sm shadow-indigo-100">3</div>
                <p className="text-sm font-bold text-slate-900 pt-2 leading-relaxed">Bạn duyệt (Chấp nhận) để thêm chính thức vào lịch.</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 rounded-3xl p-8 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
              <Mail className="w-32 h-32" />
            </div>
            <h3 className="text-xl font-extrabold mb-3 relative z-10 font-['Outfit']">Tự động duyệt</h3>
            <p className="text-indigo-50 text-sm font-medium mb-6 relative z-10 leading-relaxed">
              Tự động chấp nhận các email có độ tin cậy do AI đánh giá lớn hơn <span className="font-bold text-amber-300">90%</span>.
            </p>
            <button className="px-5 py-3.5 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/20 rounded-xl text-sm font-bold transition-all w-full relative z-10 hover:-translate-y-0.5 hover:shadow-lg">
              Quản lý Cài đặt Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
