// components/FriendsPage.tsx
import React, { useState } from 'react';

interface Props {
  onBack: () => void;
}

export default function FriendsPage({ onBack }: Props) {
  const [searchId, setSearchId] = useState('');
  
  // 模擬好友資料 (含雷包指數)
  const [friends, setFriends] = useState([
    { id: 1, name: '小明', uid: 'ming_001', avatar: '👦', flakeScore: 0, status: '優質旅伴' },
    { id: 2, name: '阿強', uid: 'john_888', avatar: '😎', flakeScore: 5, status: '遲到大王' },
    { id: 3, name: '美美', uid: 'mei_Ig', avatar: '👩', flakeScore: 1, status: '偶爾迷路' },
  ]);

  const handleAddFriend = () => {
    if (!searchId) return;
    // 模擬加好友
    alert(`已發送好友邀請給 ID: ${searchId}`);
    setSearchId('');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* 導航列 */}
      <div className="p-4 border-b flex items-center gap-4 sticky top-0 bg-white z-10">
        <button onClick={onBack} className="text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">←</button>
        <h1 className="font-bold text-lg">好友名單</h1>
      </div>

      <div className="p-6 space-y-6 overflow-y-auto">
        
        {/* 加好友區塊 */}
        <div className="bg-gray-50 p-4 rounded-2xl">
          <label className="text-xs font-bold text-gray-500 mb-2 block">新增好友</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="輸入好友 ID (例如: jason_123)"
              className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2 outline-none focus:border-blue-500 transition-colors"
            />
            <button 
              onClick={handleAddFriend}
              className="bg-black text-white px-4 py-2 rounded-xl font-bold text-sm active:scale-95 transition-transform"
            >
              加入
            </button>
          </div>
        </div>

        {/* 好友列表 */}
        <div>
          <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            我的好友 <span className="text-gray-400 text-sm font-normal">({friends.length})</span>
          </h2>
          
          <div className="space-y-3">
            {friends.map(friend => (
              <div key={friend.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                    {friend.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{friend.name}</h3>
                    <p className="text-xs text-gray-400">@{friend.uid}</p>
                  </div>
                </div>
                
                {/* 雷包指數顯示 */}
                <div className={`text-right ${friend.flakeScore > 2 ? 'text-red-500' : 'text-green-600'}`}>
                  <div className="text-xs font-bold border border-current px-2 py-0.5 rounded-full inline-block mb-1">
                    雷包指數: {friend.flakeScore}
                  </div>
                  <p className="text-[10px] opacity-70">{friend.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}