// components/HistoryDetailPage.tsx
import React from 'react';
import { Event } from '../App';

interface Props {
  eventId: number;
  events: Event[];
  onBack: () => void;
}

export default function HistoryDetailPage({ eventId, events, onBack }: Props) {
  const event = events.find((e) => e.id === eventId);
  if (!event) return null;

  // 模擬活動相簿照片 (來自 Unsplash)
  const albumPhotos = [
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=300&q=80', // 朋友合照
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80', // 餐廳氛圍
    'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=300&q=80', // 乾杯
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=300&q=80', // 食物
    'https://images.unsplash.com/photo-1470753937643-efeb931202a9?auto=format&fit=crop&w=300&q=80', // 派對
  ];

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7] relative">
      {/* 頂部導航 */}
      <div className="p-4 flex items-center gap-4 border-b bg-[#F2F2F7]/90 backdrop-blur-md sticky top-0 z-10">
        <button
          onClick={onBack}
          className="text-blue-600 flex items-center gap-1 text-[17px] active:opacity-60 font-medium"
        >
          <span className="text-2xl">‹</span> 返回
        </button>
        <h1 className="font-bold text-[17px] text-black flex-1 text-center pr-10">
          活動回顧
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-10">
        {/* Header 區塊 */}
        <div className="flex flex-col items-center justify-center py-8">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl shadow-sm mb-4 border border-gray-100">
            🎉
          </div>
          <h2 className="text-[28px] font-bold text-black mb-1">
            {event.title}
          </h2>
          <p className="text-gray-500 text-[15px]">{event.date} • 已結束</p>
        </div>

        {/* 資訊卡片 (Inset Grouped Style) */}
        <div className="mx-4 mb-6 bg-white rounded-[14px] overflow-hidden shadow-sm divide-y divide-gray-100">
          <div className="p-4 flex items-start gap-4">
            <div className="w-8 flex justify-center text-xl">📍</div>
            <div className="flex-1">
              <p className="text-[13px] text-gray-500 uppercase font-semibold mb-0.5">
                地點
              </p>
              <p className="text-[17px] text-black">{event.location}</p>
            </div>
          </div>
          <div className="p-4 flex items-start gap-4">
            <div className="w-8 flex justify-center text-xl">🕒</div>
            <div className="flex-1">
              <p className="text-[13px] text-gray-500 uppercase font-semibold mb-0.5">
                時間
              </p>
              <p className="text-[17px] text-black">
                {event.date} {event.time}
              </p>
            </div>
          </div>
          <div className="p-4 flex items-start gap-4">
            <div className="w-8 flex justify-center text-xl">👥</div>
            <div className="flex-1">
              <p className="text-[13px] text-gray-500 uppercase font-semibold mb-0.5">
                參與人員
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {event.participants?.map((p, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 text-gray-800 text-[13px] px-2 py-1 rounded-md font-medium"
                  >
                    {p}
                  </span>
                )) || <span className="text-gray-400">無資料</span>}
              </div>
            </div>
          </div>
        </div>

        {/* 模擬功能：回憶相簿 */}
        <div className="mx-4 mb-6">
          <h3 className="ml-1 mb-2 text-[13px] text-gray-500 uppercase font-semibold">
            活動相簿
          </h3>
          <div className="bg-white rounded-[14px] p-3 shadow-sm">
            <div className="grid grid-cols-3 gap-2">
              {albumPhotos.map((url, index) => (
                <div
                  key={index}
                  className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative group"
                >
                  <img
                    src={url}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              ))}

              {/* 「更多」按鈕 */}
              <button className="aspect-square bg-gray-50 rounded-lg flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 active:bg-gray-100 transition-colors">
                <span className="text-2xl mb-1">+</span>
                <span className="text-[10px] font-bold">上傳照片</span>
              </button>
            </div>
          </div>
        </div>

        {/* 模擬功能：個人出席狀況 */}
        <div className="mx-4 mb-6 bg-white rounded-[14px] p-4 shadow-sm flex justify-between items-center border border-blue-100 bg-blue-50/50">
          <div>
            <p className="text-blue-600 text-[15px] font-bold">你的出席狀況</p>
            <p className="text-blue-400 text-[13px]">準時抵達 (太棒了！)</p>
          </div>
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">
            ✅
          </div>
        </div>
      </div>
    </div>
  );
}
