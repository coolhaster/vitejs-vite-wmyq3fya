import React from 'react';

interface Props {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function BottomNav({ currentPage, onNavigate }: Props) {
  const navItems = [
    { id: 'home', icon: '🏠', label: '首頁' },
    // 這裡我們保留一個空的佔位符給中間的大按鈕，保持排版平衡
    { id: 'create', icon: '➕', label: '建立', isMain: true },
    { id: 'profile', icon: '👤', label: '我的' },
  ];

  return (
    <div className="bg-white border-t border-gray-100 px-12 pb-8 pt-2 flex justify-between items-end relative z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`flex flex-col items-center gap-1 transition-all w-16 ${
            item.isMain ? '-mt-8' : ''
          } ${
            currentPage === item.id ||
            (item.id === 'home' && currentPage === 'all-events')
              ? 'text-blue-600'
              : 'text-gray-400'
          }`}
        >
          {item.isMain ? (
            <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-gray-400 hover:scale-105 transition-transform">
              {item.icon}
            </div>
          ) : (
            <>
              <span className="text-2xl">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </>
          )}
        </button>
      ))}
    </div>
  );
}
