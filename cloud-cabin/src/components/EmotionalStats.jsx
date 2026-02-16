import React, { useState, useEffect } from 'react';
import './EmotionalStats.css';

const DAILY_NOTES = [
  { mood: '🌸', text: '今天完成了一个重要项目，心情超级棒！', date: '2024.2.15' },
  { mood: '🌙', text: '晚安，期待明天的见面~', date: '2024.2.14' },
  { mood: '☕', text: '一杯咖啡，一个美好的早晨。', date: '2024.2.13' },
];

function EmotionalStats({ data }) {
  const [animatedValues, setAnimatedValues] = useState({
    weekly: 0,
    trend: 0,
  });
  const [heartbeatActive, setHeartbeatActive] = useState(true);
  const [hoveredMood, setHoveredMood] = useState(null);
  const [currentNoteIndex, setCurrentNoteIndex] = useState(0);

  const currentNote = DAILY_NOTES[currentNoteIndex];

  // 动画数字
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues({
        weekly: Math.round(data.weeklyCompanion * easeProgress),
        trend: Math.round(parseInt(data.trend) * easeProgress),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [data.weeklyCompanion, data.trend]);

  // 每日便签轮播
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNoteIndex(prev => (prev + 1) % DAILY_NOTES.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // 计算心情曲线路径
  const calculateMoodPath = () => {
    const width = 280;
    const height = 80;
    const padding = 10;

    const points = data.moodHistory.map((mood, index) => ({
      x: padding + (index / (data.moodHistory.length - 1)) * (width - padding * 2),
      y: height - padding - (mood.value / 10) * (height - padding * 2),
    }));

    // 使用贝塞尔曲线创建平滑路径
    let path = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];
      const midX = (current.x + next.x) / 2;

      path += ` Q ${current.x} ${current.y} ${midX} ${(current.y + next.y) / 2}`;
    }

    path += ` L ${points[points.length - 1].x} ${points[points.length - 1].y}`;

    return path;
  };

  return (
    <div className="emotional-stats">
      {/* 头部 */}
      <div className="stats-header">
        <div className="header-title">
          <span className="header-icon">💝</span>
          <h4>情感空间</h4>
        </div>
      </div>

      <div className="stats-content">
        {/* 每日便签 - 移动到情感空间 */}
        <div className="daily-note-section">
          <div className="note-paper-compact">
            <div className="note-tape-compact" />
            <div className="note-inner-compact">
              <div className="note-header-compact">
                <span className="note-mood-compact">{currentNote.mood}</span>
                <span className="note-date-compact">{currentNote.date}</span>
              </div>
              <p className="note-text-compact">{currentNote.text}</p>
            </div>
          </div>
        </div>

        {/* 心情曲线 */}
        <div className="mood-curve-section">
          <div className="section-label">
            <span>本周心情</span>
            <span className="current-mood">{data.moodHistory[data.moodHistory.length - 1]?.label}</span>
          </div>

          <div className="curve-container">
            <svg viewBox="0 0 280 100" className="mood-svg">
              <defs>
                <linearGradient id="moodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E8B4B8" />
                  <stop offset="50%" stopColor="#A8C5E2" />
                  <stop offset="100%" stopColor="#C8B8E8" />
                </linearGradient>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(232, 180, 184, 0.3)" />
                  <stop offset="100%" stopColor="rgba(232, 180, 184, 0)" />
                </linearGradient>
              </defs>

              {/* 区域填充 */}
              <path
                d={`${calculateMoodPath()} L 270 100 L 10 100 Z`}
                fill="url(#areaGradient)"
              />

              {/* 主曲线 */}
              <path
                d={calculateMoodPath()}
                fill="none"
                stroke="url(#moodGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                className="curve-line"
              />

              {/* 数据点 */}
              {data.moodHistory.map((mood, index) => {
                const x = 10 + (index / (data.moodHistory.length - 1)) * 260;
                const y = 90 - (mood.value / 10) * 80;
                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r={hoveredMood === index ? 6 : 4}
                    fill="white"
                    stroke="#E8B4B8"
                    strokeWidth="2"
                    className="mood-point"
                    onMouseEnter={() => setHoveredMood(index)}
                    onMouseLeave={() => setHoveredMood(null)}
                    style={{ cursor: 'pointer' }}
                  />
                );
              })}
            </svg>

            {/* 星期标签 */}
            <div className="week-labels">
              {data.moodHistory.map((mood, index) => (
                <span
                  key={index}
                  className={`week-label ${hoveredMood === index ? 'active' : ''}`}
                  onMouseEnter={() => setHoveredMood(index)}
                  onMouseLeave={() => setHoveredMood(null)}
                >
                  {mood.day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 统计数据网格 */}
        <div className="stats-grid">
          {/* 本周陪伴 */}
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">⏰</span>
              <span className="stat-label">本周陪伴</span>
            </div>
            <div className="stat-value">
              <span className="stat-number">{animatedValues.weekly}</span>
              <span className="stat-unit">小时</span>
            </div>
            <div className="stat-trend">
              <span className="trend-up">↑ {animatedValues.trend}%</span>
              <span> 比上周</span>
            </div>
          </div>

          {/* 心跳同步 */}
          <div className="stat-card heartbeat-card">
            <div className="stat-header">
              <span className="stat-icon">💓</span>
              <span className="stat-label">心跳同步</span>
            </div>
            <div className="heartbeat-container">
              <div className={`heart ${heartbeatActive ? 'beating' : ''}`}>
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <div className="heartbeat-line">
                {heartbeatActive && (
                  <>
                    <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                      <path
                        d="M0 10 L20 10 L25 2 L35 18 L40 10 L60 10 L65 2 L75 18 L80 10 L100 10"
                        fill="none"
                        stroke="#E8B4B8"
                        strokeWidth="1.5"
                        className="ecg-line"
                      />
                    </svg>
                    <span className="sync-pulse" />
                  </>
                )}
              </div>
            </div>
            <div className="sync-info">
              <span>上次同步: {data.heartbeatSync.lastSync}</span>
              <span>已同步 {data.heartbeatSync.syncCount} 次</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmotionalStats;
