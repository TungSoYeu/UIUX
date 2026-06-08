import { useState } from "react";
import { Bell, Check, Trash2, Clock, AlertCircle, Sparkles } from "lucide-react";
import { notifications as initialNotifications } from "../../data/mockData";

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "alert": return <AlertCircle className="w-5 h-5 text-rose-600" />;
      case "success": return <Sparkles className="w-5 h-5 text-emerald-600" />;
      case "info": return <Bell className="w-5 h-5 text-indigo-600" />;
      default: return <Bell className="w-5 h-5 text-slate-600" />;
    }
  };

  const getBg = (type: string) => {
    switch (type) {
      case "alert": return "bg-rose-50 border-rose-100 shadow-rose-100";
      case "success": return "bg-emerald-50 border-emerald-100 shadow-emerald-100";
      case "info": return "bg-indigo-50 border-indigo-100 shadow-indigo-100";
      default: return "bg-slate-50 border-slate-100 shadow-slate-100";
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto font-['Inter'] pb-24">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10 bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Bell className="w-3.5 h-3.5" />
            Tin mới
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight flex items-center gap-3">
            Thông báo
          </h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Cập nhật lịch trình học tập của bạn.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={markAllRead}
            className="flex-1 sm:flex-none px-5 py-3 bg-white border border-slate-200 text-slate-700 rounded-2xl text-sm font-bold shadow-sm hover:bg-slate-50 hover:shadow-md transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 group"
          >
            <Check className="w-4 h-4 group-hover:scale-125 transition-transform text-indigo-500" /> Đánh dấu đã đọc
          </button>
          <button 
            onClick={clearAll}
            className="flex-1 sm:flex-none px-5 py-3 bg-white border border-slate-200 text-rose-600 rounded-2xl text-sm font-bold shadow-sm hover:bg-rose-50 hover:border-rose-200 hover:shadow-md transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 group"
          >
            <Trash2 className="w-4 h-4 group-hover:scale-125 transition-transform" /> Xóa tất cả
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="text-center py-20 bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <Bell className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 font-['Outfit'] mb-2">Bạn đã xem hết!</h3>
            <p className="text-slate-500 text-lg font-medium">Bạn không có thông báo mới nào.</p>
          </div>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className={`p-5 sm:p-6 rounded-3xl border transition-all duration-300 hover:shadow-lg group ${notification.read ? 'bg-white/60 backdrop-blur-sm border-slate-200/60 opacity-80' : 'bg-white border-indigo-200 shadow-md shadow-indigo-100 hover:-translate-y-1'}`}
            >
              <div className="flex gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm ${getBg(notification.type)} group-hover:scale-110 transition-transform duration-300`}>
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1 sm:gap-4">
                    <h4 className={`text-base font-extrabold font-['Outfit'] ${notification.read ? 'text-slate-700' : 'text-slate-900'}`}>
                      {notification.title}
                    </h4>
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 shrink-0 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                      <Clock className="w-3.5 h-3.5" /> {notification.time}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-600 leading-relaxed">{notification.message}</p>
                </div>
                {!notification.read && (
                  <div className="w-3 h-3 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full mt-2 shrink-0 shadow-sm shadow-indigo-200 animate-pulse"></div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
