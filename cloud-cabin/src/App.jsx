import React, { useState, useEffect, useRef } from 'react';
import CentralHub from './components/CentralHub';
import MemoryGalaxy from './components/MemoryGalaxy';
import EmotionalStats from './components/EmotionalStats';
import InteractiveVending from './components/InteractiveVending';
import CompanionChat from './components/CompanionChat';
import './App.css';

// 模拟数据
const MOCK_DATA = {
  user: {
    name: '小云',
    avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=cloud&backgroundColor=b6e3f4',
    status: 'focus',
    statusText: '正在专注学习 ✨',
    partnerName: '小林',
    partnerAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=lin&backgroundColor=f5d5cb',
  },
  timeGoals: {
    examDate: '2025-06-15',
    meetDate: '2025-02-14',
    dailyGoal: 8,
    dailyProgress: 6.5,
  },
  memories: [
    { id: 1, url: 'https://picsum.photos/400/300?random=1', caption: '第一次见面', date: '2023-12-25', mood: 'happy' },
    { id: 2, url: 'https://picsum.photos/400/300?random=2', caption: '一起看过的海', date: '2024-06-01', mood: 'peaceful' },
    { id: 3, url: 'https://picsum.photos/400/300?random=3', caption: '你的生日', date: '2024-09-15', mood: 'excited' },
    { id: 4, url: 'https://picsum.photos/400/300?random=4', caption: '视频通话截图', date: '2024-11-20', mood: 'happy' },
    { id: 5, url: 'https://picsum.photos/400/300?random=5', caption: '第一次旅行', date: '2024-01-01', mood: 'adventurous' },
    { id: 6, url: 'https://picsum.photos/400/300?random=6', caption: '雨天约会', date: '2024-03-15', mood: 'romantic' },
  ],
  emotionalData: {
    moodHistory: [
      { day: 'Mon', value: 7, label: '开心' },
      { day: 'Tue', value: 6, label: '平静' },
      { day: 'Wed', value: 8, label: '兴奋' },
      { day: 'Thu', value: 5, label: '疲倦' },
      { day: 'Fri', value: 7, label: '期待' },
      { day: 'Sat', value: 9, label: '幸福' },
      { day: 'Sun', value: 8, label: '满足' },
    ],
    heartbeatSync: {
      lastSync: '2分钟前',
      syncCount: 42,
    },
    weeklyCompanion: 42,
    trend: '+8',
  },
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
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // 初始化音频
  useEffect(() => {
    audioRef.current = new Audio('/music1.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // 切换播放/暂停
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        console.log('播放需要用户交互');
      });
      setIsPlaying(true);
    }
  };

  // 鼠标视差效果
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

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

          {/* 音乐播放按钮 - 带波形可视化 */}
          <button
            className={`music-wave-btn ${isPlaying ? 'playing' : ''}`}
            onClick={toggleMusic}
            aria-label={isPlaying ? '暂停音乐' : '播放音乐'}
          >
            {/* 波形条容器 */}
            <div className="wave-bars">
              <span className="bar bar-1" />
              <span className="bar bar-2" />
              <span className="bar bar-3" />
              <span className="bar bar-4" />
              <span className="bar bar-5" />
              <span className="bar bar-6" />
            </div>

            {/* 播放/暂停图标 */}
            <span className="play-icon">
              {isPlaying ? '⏸' : '▶'}
            </span>

            {/* 文字标签 */}
            <span className="music-label">
              {isPlaying ? '暂停' : '播放音乐'}
            </span>
          </button>
        </header>

        {/* 新的艺术布局 */}
        <div className="artistic-layout">
          {/* 左侧 - 中央枢纽 */}
          <div className="layout-left">
            <CentralHub
              user={data.user}
              timeGoals={data.timeGoals}
            />
          </div>

          {/* 右侧 - 回忆星河 + 情感数据 */}
          <div className="layout-right">
            <div className="right-top">
              <MemoryGalaxy memories={data.memories} />
            </div>
            <div className="right-bottom">
              <div className="right-bottom-left">
                <EmotionalStats data={data.emotionalData} />
              </div>
              <div className="right-bottom-right">
                <InteractiveVending vouchers={data.vouchers} />
              </div>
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
