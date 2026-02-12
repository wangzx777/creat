import React, { useState, useEffect } from 'react';
import LiveStatus from './components/LiveStatus';
import TimeGoal from './components/TimeGoal';
import MemoryGalaxy from './components/MemoryGalaxy';
import InteractiveVending from './components/InteractiveVending';
import CompanionChat from './components/CompanionChat';
import './App.css';

// 模拟数据
const MOCK_DATA = {
  user: {
    name: '小云',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=cloud&backgroundColor=b6e3f4',
    status: 'focus', // focus, sleep, eat, relax
    statusText: '正在专注学习 ✨',
    partnerName: '小林',
  },
  timeGoals: {
    examDate: '2025-06-15',
    meetDate: '2025-02-14',
    dailyGoal: 8, // 小时
    dailyProgress: 6.5,
  },
  memories: [
    { id: 1, url: 'https://picsum.photos/400/300?random=1', caption: '第一次见面', date: '2023-12-25' },
    { id: 2, url: 'https://picsum.photos/400/300?random=2', caption: '一起看过的海', date: '2024-06-01' },
    { id: 3, url: 'https://picsum.photos/400/300?random=3', caption: '你的生日', date: '2024-09-15' },
    { id: 4, url: 'https://picsum.photos/400/300?random=4', caption: '视频通话截图', date: '2024-11-20' },
  ],
  vouchers: [
    { id: 'bubble-tea', name: '奶茶券', icon: 'bubble-tea', description: '兑换一杯你喜欢的奶茶', color: '#E8B4B8' },
    { id: 'call', name: '连麦券', icon: 'call', description: '无条件连麦30分钟', color: '#A8C5E2' },
    { id: 'movie', name: '电影券', icon: 'movie', description: '一起线上看一部电影', color: '#C8B8E8' },
    { id: 'hug', name: '抱抱券', icon: 'hug', description: '见面时一个大大的拥抱', color: '#F5D5CB' },
  ],
};

function App() {
  const [data] = useState(MOCK_DATA);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  // 鼠标视差效果
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 入场动画
    setTimeout(() => setIsLoaded(true), 100);

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app-container">
      {/* 动态背景层 */}
      <div className="background-layer">
        <div
          className="gradient-orb orb-1"
          style={{
            transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          }}
        />
        <div
          className="gradient-orb orb-2"
          style={{
            transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
          }}
        />
        <div
          className="gradient-orb orb-3"
          style={{
            transform: `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.4}px)`,
          }}
        />
      </div>

      {/* 主内容区 */}
      <main className={`main-content ${isLoaded ? 'loaded' : ''}`}>
        {/* 头部标题 */}
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">☁️</span>
            云端小屋
          </h1>
          <p className="app-subtitle">我们的远程陪伴空间</p>
        </header>

        {/* Bento Grid 布局 */}
        <div className="bento-grid">
          {/* 左侧大区域 - Live Status */}
          <div className="bento-item bento-live-status">
            <LiveStatus user={data.user} />
          </div>

          {/* 右上角 - Time & Goal */}
          <div className="bento-item bento-time-goal">
            <TimeGoal goals={data.timeGoals} />
          </div>

          {/* 右中 - Memory Galaxy */}
          <div className="bento-item bento-memory">
            <MemoryGalaxy memories={data.memories} />
          </div>

          {/* 底部左侧 - Interactive Vending */}
          <div className="bento-item bento-vending">
            <InteractiveVending vouchers={data.vouchers} />
          </div>

          {/* 底部右侧 - 统计或快捷入口 */}
          <div className="bento-item bento-stats">
            <div className="stats-content">
              <h3>本周陪伴</h3>
              <div className="stat-number">42<span className="stat-unit">小时</span></div>
              <div className="stat-trend">↑ 比上周多 8 小时</div>
            </div>
          </div>
        </div>
      </main>

      {/* 悬浮聊天入口 */}
      <CompanionChat />
    </div>
  );
}

export default App;