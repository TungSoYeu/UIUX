import { useState } from "react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, endOfWeek } from "date-fns";
import { vi } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Sparkles } from "lucide-react";
import { deadlines, subjects } from "../../data/mockData";
import { Link } from "react-router";

export function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Start on Monday for VN
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const getDeadlinesForDay = (day: Date) => {
    return deadlines.filter(d => isSameDay(new Date(d.dueDate), day));
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto h-full flex flex-col font-['Inter'] pb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Lịch Trình Cá Nhân
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 flex items-center gap-3 font-['Outfit'] tracking-tight">
            <CalendarIcon className="w-8 h-8 text-indigo-500" /> Lịch Học Tập
          </h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Quản lý và theo dõi các deadline sắp tới của bạn.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center bg-slate-50/80 rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-1">
            <button onClick={prevMonth} className="p-2.5 rounded-xl hover:bg-white text-slate-600 transition-all hover:shadow-sm">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="px-4 py-2 font-extrabold text-slate-900 min-w-[160px] text-center capitalize font-['Outfit'] text-lg">
              {format(currentDate, "MMMM yyyy", { locale: vi })}
            </div>
            <button onClick={nextMonth} className="p-2.5 rounded-xl hover:bg-white text-slate-600 transition-all hover:shadow-sm">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <Link to="/app/deadlines/add" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white p-3 sm:px-6 sm:py-3.5 rounded-2xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-xl group">
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            <span className="hidden sm:inline">Thêm Deadline</span>
          </Link>
        </div>
      </div>

      <div className="flex-1 bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-3xl shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col min-h-[600px] transition-all">
        {/* Days of week header */}
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(day => (
            <div key={day} className="py-4 text-center text-sm font-extrabold text-slate-500 uppercase tracking-widest border-r last:border-r-0 border-slate-100">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 grid grid-cols-7 grid-rows-5 lg:grid-rows-6">
          {days.map((day, idx) => {
            const dayDeadlines = getDeadlinesForDay(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, new Date());

            return (
              <div 
                key={day.toISOString()} 
                className={`
                  min-h-[120px] p-3 border-r border-b border-slate-100 last:border-r-0 relative group transition-colors hover:bg-slate-50/50
                  ${!isCurrentMonth ? "bg-slate-50/30 text-slate-400" : "bg-white"}
                `}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`
                    w-8 h-8 flex items-center justify-center rounded-xl text-sm font-extrabold transition-all
                    ${isToday ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-200" : isCurrentMonth ? "text-slate-700 group-hover:bg-slate-100" : "text-slate-400"}
                  `}>
                    {format(day, "d")}
                  </span>
                  
                  {dayDeadlines.length > 0 && (
                    <span className="w-2 h-2 rounded-full bg-rose-500 mt-2 mr-1 shadow-sm shadow-rose-200"></span>
                  )}
                </div>
                
                <div className="space-y-1.5 mt-2 overflow-y-auto max-h-[90px] no-scrollbar pr-1">
                  {dayDeadlines.map(deadline => {
                    const subject = subjects.find(s => s.id === deadline.subjectId);
                    return (
                      <Link 
                        key={deadline.id}
                        to={`/app/deadlines/${deadline.id}`}
                        className={`block text-xs font-semibold px-2.5 py-1.5 rounded-lg truncate border shadow-sm transition-all hover:-translate-y-px hover:shadow-md
                          ${subject?.bgLight} ${subject?.text} border-transparent hover:border-current`}
                      >
                        {deadline.title}
                      </Link>
                    )
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
