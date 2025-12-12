import { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import CreateEventPage from './components/CreateEventPage';
import ProfilePage from './components/ProfilePage';
import EventDetailPage from './components/EventDetailPage';
import HistoryDetailPage from './components/HistoryDetailPage';
import BottomNav from './components/BottomNav';
import EventsPage from './components/EventsPage';
import FriendsPage from './components/FriendsPage';

// 定義活動資料結構
export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  status: '投票中' | '已確認' | '進行中' | '已結束';
  description?: string;
  participants?: string[];
  progress?: number;
  candidates?: { id: number; name: string; dist: string; votes: number }[];
  messages: Message[];
}

export interface Message {
  id: number;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isMe: boolean;
}

export interface Recommendation {
  id: number;
  eventId: number;
  eventTitle: string;
  location: string;
  reason: string;
}

export interface Notification {
  id: number;
  type: 'invite';
  from: string;
  avatar: string;
  eventTitle: string;
  eventTime: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [historyStack, setHistoryStack] = useState<string[]>(['home']);
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  // --- Toast 狀態 ---
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // --- 資料狀態 ---
  const [events, setEvents] = useState<Event[]>([
    {
      id: 1,
      title: '週末聚餐',
      date: '待定',
      time: '待定',
      location: '',
      status: '投票中',
      description: '大家很久沒見了，出來吃個飯吧！',
      participants: ['我', '小明', '阿強', '美美'],
      progress: 60,
      candidates: [
        { id: 1, name: '台中新光三越', dist: '15分', votes: 3 },
        { id: 2, name: '勤美誠品綠園道', dist: '25分', votes: 1 },
        { id: 3, name: '逢甲夜市入口', dist: '30分', votes: 2 },
      ],
      messages: [
        {
          id: 1,
          sender: '小明',
          avatar: '👦',
          content: '這次有人吃素嗎？',
          timestamp: '10:05',
          isMe: false,
        },
        {
          id: 2,
          sender: '美美',
          avatar: '👩',
          content: '我投新光三越一票，那邊停車比較方便',
          timestamp: '10:12',
          isMe: false,
        },
        {
          id: 3,
          sender: '阿強',
          avatar: '😎',
          content: '好喔，我也想吃那邊的瓦城',
          timestamp: '10:15',
          isMe: false,
        },
      ],
    },
    {
      id: 2,
      title: '電影之夜：阿凡達',
      date: '2025-12-20',
      time: '19:00',
      location: '板橋大遠百威秀',
      status: '已確認',
      description: '票已經訂好了，請準時集合。',
      participants: ['我', '美美', '小華', 'John'],
      progress: 100,
      candidates: [],
      messages: [
        {
          id: 1,
          sender: '我',
          avatar: '😎',
          content: '票買好了，買到 I 排中間的位置！',
          timestamp: '昨天',
          isMe: true,
        },
        {
          id: 2,
          sender: '小華',
          avatar: '🤓',
          content: '太神啦！感謝大大',
          timestamp: '昨天',
          isMe: false,
        },
        {
          id: 3,
          sender: '美美',
          avatar: '👩',
          content: '那天要不要提早去吃晚餐？',
          timestamp: '09:30',
          isMe: false,
        },
        {
          id: 4,
          sender: 'John',
          avatar: '🧔',
          content: '我可以，約幾點？',
          timestamp: '09:35',
          isMe: false,
        },
      ],
    },
    {
      id: 3,
      title: '陽明山健行',
      date: '2025-12-22',
      time: '07:00',
      location: '冷水坑登山口',
      status: '進行中',
      description: '記得帶水和毛巾。',
      participants: ['我', 'David', 'Helen', 'Tom', 'Jerry'],
      progress: 100,
      candidates: [],
      messages: [
        {
          id: 1,
          sender: 'David',
          avatar: '🧢',
          content: '山上天氣如何？',
          timestamp: '06:30',
          isMe: false,
        },
        {
          id: 2,
          sender: 'Helen',
          avatar: '👒',
          content: '有點涼，記得帶外套',
          timestamp: '06:35',
          isMe: false,
        },
        {
          id: 3,
          sender: 'Tom',
          avatar: '🏃',
          content: '我快到了，在停車場等大家',
          timestamp: '06:50',
          isMe: false,
        },
        {
          id: 4,
          sender: '我',
          avatar: '😎',
          content: '塞車中...大概遲到 5 分鐘',
          timestamp: '06:55',
          isMe: true,
        },
        {
          id: 5,
          sender: 'Jerry',
          avatar: '😈',
          content: '抓到！雷包指數 +1',
          timestamp: '06:56',
          isMe: false,
        },
      ],
    },
    {
      id: 4,
      title: '慶祝專題結束',
      date: '2024-11-15',
      time: '18:00',
      location: '屋馬燒肉',
      status: '已結束',
      description: '吃爆！',
      participants: ['我', '阿強', '小明', '教授'],
      progress: 100,
      messages: [],
    },
    {
      id: 5,
      title: '期中讀書會',
      date: '2024-10-20',
      time: '13:00',
      location: '學校圖書館',
      status: '已結束',
      description: '惡補微積分',
      participants: ['我', '學霸', '班代'],
      progress: 100,
      messages: [],
    },
  ]);

  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: 1,
      eventId: 1,
      eventTitle: '週末聚餐',
      location: '金色三麥 (信義店)',
      reason: '偵測到參與者大多位於信義區，且該時段有空位。',
    },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'invite',
      from: '小美',
      avatar: '👩',
      eventTitle: '聖誕節交換禮物',
      eventTime: '12/25 19:00',
    },
    {
      id: 2,
      type: 'invite',
      from: '老王',
      avatar: '🧔',
      eventTitle: '跨年倒數',
      eventTime: '12/31 23:00',
    },
  ]);

  // --- 導航與邏輯 ---
  const navigateTo = (page: string) => {
    if (page === currentPage) return;
    const newHistory = [...historyStack, page];
    setHistoryStack(newHistory);
    setCurrentPage(page);
  };

  const handleEventClick = (eventId: number) => {
    const event = events.find((e) => e.id === eventId);
    setSelectedEventId(eventId);
    const targetPage =
      event && event.status === '已結束' ? 'history-detail' : 'event-detail';
    navigateTo(targetPage);
  };
  const handleCreateEvent = () => navigateTo('create');
  const handleBack = () => {
    if (historyStack.length > 1) {
      const newHistory = historyStack.slice(0, -1);
      const previousPage = newHistory[newHistory.length - 1];
      setHistoryStack(newHistory);
      setCurrentPage(previousPage);
    } else {
      setCurrentPage('home');
    }
  };

  const handleAddEvent = (newEvent: Omit<Event, 'id' | 'messages'>) => {
    const event: Event = { ...newEvent, id: events.length + 1, messages: [] };
    setEvents([event, ...events]);
    handleBack();
    showToast('活動建立成功！');
  };

  const handleSendMessage = (eventId: number, content: string) => {
    setEvents(
      events.map((e) => {
        if (e.id === eventId) {
          return {
            ...e,
            messages: [
              ...e.messages,
              {
                id: Date.now(),
                sender: '我',
                avatar: '😎',
                content,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
                isMe: true,
              },
            ],
          };
        }
        return e;
      })
    );
  };

  const handleAcceptRecommendation = (recId: number) => {
    const rec = recommendations.find((r) => r.id === recId);
    if (rec) {
      setEvents(
        events.map((e) => {
          if (e.id === rec.eventId) {
            const currentCandidates = e.candidates || [];
            if (currentCandidates.some((c) => c.name === rec.location))
              return e;
            return {
              ...e,
              candidates: [
                ...currentCandidates,
                {
                  id: currentCandidates.length + 1,
                  name: rec.location,
                  dist: '計算中...',
                  votes: 1,
                },
              ],
            };
          }
          return e;
        })
      );
      setRecommendations(recommendations.filter((r) => r.id !== recId));
      showToast(`已將「${rec.location}」加入投票選項！`);
    }
  };
  const handleRejectRecommendation = (recId: number) => {
    setRecommendations(recommendations.filter((r) => r.id !== recId));
    showToast('已忽略該推薦');
  };
  const handleAcceptInvite = (notifId: number) => {
    const notif = notifications.find((n) => n.id === notifId);
    if (notif) {
      const newEvent: Event = {
        id: events.length + 100,
        title: notif.eventTitle,
        date: notif.eventTime.split(' ')[0],
        time: notif.eventTime.split(' ')[1],
        location: '待定',
        status: '投票中',
        description: `由 ${notif.from} 邀請的活動`,
        participants: ['我', notif.from],
        progress: 0,
        candidates: [],
        messages: [],
      };
      setEvents([newEvent, ...events]);
      setNotifications(notifications.filter((n) => n.id !== notifId));
      showToast(`已加入「${notif.eventTitle}」！`);
    }
  };
  const handleRejectInvite = (notifId: number) => {
    setNotifications(notifications.filter((n) => n.id !== notifId));
    showToast('已婉拒邀請');
  };

  return (
    <div className="w-full max-w-[393px] h-[852px] mx-auto bg-gray-50 flex flex-col shadow-2xl overflow-hidden relative font-sans">
      <div className="flex-1 overflow-hidden relative">
        {currentPage === 'home' && (
          <HomePage
            events={events}
            recommendations={recommendations}
            notifications={notifications}
            onEventClick={handleEventClick}
            onCreateEvent={handleCreateEvent}
            onNavigate={navigateTo}
            onAcceptRec={handleAcceptRecommendation}
            onRejectRec={handleRejectRecommendation}
            onAcceptInvite={handleAcceptInvite}
            onRejectInvite={handleRejectInvite}
          />
        )}
        {currentPage === 'create' && (
          <CreateEventPage onBack={handleBack} onAddEvent={handleAddEvent} />
        )}

        {/* 🌟 關鍵修改：傳遞 onShowToast 給 ProfilePage */}
        {currentPage === 'profile' && (
          <ProfilePage onNavigate={navigateTo} onShowToast={showToast} />
        )}

        {currentPage === 'friends' && <FriendsPage onBack={handleBack} />}
        {currentPage === 'notifications' && (
          <div className="h-full bg-white flex flex-col">
            <div className="p-4 border-b flex items-center gap-4 shadow-sm sticky top-0 bg-white z-10">
              <button
                onClick={handleBack}
                className="text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
              >
                ←
              </button>
              <h1 className="font-bold text-lg">通知中心</h1>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <div className="text-6xl mb-4">🔕</div>
              <p>目前所有通知都已讀</p>
            </div>
          </div>
        )}
        {currentPage === 'event-detail' && selectedEventId && (
          <EventDetailPage
            eventId={selectedEventId}
            onBack={handleBack}
            events={events}
            onSendMessage={handleSendMessage}
          />
        )}
        {currentPage === 'history-detail' && selectedEventId && (
          <HistoryDetailPage
            eventId={selectedEventId}
            onBack={handleBack}
            events={events}
          />
        )}
        {(currentPage === 'all-events' || currentPage === 'history') && (
          <EventsPage
            onBack={handleBack}
            title={currentPage === 'history' ? '歷史紀錄' : '行事曆'}
            events={events}
            filter={currentPage === 'history' ? 'history' : 'future'}
            onEventClick={handleEventClick}
          />
        )}
      </div>

      {toastMsg && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up">
          <div className="bg-gray-800/90 backdrop-blur text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium">
            <span>✅</span>
            <span>{toastMsg}</span>
          </div>
        </div>
      )}
      {['home', 'profile'].includes(currentPage) && (
        <BottomNav currentPage={currentPage} onNavigate={navigateTo} />
      )}
    </div>
  );
}
