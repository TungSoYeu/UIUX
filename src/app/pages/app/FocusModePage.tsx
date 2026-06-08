import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, X, CheckCircle2, Flame } from "lucide-react";
import { deadlines } from "../../data/mockData";
import { useNavigate } from "react-router";

export function FocusModePage() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");

  const activeTask = deadlines[0];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (mode === "focus") {
        setMode("break");
        setTimeLeft(5 * 60);
      } else {
        setMode("focus");
        setTimeLeft(25 * 60);
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === "focus" ? 25 * 60 : 5 * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = mode === "focus" 
    ? ((25 * 60 - timeLeft) / (25 * 60)) * 100 
    : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex flex-col items-center justify-center p-4 font-['Inter'] overflow-hidden">
      {/* Background Effects */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-20 pointer-events-none transition-colors duration-1000 ${mode === "focus" ? "bg-indigo-500" : "bg-emerald-500"}`}></div>

      <button 
        onClick={() => navigate(-1)}
        className="absolute top-8 right-8 text-slate-500 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-all p-3 backdrop-blur-md"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="max-w-md w-full text-center relative z-10">
        
        {/* Task Info */}
        <div className="mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-800/80 backdrop-blur-md text-slate-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-slate-700/50 shadow-lg">
            <Flame className="w-3.5 h-3.5 text-amber-500" /> Đang tập trung vào
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight drop-shadow-md">{activeTask.title}</h2>
          <p className="text-slate-400 mt-3 font-medium text-lg">Đã hoàn thành 1/4 phiên</p>
        </div>

        {/* Timer */}
        <div className="relative w-80 h-80 mx-auto mb-16 flex items-center justify-center group">
          <div className={`absolute inset-0 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity ${mode === "focus" ? "bg-indigo-500" : "bg-emerald-500"}`}></div>
          <svg className="absolute inset-0 w-full h-full transform -rotate-90 filter drop-shadow-xl">
            <circle 
              cx="160" cy="160" r="150" 
              fill="none" 
              stroke="#1e293b" 
              strokeWidth="6"
            />
            <circle 
              cx="160" cy="160" r="150" 
              fill="none" 
              stroke={mode === "focus" ? "#6366f1" : "#10b981"} 
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="942.47"
              strokeDashoffset={942.47 - (942.47 * progress) / 100}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <div className="text-center z-10 bg-slate-900/40 backdrop-blur-xl w-64 h-64 rounded-full flex flex-col items-center justify-center border border-white/5 shadow-inner">
            <p className="text-7xl font-black text-white tracking-tighter tabular-nums drop-shadow-lg font-['Outfit']">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </p>
            <p className={`text-sm font-extrabold uppercase tracking-widest mt-3 flex items-center gap-2 ${mode === "focus" ? "text-indigo-400" : "text-emerald-400"}`}>
              {mode === "focus" ? "Phiên Tập trung" : "Nghỉ ngơi Ngắn"}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8 mb-12">
          <button 
            onClick={resetTimer}
            className="w-16 h-16 rounded-2xl bg-slate-800/80 backdrop-blur-md text-slate-400 flex items-center justify-center hover:bg-slate-700 hover:text-white transition-all border border-slate-700/50 shadow-lg hover:shadow-xl hover:-translate-y-1"
            title="Làm mới"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
          
          <button 
            onClick={toggleTimer}
            className={`w-24 h-24 rounded-3xl flex items-center justify-center transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 ${
              isActive ? 'bg-amber-500 hover:bg-amber-400 text-amber-950 shadow-amber-500/20' : 'bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-indigo-500/30'
            }`}
          >
            {isActive ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-1.5" />}
          </button>

          <button 
            onClick={() => {}}
            className="w-16 h-16 rounded-2xl bg-slate-800/80 backdrop-blur-md text-emerald-500 flex items-center justify-center hover:bg-emerald-500/20 transition-all border border-slate-700/50 shadow-lg hover:shadow-xl hover:-translate-y-1"
            title="Đánh dấu Hoàn thành"
          >
            <CheckCircle2 className="w-7 h-7" />
          </button>
        </div>

      </div>
    </div>
  );
}
