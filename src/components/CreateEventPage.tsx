import React, { useState } from 'react';
import { Event } from '../App';

interface Props {
  onBack: () => void;
  onAddEvent: (event: Omit<Event, 'id' | 'messages' | 'candidates'>) => void;
}

export default function CreateEventPage({ onBack, onAddEvent }: Props) {
  const [title, setTitle] = useState('');

  // 分開存日期和時間
  const [dateInput, setDateInput] = useState('');
  const [timeInput, setTimeInput] = useState('');
  const [location, setLocation] = useState('');

  // 好友邀請狀態
  const [showFriendSelector, setShowFriendSelector] = useState(false);
  const [selectedFriends, setSelectedFriends] = useState<string[]>(['我']);

  const dummyFriends = [
    { id: 1, name: '小明', avatar: '👦' },
    { id: 2, name: '阿強', avatar: '😎' },
    { id: 3, name: '美美', avatar: '👩' },
    { id: 4, name: 'John', avatar: '🧔' },
  ];

  const toggleFriend = (name: string) => {
    if (selectedFriends.includes(name)) {
      setSelectedFriends(selectedFriends.filter((f) => f !== name));
    } else {
      setSelectedFriends([...selectedFriends, name]);
    }
  };

  const handleSubmit = () => {
    if (!title) return;
    onAddEvent({
      title,
      date: dateInput || '待定',
      time: timeInput || '待定',
      location: location || '',
      status: '投票中',
      description: '詳細內容待定',
      participants: selectedFriends,
      progress: 0,
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7] animate-slide-in-right">
      {/* 頂部導航 (iOS Style) */}
      <div className="px-4 py-3 bg-[#F2F2F7] flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={onBack}
          className="text-blue-600 text-[17px] active:opacity-60"
        >
          取消
        </button>
        <h1 className="font-bold text-[17px] text-black">建立活動</h1>
        <button
          onClick={handleSubmit}
          disabled={!title}
          className={`text-[17px] font-bold transition-colors ${
            title ? 'text-blue-600' : 'text-gray-300'
          }`}
        >
          發布
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pt-2 pb-10">
        {/* 區塊 1: 活動名稱 */}
        <div className="mx-4 mb-6 bg-white rounded-[10px] overflow-hidden shadow-sm">
          <div className="p-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="活動標題"
              className="w-full text-[17px] outline-none placeholder-gray-400 bg-transparent"
              autoFocus
            />
          </div>
        </div>

        {/* 區塊 2: 時間與地點 (iOS Form Style) */}
        <div className="mx-4 mb-6 bg-white rounded-[10px] overflow-hidden shadow-sm divide-y divide-gray-100">
          {/* 地點輸入 */}
          <div className="p-3.5 flex items-center pl-4">
            <span className="w-8 text-xl">📍</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="地點 (選填)"
              className="flex-1 text-[17px] outline-none bg-transparent placeholder-gray-400"
            />
          </div>

          {/* 日期選擇 (Native Date Picker) */}
          <div className="p-3.5 flex items-center justify-between pl-4 pr-4">
            <div className="flex items-center gap-1">
              <span className="w-8 text-xl">📅</span>
              <span className="text-[17px] text-black">日期</span>
            </div>
            {/* type="date" 在 iOS 上會跳出原生的日期選單
             */}
            <input
              type="date"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="text-[17px] text-blue-600 bg-transparent outline-none text-right font-medium"
            />
          </div>

          {/* 時間選擇 (Native Time Picker - 滾輪) */}
          <div className="p-3.5 flex items-center justify-between pl-4 pr-4">
            <div className="flex items-center gap-1">
              <span className="w-8 text-xl">🕒</span>
              <span className="text-[17px] text-black">時間</span>
            </div>
            {/* type="time" 在 iOS 上會跳出原生的滾輪選單
             */}
            <input
              type="time"
              value={timeInput}
              onChange={(e) => setTimeInput(e.target.value)}
              className="text-[17px] text-blue-600 bg-transparent outline-none text-right font-medium"
            />
          </div>
        </div>

        {/* 區塊 3: 邀請好友 */}
        <div className="mx-4 mb-6 bg-white rounded-[10px] overflow-hidden shadow-sm">
          <button
            onClick={() => setShowFriendSelector(true)}
            className="w-full p-3.5 flex items-center justify-between pl-4 active:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-1">
              <span className="w-8 text-xl">👥</span>
              <span className="text-[17px] text-black">邀請好友</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[17px] text-gray-500">
                {selectedFriends.length > 1
                  ? `已選 ${selectedFriends.length - 1} 人`
                  : '未選擇'}
              </span>
              <span className="text-gray-300">›</span>
            </div>
          </button>
        </div>

        <p className="px-6 text-[13px] text-gray-500">
          若未填寫時間或地點，活動將自動設為「投票模式」，讓參與者共同決定。
        </p>
      </div>

      {/* --- 好友選擇 Modal (iOS Sheet Style) --- */}
      {showFriendSelector && (
        <div className="absolute inset-0 z-50 flex items-end">
          {/* 背景遮罩 */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setShowFriendSelector(false)}
          ></div>

          {/* 滑動面板 */}
          <div className="relative bg-[#F2F2F7] w-full h-[80%] rounded-t-[20px] overflow-hidden flex flex-col shadow-2xl animate-slide-up">
            <div className="p-4 bg-[#F2F2F7] flex justify-between items-center border-b border-gray-200 sticky top-0 z-10">
              <button
                onClick={() => setShowFriendSelector(false)}
                className="text-blue-600 text-[17px]"
              >
                取消
              </button>
              <span className="font-bold text-[17px]">選擇好友</span>
              <button
                onClick={() => setShowFriendSelector(false)}
                className="text-blue-600 text-[17px] font-bold"
              >
                完成
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="bg-white rounded-[10px] overflow-hidden shadow-sm divide-y divide-gray-100">
                {dummyFriends.map((friend) => (
                  <div
                    key={friend.id}
                    onClick={() => toggleFriend(friend.name)}
                    className="p-3.5 flex items-center justify-between active:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        {friend.avatar}
                      </span>
                      <span className="text-[17px] text-black">
                        {friend.name}
                      </span>
                    </div>
                    {selectedFriends.includes(friend.name) && (
                      <span className="text-blue-600 font-bold text-xl">✓</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
