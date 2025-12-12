// components/EventsPage.tsx
import React from 'react';
import { Event } from '../App';

interface Props {
  onBack: () => void;
  title: string;
  events: Event[];
  filter: 'future' | 'history'; // 更新篩選型別
  onEventClick: (id: number) => void; // 新增點擊功能
}

export default function EventsPage({
  onBack,
  title,
  events,
  filter,
  onEventClick,
}: Props) {
  // 嚴格篩選：行事曆不顯示舊的，歷史只顯示舊的
  const displayEvents = events.filter((e) => {
    if (filter === 'history') {
      return e.status === '已結束';
    } else {
      return e.status !== '已結束'; // 未來或進行中
    }
  });

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      <div className="bg-white p-4 border-b flex items-center gap-4 shadow-sm sticky top-0 z-10">
        <button
          onClick={onBack}
          className="text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
        >
          ←
        </button>
        <h1 className="font-bold text-lg">{title}</h1>
      </div>

      <div className="p-4 space-y-3 overflow-y-auto">
        {displayEvents.length === 0 ? (
          <div className="text-center text-gray-400 mt-20">
            <div className="text-5xl mb-4">📭</div>
            <p>
              {filter === 'history' ? '沒有歷史紀錄' : '目前沒有即將到來的活動'}
            </p>
          </div>
        ) : (
          displayEvents.map((event) => (
            <button
              key={event.id}
              onClick={() => onEventClick(event.id)} // 綁定點擊事件
              className="w-full text-left bg-white p-4 rounded-xl shadow-sm border border-gray-100 active:scale-[0.98] transition-all hover:border-blue-200 group"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-gray-800 text-lg group-hover:text-blue-600 transition-colors">
                  {event.title}
                </h3>
                <span
                  className={`text-xs px-2 py-1 rounded-lg font-bold ${
                    event.status === '已結束'
                      ? 'bg-gray-100 text-gray-500'
                      : event.status === '已確認'
                      ? 'bg-green-100 text-green-700'
                      : event.status === '進行中'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  {event.status}
                </span>
              </div>
              <div className="text-sm text-gray-500 space-y-1">
                <div className="flex items-center gap-2">
                  <span>📅</span>
                  <span>
                    {event.date} {event.time}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <span className="truncate">
                    {event.location || '地點待定'}
                  </span>
                </div>
              </div>
              {filter === 'history' && (
                <div className="mt-3 text-right text-xs text-blue-500 font-medium">
                  查看回顧 &gt;
                </div>
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
