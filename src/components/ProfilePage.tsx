import React, { useState } from 'react';

interface Props {
  onNavigate: (page: string) => void;
  onShowToast: (msg: string) => void;
}

export default function ProfilePage({ onNavigate, onShowToast }: Props) {
  const [showSettings, setShowSettings] = useState(false);

  // 選單項目設定
  const menuItems = [
    {
      icon: '📅',
      label: '我的行事曆',
      page: 'all-events',
      color: 'bg-blue-50',
    },
    { icon: '📜', label: '歷史紀錄', page: 'history', color: 'bg-orange-50' },
    { icon: '👥', label: '好友名單', page: 'friends', color: 'bg-purple-50' },
    {
      icon: '🔔',
      label: '通知中心',
      page: 'notifications',
      color: 'bg-yellow-50',
    },
  ];

  const handleCopyId = () => {
    onShowToast('ID 已複製到剪貼簿');
  };

  // 模擬登出功能
  const handleLogout = () => {
    onShowToast('已安全登出');
  };

  if (showSettings) {
    return <SettingsView onBack={() => setShowSettings(false)} />;
  }

  return (
    <div className="h-full bg-white relative flex flex-col">
      {/* 頂部 Header */}
      <div className="p-6 flex justify-between items-center bg-white sticky top-0 z-10">
        <h1 className="text-2xl font-black text-gray-800">我的檔案</h1>
        <button
          onClick={() => setShowSettings(true)}
          className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          ⚙️
        </button>
      </div>

      <div className="px-6 pb-20 overflow-y-auto flex-1">
        {/* 1. 個人資訊區 (含 ID) */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-3xl border-4 border-white shadow-lg relative">
            😎
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Jason Chen</h2>
            {/* ID 顯示與複製 */}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-gray-500 text-sm bg-gray-100 px-2 py-0.5 rounded">
                ID: meet_9527
              </span>
              <button
                className="text-xs text-blue-500 font-bold hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                onClick={handleCopyId}
              >
                複製
              </button>
            </div>
          </div>
        </div>

        {/* 2. 雷包指數區塊 */}
        <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-100 rounded-2xl p-6 mb-8 relative overflow-hidden shadow-sm">
          <div className="absolute -right-4 -top-4 text-9xl text-red-500 opacity-5 rotate-12">
            😈
          </div>
          <h3 className="text-red-800 font-bold flex items-center gap-2 relative z-10">
            ⚠️ 你的雷包指數
          </h3>
          <div className="flex items-baseline gap-2 mt-2 relative z-10">
            <span className="text-5xl font-black text-red-600">1</span>
            <span className="text-red-800 font-bold">次</span>
          </div>
          <p className="text-xs text-red-500 mt-2 relative z-10 font-medium bg-white/50 inline-block px-2 py-1 rounded-lg">
            上次遲到：陽明山健行 (+15min)
          </p>
        </div>

        {/* 3. 功能列表區 */}
        <div className="space-y-3 mb-8">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
            常用功能
          </h3>
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(item.page)}
              className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm active:scale-[0.98] hover:bg-gray-50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center text-xl`}
                >
                  {item.icon}
                </div>
                <span className="font-bold text-gray-700 text-lg group-hover:text-black">
                  {item.label}
                </span>
              </div>
              <span className="text-gray-300 group-hover:translate-x-1 transition-transform">
                ➜
              </span>
            </button>
          ))}
        </div>

        {/* 4. 新增：幫助中心與登出 (依照你的截圖樣式) */}
        <div className="space-y-3 pb-8">
          <button
            onClick={() => alert('跳轉至幫助中心')}
            className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm active:scale-[0.98] hover:bg-gray-50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 font-bold text-lg">
                ?
              </div>
              <span className="font-bold text-gray-700 text-lg group-hover:text-black">
                幫助中心
              </span>
            </div>
            <span className="text-gray-300 group-hover:translate-x-1 transition-transform">
              ➜
            </span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-4 bg-white border border-red-100 rounded-2xl shadow-sm active:scale-[0.98] hover:bg-red-50 transition-all group"
          >
            <span className="text-xl text-red-500">↪️</span>
            <span className="font-bold text-red-500 text-lg">登出</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 內嵌設定頁面 (保持原樣)
function SettingsView({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-full bg-white flex flex-col animate-fade-in">
      <div className="p-4 border-b flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
        >
          ←
        </button>
        <h2 className="font-bold text-lg">一般設定</h2>
      </div>
      <div className="p-4 space-y-8">
        <div className="space-y-4">
          <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider">
            應用程式
          </h3>
          <div className="flex justify-between items-center p-2">
            <span className="font-medium">推播通知</span>
            <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
              <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow"></div>
            </div>
          </div>
          <div className="flex justify-between items-center p-2">
            <span className="font-medium">定位服務</span>
            <span className="text-sm text-gray-500">使用 App 期間</span>
          </div>
          <div className="flex justify-between items-center p-2">
            <span className="font-medium">連結行事曆</span>
            <span className="text-sm text-blue-600">已連結</span>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider">
            帳號
          </h3>
          <button className="w-full text-left py-3 px-2 font-medium border-b border-gray-50">
            編輯個人資料
          </button>
          <button className="w-full text-left py-3 px-2 font-medium border-b border-gray-50">
            變更密碼
          </button>
          <button className="w-full text-left py-3 px-2 font-medium text-red-500 mt-2">
            登出
          </button>
        </div>
      </div>
    </div>
  );
}
