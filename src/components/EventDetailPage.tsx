import React, { useState, useEffect, useRef } from 'react';
import { Event } from '../App';

interface Props {
  eventId: number;
  events: Event[];
  onBack: () => void;
  onSendMessage: (id: number, content: string) => void;
}

export default function EventDetailPage({
  eventId,
  events,
  onBack,
  onSendMessage,
}: Props) {
  const event = events.find((e) => e.id === eventId);
  if (!event) return null;

  // 狀態管理：目前在哪個分頁 (info | chat)
  const [activeTab, setActiveTab] = useState<'info' | 'chat'>('info');
  const [inputMsg, setInputMsg] = useState('');

  // 自動捲動到最新訊息
  const messagesEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (activeTab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [event.messages, activeTab]);

  const isVoting = event.status === '投票中';
  const isConfirmed = event.status === '已確認';

  const [voteOptions, setVoteOptions] = useState(
    event.candidates && event.candidates.length > 0
      ? event.candidates
      : [
          { id: 1, name: '台中新光三越', dist: '15分', votes: 3 },
          { id: 2, name: '勤美誠品綠園道', dist: '25分', votes: 1 },
          { id: 3, name: '逢甲夜市入口', dist: '30分', votes: 2 },
        ]
  );

  useEffect(() => {
    if (event.candidates && event.candidates.length > 0) {
      setVoteOptions(event.candidates);
    }
  }, [event.candidates]);

  const [isNominating, setIsNominating] = useState(false);
  const [newLocation, setNewLocation] = useState('');
  const [hasVoted, setHasVoted] = useState(false);

  const handleNominate = () => {
    if (!newLocation.trim()) return;
    const newId = voteOptions.length + 1;
    setVoteOptions([
      ...voteOptions,
      { id: newId, name: newLocation, dist: '計算中...', votes: 1 },
    ]);
    setNewLocation('');
    setIsNominating(false);
  };

  const handleSend = () => {
    if (!inputMsg.trim()) return;
    onSendMessage(eventId, inputMsg);
    setInputMsg('');
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* 頂部 Header */}
      <div className="p-4 flex items-center justify-between border-b bg-white z-20">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-xl"
        >
          ←
        </button>
        <h1 className="font-bold text-lg truncate flex-1 text-center px-2">
          {event.title}
        </h1>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-xl">
          ⋮
        </button>
      </div>

      {/* 分頁切換器 (Tab Switcher) */}
      <div className="flex border-b">
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-3 text-sm font-bold transition-colors ${
            activeTab === 'info'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-400'
          }`}
        >
          活動資訊
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 py-3 text-sm font-bold transition-colors ${
            activeTab === 'chat'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-400'
          }`}
        >
          聊天室 {event.messages.length > 0 && `(${event.messages.length})`}
        </button>
      </div>

      {/* === 分頁 1: 活動資訊 (原本的內容) === */}
      {activeTab === 'info' && (
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* 地圖區域 */}
          <div
            className={`w-full relative transition-all duration-500 overflow-hidden ${
              isVoting ? 'h-[40%]' : 'h-[50%]'
            }`}
          >
            <div className="absolute inset-0 bg-[#F3F4F6]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(#E5E7EB 2px, transparent 2px), linear-gradient(90deg, #E5E7EB 2px, transparent 2px)',
                  backgroundSize: '40px 40px',
                  opacity: 0.5,
                }}
              ></div>
            </div>
            {/* 地圖標記模擬 */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-24 h-24 bg-blue-500/10 rounded-full animate-ping absolute"></div>
              <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-xl relative z-10 scale-125"></div>
              <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-lg border border-gray-100 whitespace-nowrap flex flex-col items-center">
                <span>{event.location || '推薦中心點'}</span>
                <div className="w-2 h-2 bg-white transform rotate-45 -mt-6 border-b border-r border-gray-100"></div>
              </div>
            </div>
          </div>

          {/* 內容區 */}
          <div className="flex-1 bg-white -mt-6 rounded-t-3xl relative z-10 px-6 py-6 overflow-y-auto shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
            <p className="text-gray-500 text-sm mb-4">{event.description}</p>

            {/* 參與者 */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
              {event.participants?.map((p, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-600 font-bold border border-gray-200"
                >
                  {p}
                </div>
              ))}
            </div>

            {isVoting && (
              <div className="space-y-4 pb-10">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-gray-800 text-lg">
                    📍 地點投票
                  </h3>
                  <span className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded font-medium">
                    進行中
                  </span>
                </div>
                {voteOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center p-4 border rounded-2xl transition-all cursor-pointer ${
                      hasVoted ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      disabled={hasVoted}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">
                          {opt.name}
                        </span>
                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                          {opt.votes} 票
                        </span>
                      </div>
                      <p className="text-xs text-blue-500 mt-1">
                        🚗 {opt.dist}
                      </p>
                    </div>
                  </label>
                ))}

                {isNominating ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      autoFocus
                      placeholder="輸入地點..."
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      className="flex-1 border-2 border-blue-500 rounded-xl px-4 py-2 outline-none"
                    />
                    <button
                      onClick={handleNominate}
                      className="bg-blue-600 text-white px-4 rounded-xl font-bold"
                    >
                      確認
                    </button>
                  </div>
                ) : (
                  !hasVoted && (
                    <button
                      onClick={() => setIsNominating(true)}
                      className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 font-medium"
                    >
                      ➕ 提名新地點
                    </button>
                  )
                )}

                <button
                  onClick={() => setHasVoted(true)}
                  disabled={hasVoted}
                  className={`w-full py-3 rounded-xl font-bold text-lg shadow-lg mt-2 ${
                    hasVoted ? 'bg-gray-800 text-white' : 'bg-black text-white'
                  }`}
                >
                  {hasVoted ? '投票已送出' : '送出投票'}
                </button>
              </div>
            )}

            {isConfirmed && (
              <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
                <h3 className="text-green-800 font-bold mb-2">✅ 行程已確認</h3>
                <p className="text-green-900 font-bold">{event.location}</p>
                <p className="text-green-700 text-sm mt-1">
                  {event.date} {event.time}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* === 分頁 2: 聊天室 (Chat Room) === */}
      {activeTab === 'chat' && (
        <div className="flex-1 flex flex-col bg-gray-50 overflow-hidden">
          {/* 訊息列表區 */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {event.messages.length === 0 ? (
              <div className="text-center text-gray-400 mt-10">
                <p>還沒有人發言，當第一個吧！👋</p>
              </div>
            ) : (
              event.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.isMe ? 'flex-row-reverse' : ''}`}
                >
                  {/* 頭像 */}
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm shadow-sm border border-white">
                    {msg.avatar}
                  </div>
                  {/* 氣泡 */}
                  <div className={`max-w-[70%] space-y-1`}>
                    {!msg.isMe && (
                      <p className="text-[10px] text-gray-500 ml-1">
                        {msg.sender}
                      </p>
                    )}
                    <div
                      className={`px-4 py-2 rounded-2xl text-sm shadow-sm ${
                        msg.isMe
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white text-gray-800 rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <p
                      className={`text-[9px] text-gray-400 ${
                        msg.isMe ? 'text-right mr-1' : 'ml-1'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* 輸入框區 */}
          <div className="p-3 bg-white border-t flex items-center gap-2">
            <button className="text-gray-400 p-2 hover:bg-gray-100 rounded-full">
              📷
            </button>
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="輸入訊息..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-blue-100 text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!inputMsg.trim()}
              className={`p-2 rounded-full transition-all ${
                inputMsg.trim()
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-400'
              }`}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
