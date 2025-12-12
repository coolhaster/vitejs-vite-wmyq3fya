import React, { useState } from 'react';
import { Event, Recommendation, Notification } from '../App';

interface Props {
  events: Event[];
  recommendations: Recommendation[];
  notifications: Notification[];
  onEventClick: (id: number) => void;
  onCreateEvent: () => void;
  onNavigate: (page: string) => void;
  onAcceptRec: (id: number) => void;
  onRejectRec: (id: number) => void;
  onAcceptInvite: (id: number) => void;
  onRejectInvite: (id: number) => void;
}

export default function HomePage({ 
  events, 
  recommendations,
  notifications,
  onEventClick, 
  onCreateEvent, 
  onNavigate,
  onAcceptRec,
  onRejectRec,
  onAcceptInvite,
  onRejectInvite
}: Props) {
  const [showNotifications, setShowNotifications] = useState(false);

  // 1. 篩選近期活動：排除「已結束」，只取前 3 筆
  const recentEvents = events
    .filter(e => e.status !== '已結束')
    .slice(0, 3);

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      {/* --- 頂部 Header & 通知 --- */}
      <div className="px-6 py-4 bg-white flex justify-between items-center sticky top-0 z-30 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight">MeetPoint</h1>
          <p className="text-xs text-gray-500 font-medium">我們幾點見？</p>
        </div>
        
        {/* 通知鈴鐺 */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors active:scale-95"
          >
            <span className="text-xl">🔔</span>
            {notifications.length > 0 && (
              <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full animate-pulse"></span>
            )}
          </button>

          {/* 通知彈窗 (Dropdown) */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-50 animate-fade-in origin-top-right">
              <h3 className="font-bold text-gray-800 mb-3 px-1">通知中心</h3>
              {notifications.length === 0 ? (
                <p className="text-center text-gray-400 py-4 text-sm">目前沒有新通知</p>
              ) : (
                <div className="space-y-3">
                  {notifications.map(notif => (
                    <div key={notif.id} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <div className="flex items-center gap-3 mb-2">
                         <span className="text-2xl bg-white w-10 h-10 flex items-center justify-center rounded-full shadow-sm">{notif.avatar}</span>
                         <div>
                           <p className="text-sm font-bold text-gray-800">
                             <span className="text-blue-600">{notif.from}</span> 邀請你參加
                           </p>
                           <p className="text-xs text-gray-500">{notif.eventTitle} • {notif.eventTime}</p>
                         </div>
                      </div>
                      <div className="flex gap-2 mt-1 pl-12">
                        <button 
                          onClick={() => onAcceptInvite(notif.id)}
                          className="flex-1 bg-black text-white text-xs py-1.5 rounded-lg font-bold hover:bg-gray-800"
                        >
                          接受
                        </button>
                        <button 
                          onClick={() => onRejectInvite(notif.id)}
                          className="flex-1 bg-white border border-gray-200 text-gray-600 text-xs py-1.5 rounded-lg font-bold hover:bg-gray-50"
                        >
                          婉拒
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* --- 快速建立活動按鈕 --- */}
        <div className="p-6 pb-2">
          <button 
            onClick={onCreateEvent}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white p-5 rounded-2xl shadow-blue-200 shadow-xl flex items-center justify-between group active:scale-95 transition-all"
          >
            <div className="text-left">
              <p className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-1">Start New Event</p>
              <p className="text-xl font-bold">發起新聚會 +</p>
            </div>
            <div className="text-3xl bg-white/20 w-12 h-12 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">📅</div>
          </button>
        </div>

        {/* --- 近期活動 (只顯示前3筆) --- */}
        <div className="px-6 py-4">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-lg font-bold text-gray-800">近期活動</h2>
            <button onClick={() => onNavigate('all-events')} className="text-sm text-blue-600 font-bold hover:bg-blue-50 px-2 py-1 rounded-lg transition-colors">
              查看全部 ({events.filter(e => e.status !== '已結束').length}) &rarr;
            </button>
          </div>

          <div className="space-y-3">
            {recentEvents.length === 0 ? (
              <div className="text-center py-8 bg-white rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-400">目前沒有即將到來的活動</p>
              </div>
            ) : (
              recentEvents.map(event => (
                <div 
                  key={event.id} 
                  onClick={() => onEventClick(event.id)}
                  className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm active:scale-[0.98] transition-all cursor-pointer relative overflow-hidden group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide ${
                      event.status === '已確認' ? 'bg-green-100 text-green-700' :
                      event.status === '投票中' ? 'bg-orange-100 text-orange-700' : 
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {event.status === '進行中' ? '🔥 進行中' : event.status}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">{event.date}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">{event.title}</h3>
                  <div className="flex items-center text-sm text-gray-500 gap-1">
                    <span>📍</span>
                    <span className="truncate">{event.location || '地點待定'}</span>
                  </div>

                  {event.status === '投票中' && (
                    <div className="mt-3 bg-gray-100 rounded-full h-1.5 w-full overflow-hidden">
                      <div className="bg-orange-400 h-full rounded-full" style={{ width: `${event.progress}%` }}></div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* --- 系統推薦 (新功能) --- */}
        {recommendations.length > 0 && (
          <div className="px-6 py-2 mb-4 animate-fade-in-up">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">✨</span>
              <h2 className="text-lg font-bold text-gray-800">系統智慧推薦</h2>
            </div>
            
            <div className="space-y-3">
              {recommendations.map(rec => (
                <div key={rec.id} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-2xl border border-indigo-100 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-xs font-bold text-indigo-600 bg-white px-2 py-1 rounded-md shadow-sm">
                      針對：{rec.eventTitle}
                    </div>
                  </div>
                  
                  <p className="text-gray-800 font-bold text-lg mb-1">📍 {rec.location}</p>
                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">{rec.reason}</p>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onAcceptRec(rec.id)}
                      className="flex-1 bg-indigo-600 text-white text-sm py-2 rounded-xl font-bold shadow-md shadow-indigo-200 active:scale-95 transition-transform"
                    >
                      同意採用
                    </button>
                    <button 
                      onClick={() => onRejectRec(rec.id)}
                      className="px-4 bg-white text-gray-500 text-sm py-2 rounded-xl font-bold border border-gray-200 hover:bg-gray-50"
                    >
                      忽略
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- 其他功能區 (原本的 TabView 項目移到這裡) --- */}
        <div className="px-6 py-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">更多功能</h2>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onNavigate('all-events')}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <span className="text-3xl bg-green-50 w-12 h-12 flex items-center justify-center rounded-full">📅</span>
              <span className="font-bold text-gray-700">行事曆</span>
            </button>
            
            <button 
              onClick={() => onNavigate('history')}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <span className="text-3xl bg-orange-50 w-12 h-12 flex items-center justify-center rounded-full">📜</span>
              <span className="font-bold text-gray-700">歷史紀錄</span>
            </button>

            <button 
              onClick={() => alert('開發中...')}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <span className="text-3xl bg-purple-50 w-12 h-12 flex items-center justify-center rounded-full">⚙️</span>
              <span className="font-bold text-gray-700">設定</span>
            </button>

            <button 
              onClick={() => onNavigate('friends')} // 改成導向 friends
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition-colors"
            >
              <span className="text-3xl bg-purple-50 w-12 h-12 flex items-center justify-center rounded-full">👥</span>
              <span className="font-bold text-gray-700">好友名單</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}