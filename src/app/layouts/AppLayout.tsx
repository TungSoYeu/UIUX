import { useState } from "react";
import { Outlet, NavLink, useLocation, Link } from "react-router";
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  PlusCircle, 
  UploadCloud, 
  Bell, 
  BarChart3, 
  Grid, 
  Focus, 
  Settings,
  BookOpen,
  Menu,
  X,
  Search,
  Inbox,
  Target
} from "lucide-react";
import { currentUser, notifications } from "../data/mockData";

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Tổng quan", href: "/app", icon: LayoutDashboard },
    { name: "Hộp thư nháp", href: "/app/deadlines/drafts", icon: Inbox, badge: 3 },
    { name: "Lập kế hoạch Sprint", href: "/app/planner", icon: Target },
    { name: "Lịch", href: "/app/calendar", icon: CalendarIcon },
    { name: "Thêm Deadline", href: "/app/deadlines/add", icon: PlusCircle },
    { name: "Nhập AI", href: "/app/import", icon: UploadCloud },
    { name: "Tập trung", href: "/app/focus", icon: Focus },
    { name: "Thông báo", href: "/app/notifications", icon: Bell, badge: notifications.filter(n => !n.read).length },
    { name: "Thống kê", href: "/app/analytics", icon: BarChart3 },
    { name: "Bản đồ nhiệt", href: "/app/heatmap", icon: Grid },
    { name: "Cài đặt", href: "/app/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 flex font-['Inter']">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200/60 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:flex lg:flex-col shadow-2xl lg:shadow-none
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100/50 bg-white/50">
          <Link to="/app" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 tracking-tight font-['Outfit']">EduTrack</span>
          </Link>
          <button className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto hide-scrollbar">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== "/app" && location.pathname.startsWith(item.href));
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                  ${isActive 
                    ? "bg-indigo-50/80 text-indigo-700 shadow-sm shadow-indigo-100/50" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }
                `}
              >
                <item.icon className={`w-5 h-5 transition-colors ${isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-indigo-500"}`} />
                {item.name}
                {item.badge ? (
                  <span className="ml-auto bg-gradient-to-r from-red-500 to-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    {item.badge}
                  </span>
                ) : null}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100/50 bg-white/30 backdrop-blur-sm">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100">
            <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover shadow-sm ring-2 ring-white" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{currentUser.name}</p>
              <p className="text-xs text-slate-500 font-medium truncate">{currentUser.major}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30 sticky top-0 shadow-sm shadow-slate-200/20">
          <div className="flex items-center gap-4 lg:hidden">
            <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex-1 flex items-center justify-end gap-4 sm:gap-6">
            <div className="relative hidden sm:block max-w-md w-full group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Tìm kiếm môn học, deadline..." 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100/80 border-transparent rounded-full text-sm font-medium focus:bg-white focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100 transition-all outline-none placeholder:text-slate-400 shadow-inner"
              />
            </div>
            
            <Link to="/app/notifications" className="relative p-2 text-slate-500 hover:text-slate-700 bg-slate-100/50 hover:bg-slate-100 rounded-full transition-all hover:scale-105 active:scale-95">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
