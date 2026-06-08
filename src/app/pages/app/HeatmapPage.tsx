import { useState } from "react";
import { format, parseISO, subDays } from "date-fns";
import { vi } from "date-fns/locale";
import { heatmapData } from "../../data/mockData";
import { Flame, Info, TrendingUp, AlertCircle, BarChart3 } from "lucide-react";

export function HeatmapPage() {
  // Sort data to ensure chronological order for the grid
  const sortedData = [...heatmapData].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const getColor = (workload: number) => {
    switch (workload) {
      case 0: return "bg-slate-100 border-slate-200/60";
      case 1: return "bg-emerald-300 border-emerald-400 shadow-sm shadow-emerald-200/50"; // Light workload
      case 2: return "bg-emerald-500 border-emerald-600 shadow-md shadow-emerald-300/50"; // Moderate
      case 3: return "bg-amber-400 border-amber-500 shadow-md shadow-amber-300/50"; // Busy
      case 4: return "bg-rose-500 border-rose-600 shadow-md shadow-rose-300/50"; // Overloaded
      default: return "bg-slate-100 border-slate-200/60";
    }
  };

  const getLabel = (workload: number) => {
    switch (workload) {
      case 0: return "Không có việc";
      case 1: return "Nhẹ nhàng";
      case 2: return "Vừa phải";
      case 3: return "Bận rộn";
      case 4: return "Quá tải";
      default: return "Không có việc";
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto font-['Inter'] pb-24">
      <div className="mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-100 text-amber-600 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm mx-auto sm:mx-0">
          <Flame className="w-3.5 h-3.5" />
          Mức độ Căng thẳng
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight flex items-center justify-center sm:justify-start gap-3">
          Bản Đồ Nhiệt Học Kỳ
        </h1>
        <p className="text-slate-500 mt-3 font-medium text-lg max-w-2xl">
          Trực quan hóa khối lượng công việc và mức độ căng thẳng của bạn trong suốt học kỳ để có kế hoạch nghỉ ngơi hợp lý.
        </p>
      </div>

      <div className="bg-white/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-3xl rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 blur-3xl rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-6">
          <h2 className="text-xl font-extrabold text-slate-900 font-['Outfit'] flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-500" /> Hoạt động Học kỳ hiện tại
          </h2>
          
          <div className="flex items-center gap-4 text-xs font-bold text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100 shadow-sm">
            <span>Ít</span>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4].map(w => (
                <div key={w} className={`w-4 h-4 rounded-md border ${getColor(w)} transition-transform hover:scale-125 cursor-help`} title={getLabel(w)}></div>
              ))}
            </div>
            <span>Nhiều</span>
          </div>
        </div>

        <div className="relative z-10 overflow-x-auto pb-6 custom-scrollbar">
          <div className="inline-grid grid-rows-7 grid-flow-col gap-2 min-w-max p-2">
            {sortedData.map((day, i) => (
              <div 
                key={day.date}
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-md border cursor-pointer transition-all duration-300 hover:scale-150 hover:z-20 relative group ${getColor(day.workload)}`}
              >
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-slate-900/95 backdrop-blur-sm text-white text-xs rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-30 transition-all duration-200 shadow-xl border border-slate-700/50 scale-95 group-hover:scale-100">
                  <div className="font-medium text-slate-300 mb-1">
                    {format(parseISO(day.date), "dd MMMM, yyyy", { locale: vi })}
                  </div>
                  <div className="font-extrabold text-sm flex items-center gap-1.5">
                    {day.workload >= 3 && <Flame className="w-3.5 h-3.5 text-amber-400" />}
                    {getLabel(day.workload)}
                  </div>
                  {/* Tooltip Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-slate-900/95"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-12 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:bg-white hover:shadow-md transition-all">
            <h3 className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-wide flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Tuần bận nhất
            </h3>
            <p className="text-xl font-extrabold text-slate-900 font-['Outfit']">Giữa kỳ (12 - 18 Th10)</p>
          </div>
          <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100/50 hover:bg-amber-50 hover:shadow-md transition-all">
            <h3 className="text-sm font-bold text-amber-600/70 mb-2 uppercase tracking-wide flex items-center gap-2">
              <Info className="w-4 h-4" /> Trung bình
            </h3>
            <p className="text-xl font-extrabold text-amber-600 font-['Outfit']">Vừa phải đến Bận rộn</p>
          </div>
          <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-100/50 hover:bg-rose-50 hover:shadow-md transition-all">
            <h3 className="text-sm font-bold text-rose-600/70 mb-2 uppercase tracking-wide flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Đỉnh điểm sắp tới
            </h3>
            <p className="text-xl font-extrabold text-rose-600 font-['Outfit']">Cuối kỳ (05 - 15 Th12)</p>
          </div>
        </div>

      </div>
    </div>
  );
}
