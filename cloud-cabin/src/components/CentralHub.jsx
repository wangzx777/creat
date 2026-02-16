import React, { useState, useEffect } from 'react';
import './CentralHub.css';

// 状态配置
const STATUS_CONFIG = {
  focus: { label: '专注中', gif: '/focus.gif', color: '#A8C5E2' },
  relax: { label: '休息中', gif: '/relax.gif', color: '#C8B8E8' },
  eat: { label: '用餐中', gif: '/eat.gif', color: '#E8B4B8' },
  sleep: { label: '已入睡', gif: '/sleep.gif', color: '#9CA3AF' },
  music: { label: '听音乐', gif: '/music.gif', color: '#F5D5CB' },
};

function CentralHub({ user, timeGoals }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [countdowns, setCountdowns] = useState({
    exam: { days: 0 },
    meet: { days: 0 },
    together: 365
  });

  const statusConfig = STATUS_CONFIG[user.status] || STATUS_CONFIG.focus;

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const calculate = () => {
      const now = new Date();
      const examDiff = new Date(timeGoals.examDate) - now;
      const meetDiff = new Date(timeGoals.meetDate) - now;
      setCountdowns(prev => ({
        ...prev,
        exam: { days: Math.max(0, Math.floor(examDiff / (1000 * 60 * 60 * 24))) },
        meet: { days: Math.max(0, Math.floor(meetDiff / (1000 * 60 * 60 * 24))) },
      }));
    };
    calculate();
    const interval = setInterval(calculate, 60000);
    return () => clearInterval(interval);
  }, [timeGoals]);

  const formatTime = (date) => date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });
  const formatDate = (date) => date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' });

  return (
    <div className="central-hub">
      <div className="life-monitor">

        {/* 时间头部 */}
        <div className="time-header">
          <div className="main-time">{formatTime(currentTime)}</div>
          <div className="main-date">{formatDate(currentTime)}</div>
        </div>

        {/* Section 1: 状态胶囊 */}
        <div className="status-capsule">
          <div className="capsule-glass">
            <div className="gif-container">
              <img src={statusConfig.gif} alt={statusConfig.label} className="status-gif" />
              <div className="gif-shade" />
            </div>
            <div className="status-badge" style={{ background: statusConfig.color }}>
              <span className="status-pulse" />
              <span className="status-text">{statusConfig.label}</span>
            </div>
          </div>
        </div>

        {/* Section 2: 进度牌组 */}
        <div className="progress-deck">

          {/* 目标进度 */}
          <div className="deck-card goal-card">
            <div className="card-header">
              <span className="card-icon">🎯</span>
              <span className="card-title">今日专注</span>
              <span className="card-value">6.5 / 8h</span>
            </div>
            <div className="shimmer-progress">
              <div className="progress-bg">
                <div className="progress-fill" style={{ width: '81%' }}>
                  <div className="shimmer-effect" />
                  <div className="glow-particles">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 倒计时并排 */}
          <div className="deck-row">
            <div className="deck-card mini-card">
              <div className="mini-content">
                <span className="mini-icon">💕</span>
                <div className="mini-number">{countdowns.meet.days}</div>
                <div className="mini-label">天后见面</div>
              </div>
            </div>

            <div className="deck-card mini-card">
              <div className="mini-content">
                <span className="mini-icon">💌</span>
                <div className="mini-number">{countdowns.together}</div>
                <div className="mini-label">天相伴</div>
              </div>
            </div>
          </div>
        </div>

        {/* 考研倒计时 */}
        <div className="exam-bar">
          <div className="exam-icon">🎓</div>
          <div className="exam-text">
            <div className="exam-small">距离考研</div>
            <div className="exam-big">{countdowns.exam.days}<span>天</span></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CentralHub;
