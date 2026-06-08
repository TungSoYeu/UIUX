import { currentUser } from "../../data/mockData";
import { Settings, User, Bell, AlertTriangle, Camera } from "lucide-react";

export function SettingsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-8 font-['Inter'] pb-24">
      <div className="bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Settings className="w-3.5 h-3.5" />
            Tùy chỉnh cá nhân
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight flex items-center gap-3">
            Cài đặt
          </h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Quản lý tài khoản và các tùy chọn hệ thống của bạn.</p>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl shadow-slate-100 overflow-hidden">
        {/* Profile Section */}
        <div className="p-6 sm:p-10 border-b border-slate-100">
          <h2 className="text-xl font-extrabold text-slate-900 mb-8 font-['Outfit'] flex items-center gap-2">
            <User className="w-6 h-6 text-indigo-500" /> Thông tin Cá nhân
          </h2>
          <div className="flex flex-col sm:flex-row gap-10 items-start">
            <div className="flex flex-col items-center gap-5">
              <div className="relative group cursor-pointer">
                <img src={currentUser.avatar} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg group-hover:opacity-80 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-white drop-shadow-md" />
                </div>
              </div>
              <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-5 py-2.5 rounded-xl transition-colors shadow-sm">
                Đổi Ảnh Đại diện
              </button>
            </div>
            <div className="flex-1 w-full space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Họ và Tên</label>
                  <input type="text" defaultValue={currentUser.name} className="w-full px-5 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-semibold text-slate-900 shadow-inner" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Địa chỉ Email</label>
                  <input type="email" defaultValue={currentUser.email} className="w-full px-5 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-semibold text-slate-900 shadow-inner" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Trường Đại học</label>
                  <input type="text" defaultValue={currentUser.university} className="w-full px-5 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-semibold text-slate-900 shadow-inner" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Chuyên ngành</label>
                  <input type="text" defaultValue={currentUser.major} className="w-full px-5 py-3.5 bg-slate-50/80 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-semibold text-slate-900 shadow-inner" />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button className="px-8 py-3.5 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-lg hover:bg-indigo-600 transition-colors hover:shadow-xl hover:-translate-y-0.5">
                  Lưu Thay đổi
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Settings */}
        <div className="p-6 sm:p-10 border-b border-slate-100">
          <h2 className="text-xl font-extrabold text-slate-900 mb-8 font-['Outfit'] flex items-center gap-2">
            <Bell className="w-6 h-6 text-amber-500" /> Tùy chọn Thông báo
          </h2>
          <div className="space-y-4">
            {[
              { title: "Tóm tắt Hàng ngày", desc: "Nhận bản tóm tắt các công việc khẩn cấp vào mỗi buổi sáng." },
              { title: "Nhắc nhở Deadline", desc: "Nhận cảnh báo trước 24 giờ và 2 giờ so với deadline." },
              { title: "Thông báo Trích xuất AI", desc: "Nhận thông báo khi AI hoàn tất xử lý đề cương." },
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors gap-4">
                <div>
                  <h4 className="text-base font-extrabold text-slate-900 font-['Outfit']">{item.title}</h4>
                  <p className="text-sm font-medium text-slate-500 mt-1">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-12 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 shadow-inner"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="p-6 sm:p-10 bg-rose-50/50">
          <h2 className="text-xl font-extrabold text-rose-600 mb-3 font-['Outfit'] flex items-center gap-2">
            <AlertTriangle className="w-6 h-6" /> Khu vực Nguy hiểm
          </h2>
          <p className="text-sm font-medium text-rose-600/80 mb-8 max-w-2xl">Sau khi xóa tài khoản, toàn bộ dữ liệu học tập của bạn sẽ bị xóa vĩnh viễn và không thể khôi phục lại được. Vui lòng cân nhắc kỹ.</p>
          <button className="px-8 py-3.5 bg-white border-2 border-rose-200 text-rose-600 rounded-2xl text-sm font-bold shadow-sm hover:bg-rose-600 hover:text-white hover:border-rose-600 transition-all">
            Xóa Tài khoản
          </button>
        </div>
      </div>
    </div>
  );
}
