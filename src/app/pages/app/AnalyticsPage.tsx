import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";
import { CheckCircle2, TrendingUp, Clock, Target, Sparkles, BarChart3, Activity } from "lucide-react";
import { subjects } from "../../data/mockData";

export function AnalyticsPage() {
  const completionData = [
    { name: "Tuần 1", completed: 5, missed: 0 },
    { name: "Tuần 2", completed: 8, missed: 1 },
    { name: "Tuần 3", completed: 12, missed: 0 },
    { name: "Tuần 4", completed: 9, missed: 2 },
    { name: "Tuần 5", completed: 15, missed: 0 },
  ];

  const focusData = [
    { day: "T2", hours: 2.5 },
    { day: "T3", hours: 3.8 },
    { day: "T4", hours: 1.5 },
    { day: "T5", hours: 4.2 },
    { day: "T6", hours: 2.0 },
    { day: "T7", hours: 5.5 },
    { day: "CN", hours: 4.0 },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 font-['Inter'] pb-24">
      <div className="bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-50 border border-cyan-100 text-cyan-600 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Activity className="w-3.5 h-3.5" />
            Thống kê Hoạt động
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 flex items-center gap-3 font-['Outfit'] tracking-tight">
            <BarChart3 className="w-8 h-8 text-indigo-500" /> Phân Tích Học Tập
          </h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Theo dõi năng suất và mức độ đều đặn trong học tập của bạn.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { title: "Tỷ lệ Hoàn thành", value: "94%", trend: "+2%", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", shadow: "shadow-emerald-200/50" },
          { title: "Nộp đúng hạn", value: "88%", trend: "-1%", icon: Clock, color: "text-indigo-600", bg: "bg-indigo-50", shadow: "shadow-indigo-200/50" },
          { title: "Giờ Tập trung", value: "24.5h", trend: "+5.2h", icon: Target, color: "text-amber-600", bg: "bg-amber-50", shadow: "shadow-amber-200/50" },
          { title: "Điểm Năng suất", value: "85", trend: "+4", icon: TrendingUp, color: "text-cyan-600", bg: "bg-cyan-50", shadow: "shadow-cyan-200/50" },
        ].map((kpi, i) => (
          <div key={i} className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl border border-slate-200/60 shadow-lg hover:-translate-y-1 transition-all group hover:shadow-xl">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-2xl ${kpi.bg} ${kpi.color} flex items-center justify-center shadow-md ${kpi.shadow} group-hover:scale-110 transition-transform`}>
                <kpi.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-black px-2.5 py-1 rounded-lg shadow-sm ${kpi.trend.startsWith('+') ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-white' : 'bg-gradient-to-r from-rose-400 to-rose-500 text-white'}`}>
                {kpi.trend}
              </span>
            </div>
            <h3 className="text-sm font-bold text-slate-500 mb-1 uppercase tracking-wide">{kpi.title}</h3>
            <p className="text-3xl font-extrabold text-slate-900 font-['Outfit']">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1 */}
        <div className="bg-white/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 flex flex-col">
          <h3 className="text-xl font-extrabold text-slate-900 mb-6 font-['Outfit'] flex items-center gap-2">
            Lịch sử Hoàn thành Công việc
          </h3>
          <div className="h-72 flex-1 min-h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={completionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#64748b', fontWeight: 600 }} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', fontWeight: 600 }}
                />
                <Bar dataKey="completed" name="Đã hoàn thành" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={40} />
                <Bar dataKey="missed" name="Bỏ lỡ" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2 */}
        <div className="bg-white/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 flex flex-col">
          <h3 className="text-xl font-extrabold text-slate-900 mb-6 font-['Outfit'] flex items-center gap-2">
            Giờ Tập trung <span className="text-slate-400 font-medium text-lg">(Tuần này)</span>
          </h3>
          <div className="h-72 flex-1 min-h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={focusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 13, fill: '#64748b', fontWeight: 600 }} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="hours" name="Giờ" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Progress by Subject */}
      <div className="bg-white/90 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
        <h3 className="text-xl font-extrabold text-slate-900 mb-8 font-['Outfit'] flex items-center gap-2">
          Tiến độ theo Môn học
        </h3>
        <div className="space-y-6">
          {subjects.map((subject, idx) => {
            const progress = [85, 60, 92, 45][idx] || 50; // Fallback to 50 if more subjects than mock data
            return (
              <div key={subject.id} className="flex items-center gap-4 group">
                <div className="w-24 text-sm font-extrabold text-slate-700 truncate group-hover:text-indigo-600 transition-colors">
                  {subject.code}
                </div>
                <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full rounded-full ${subject.color.replace('bg-', 'bg-gradient-to-r from-').replace('-100', '-400').replace('-800', '-600')} relative`}
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20"></div>
                  </div>
                </div>
                <div className="w-12 text-right text-sm font-black text-slate-900">{progress}%</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
