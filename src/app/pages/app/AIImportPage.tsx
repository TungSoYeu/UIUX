import { useState } from "react";
import { useNavigate } from "react-router";
import { UploadCloud, FileText, Link as LinkIcon, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function AIImportPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"file" | "text">("file");
  const [isScanning, setIsScanning] = useState(false);

  const handleUpload = () => {
    setIsScanning(true);
    // Simulate AI processing time
    setTimeout(() => {
      navigate("/app/import/review");
    }, 2500);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto font-['Inter'] pb-24">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner relative group">
          <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-3xl group-hover:opacity-40 transition-opacity"></div>
          <UploadCloud className="w-10 h-10 text-indigo-600 relative z-10" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-['Outfit'] mb-4 flex items-center justify-center gap-3">
          Nhập Đề Cương Bằng AI
          <Sparkles className="w-8 h-8 text-amber-400" />
        </h1>
        <p className="text-slate-500 mt-2 text-lg font-medium">
          Tải lên đề cương môn học hoặc dán thông báo. AI của chúng tôi sẽ tự động đọc, trích xuất deadline và tạo lịch trình cho bạn.
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-100 border border-slate-200/60 overflow-hidden transition-all hover:shadow-2xl">
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <button 
            className={`flex-1 py-5 text-sm font-bold flex items-center justify-center gap-2 uppercase tracking-wide transition-all ${activeTab === "file" ? "text-indigo-600 border-b-2 border-indigo-600 bg-white" : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"}`}
            onClick={() => setActiveTab("file")}
          >
            <FileText className="w-4 h-4" /> Tải Lên Tài Liệu
          </button>
          <button 
            className={`flex-1 py-5 text-sm font-bold flex items-center justify-center gap-2 uppercase tracking-wide transition-all ${activeTab === "text" ? "text-indigo-600 border-b-2 border-indigo-600 bg-white" : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"}`}
            onClick={() => setActiveTab("text")}
          >
            <LinkIcon className="w-4 h-4" /> Dán Văn Bản
          </button>
        </div>

        <div className="p-6 sm:p-10">
          <AnimatePresence mode="wait">
            {!isScanning ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {activeTab === "file" ? (
                  <div 
                    className="border-2 border-dashed border-indigo-200 bg-indigo-50/30 rounded-3xl p-12 text-center hover:border-indigo-500 hover:bg-indigo-50/80 transition-all cursor-pointer group"
                    onClick={handleUpload}
                  >
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-indigo-600 transition-colors duration-300">
                      <FileText className="w-10 h-10 text-indigo-300 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 mb-2 font-['Outfit']">Nhấp để tải lên hoặc kéo thả vào đây</h3>
                    <p className="text-slate-500 mb-8 font-medium">Hỗ trợ PDF, DOCX, PNG, hoặc JPG (Tối đa 10MB)</p>
                    <button className="px-8 py-3.5 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 shadow-sm group-hover:border-indigo-200 group-hover:shadow-md transition-all">
                      Chọn File
                    </button>
                  </div>
                ) : (
                  <div>
                    <textarea 
                      rows={8}
                      className="w-full p-6 bg-slate-50/80 border border-slate-200 rounded-3xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 font-medium resize-none mb-6 shadow-inner"
                      placeholder="Dán thông báo từ Zalo, Messenger, Canvas, hoặc email vào đây..."
                    ></textarea>
                    <div className="flex justify-end">
                      <button 
                        onClick={handleUpload}
                        className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-extrabold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2 hover:-translate-y-0.5"
                      >
                        <Sparkles className="w-5 h-5" />
                        Trích Xuất Deadline
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-20 flex flex-col items-center justify-center"
              >
                <div className="relative w-32 h-32 mb-10">
                  <div className="absolute inset-0 border-[6px] border-indigo-50 rounded-full"></div>
                  <motion.div 
                    className="absolute inset-0 border-[6px] border-indigo-500 rounded-full border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  ></motion.div>
                  <div className="absolute inset-0 flex items-center justify-center text-indigo-600 bg-white m-3 rounded-full shadow-inner">
                    <Sparkles className="w-10 h-10 animate-pulse text-indigo-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3 font-['Outfit']">Đang phân tích tài liệu...</h3>
                <p className="text-slate-500 max-w-md text-center font-medium text-lg">AI đang đọc đề cương của bạn và trích xuất các ngày quan trọng, bài tập, và lịch thi.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
