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

// 电池电量对应的颜色和图标
const BATTERY_CONFIG = {
  high: { color: '#10B981', icon: '🔋' },    // 70-100
  medium: { color: '#F59E0B', icon: '🔋' }, // 30-69
  low: { color: '#EF4444', icon: '🪫' },     // 0-29
};

function CentralHub({ user, timeGoals }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [countdowns, setCountdowns] = useState({
    exam: { days: 0 },
    meet: { days: 0 },
    together: 365
  });

  const statusConfig = STATUS_CONFIG[user.status] || STATUS_CONFIG.focus;

  // 获取电池配置
  const getBatteryConfig = (level) => {
    if (level >= 70) return BATTERY_CONFIG.high;
    if (level >= 30) return BATTERY_CONFIG.medium;
    return BATTERY_CONFIG.low;
  };

  const batteryConfig = getBatteryConfig(user.batteryLevel);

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
  const formatShortDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  // 计算进度百分比（假设考研准备周期为365天，见面周期为180天）
  const calculateProgress = (days, totalDays) => {
    const progress = ((totalDays - days) / totalDays) * 100;
    return Math.max(0, Math.min(100, progress));
  };

  const examProgress = calculateProgress(countdowns.exam.days, 365);
  const meetProgress = calculateProgress(countdowns.meet.days, 180);

  return (
    <div className="central-hub">
      <div className="life-monitor">

        {/* 时间头部 */}
        <div className="time-header">
          <div className="main-time">{formatTime(currentTime)}</div>
          <div className="main-date">{formatDate(currentTime)}</div>
        </div>

        {/* Section 1: 状态胶囊 + 电池 */}
        <div className="status-section">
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

          {/* 电池组件 */}
          <div className="battery-card">
            <div className="battery-header">
              <span className="battery-icon">{batteryConfig.icon}</span>
              <span className="battery-label">精力值</span>
            </div>
            <div className="battery-display">
              <div className="battery-bar">
                <div
                  className="battery-fill"
                  style={{
                    width: `${user.batteryLevel}%`,
                    backgroundColor: batteryConfig.color
                  }}
                />
              </div>
              <span className="battery-percent">{user.batteryLevel}%</span>
            </div>
          </div>
        </div>

        {/* Section 2: 倒计时牌组 */}
        <div className="countdown-section">
          {/* 见面和考研倒计时并排 */}
          <div className="countdown-row">
            {/* 见面倒计时 */}
            <div className="countdown-card meet-card">
              <div className="countdown-header">
                <span className="countdown-icon">💕</span>
                <span className="countdown-label">见面</span>
              </div>
              <div className="countdown-main">
                <span className="countdown-number">{countdowns.meet.days}</span>
                <span className="countdown-unit">天</span>
              </div>
              <div className="countdown-date">{formatShortDate(timeGoals.meetDate)}</div>
              {/* 见面进度条 */}
              <div className="date-progress">
                <div className="date-progress-bg">
                  <div className="date-progress-fill" style={{ width: `${meetProgress}%` }} />
                </div>
              </div>
            </div>

            {/* 考研倒计时 */}
            <div className="countdown-card exam-card">
              <div className="countdown-header">
                <span className="countdown-icon">🎓</span>
                <span className="countdown-label">考研</span>
              </div>
              <div className="countdown-main">
                <span className="countdown-number">{countdowns.exam.days}</span>
                <span className="countdown-unit">天</span>
              </div>
              <div className="countdown-date">{formatShortDate(timeGoals.examDate)}</div>
              {/* 考研进度条 */}
              <div className="date-progress">
                <div className="date-progress-bg">
                  <div className="date-progress-fill exam-fill" style={{ width: `${examProgress}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* 相伴天数 - 单独一行 */}
          <div className="together-card">
            <div className="together-content">
              <span className="together-icon">💌</span>
              <div className="together-info">
                <span className="together-number">{countdowns.together}</span>
                <span className="together-unit">天相伴</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CentralHub;
