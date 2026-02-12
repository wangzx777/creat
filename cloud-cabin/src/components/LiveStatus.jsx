import React, { useState, useEffect } from 'react';
import './LiveStatus.css';

const STATUS_CONFIG = {
  focus: {
    label: '专注中',
    color: '#A8C5E2',
    icon: '📚',
    bgGradient: 'linear-gradient(135deg, #A8C5E2 0%, #C5D8ED 100%)',
  },
  relax: {
    label: '休息中',
    color: '#C8B8E8',
    icon: '☕',
    bgGradient: 'linear-gradient(135deg, #C8B8E8 0%, #DDD4F0 100%)',
  },
  eat: {
    label: '用餐中',
    color: '#E8B4B8',
    icon: '🍜',
    bgGradient: 'linear-gradient(135deg, #E8B4B8 0%, #F5D5CB 100%)',
  },
  sleep: {
    label: '已入睡',
    color: '#9CA3AF',
    icon: '🌙',
    bgGradient: 'linear-gradient(135deg, #9CA3AF 0%, #D1D5DB 100%)',
  },
};

function LiveStatus({ user }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isHovered, setIsHovered] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  const statusConfig = STATUS_CONFIG[user.status] || STATUS_CONFIG.focus;

  // 更新时间
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 生成闪光效果
  useEffect(() => {
    const generateSparkle = () => {
      const newSparkle = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 2,
      };
      setSparkles(prev => [...prev.slice(-10), newSparkle]);
    };

    const interval = setInterval(generateSparkle, 800);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatDate = (date) => {
    const options = { month: 'long', day: 'numeric', weekday: 'short' };
    return date.toLocaleDateString('zh-CN', options);
  };

  return (
    <div
      className="live-status-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 闪光效果层 */}
      <div className="sparkles-layer">
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              animationDelay: `${sparkle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* 主要内容 */}
      <div className="live-status-content">
        {/* 头部：时间日期 */}
        <div className="status-header">
          <div className="time-display">{formatTime(currentTime)}</div>
          <div className="date-display">{formatDate(currentTime)}</div>
        </div>

        {/* 中间：头像和状态 */}
        <div className="status-center">
          <div
            className={`avatar-container ${isHovered ? 'hovered' : ''}`}
            style={{ '--status-color': statusConfig.color }}
          >
            <div className="avatar-ring" />
            <div className="avatar-glow" />
            <img
              src={user.avatar}
              alt={user.name}
              className="avatar-image"
            />
            <div
              className="status-badge"
              style={{ background: statusConfig.bgGradient }}
            >
              <span className="status-icon">{statusConfig.icon}</span>
              <span className="status-label">{statusConfig.label}</span>
            </div>
          </div>

          {/* 状态气泡 */}
          <div className={`status-bubble ${isHovered ? 'visible' : ''}`}>
            <div className="bubble-content">
              <span className="bubble-text">{user.statusText}</span>
              <div className="bubble-tail" />
            </div>
          </div>
        </div>

        {/* 底部：伴侣信息 */}
        <div className="status-footer">
          <div className="partner-info">
            <div className="partner-indicator" />
            <span className="partner-text">
              与 <strong>{user.partnerName}</strong> 相伴中
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveStatus;