import React, { useState, useEffect } from 'react';
import './TimeGoal.css';

function TimeGoal({ goals }) {
  const [countdowns, setCountdowns] = useState({
    exam: { days: 0, hours: 0, minutes: 0, seconds: 0 },
    meet: { days: 0, hours: 0, minutes: 0, seconds: 0 },
  });
  const [dailyProgress, setDailyProgress] = useState(0);

  // 计算倒计时
  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const examDate = new Date(goals.examDate);
      const meetDate = new Date(goals.meetDate);

      const calculateTimeLeft = (targetDate) => {
        const diff = targetDate - now;
        if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

        return {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        };
      };

      setCountdowns({
        exam: calculateTimeLeft(examDate),
        meet: calculateTimeLeft(meetDate),
      });
    };

    calculateCountdown();
    const timer = setInterval(calculateCountdown, 1000);
    return () => clearInterval(timer);
  }, [goals.examDate, goals.meetDate]);

  // 每日进度动画
  useEffect(() => {
    const targetProgress = (goals.dailyProgress / goals.dailyGoal) * 100;
    const duration = 1500;
    const steps = 60;
    const increment = targetProgress / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetProgress) {
        setDailyProgress(targetProgress);
        clearInterval(timer);
      } else {
        setDailyProgress(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [goals.dailyGoal, goals.dailyProgress]);

  const formatNumber = (num) => String(num).padStart(2, '0');

  return (
    <div className="time-goal-container">
      <div className="time-goal-header">
        <div className="header-icon">⏰</div>
        <h3>时间 & 目标</h3>
      </div>

      <div className="countdowns-grid">
        {/* 考研倒计时 */}
        <div className="countdown-card exam-card">
          <div className="countdown-icon">🎯</div>
          <div className="countdown-label">考研倒计时</div>
          <div className="countdown-value">
            <span className="count-number">{countdowns.exam.days}</span>
            <span className="count-unit">天</span>
          </div>
          <div className="countdown-detail">
            {formatNumber(countdowns.exam.hours)}:{formatNumber(countdowns.exam.minutes)}:{formatNumber(countdowns.exam.seconds)}
          </div>
        </div>

        {/* 见面倒计时 */}
        <div className="countdown-card meet-card">
          <div className="countdown-icon">💕</div>
          <div className="countdown-label">见面倒计时</div>
          <div className="countdown-value">
            <span className="count-number">{countdowns.meet.days}</span>
            <span className="count-unit">天</span>
          </div>
          <div className="countdown-detail">
            {formatNumber(countdowns.meet.hours)}:{formatNumber(countdowns.meet.minutes)}:{formatNumber(countdowns.meet.seconds)}
          </div>
        </div>
      </div>

      {/* 每日目标进度 */}
      <div className="daily-goal-section">
        <div className="daily-goal-header">
          <span className="daily-icon">📅</span>
          <span className="daily-label">今日目标</span>
          <span className="daily-value">
            {goals.dailyProgress}/{goals.dailyGoal} 小时
          </span>
        </div>

        <div className="progress-container">
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${Math.min(dailyProgress, 100)}%` }}
            >
              <div className="progress-shimmer" />
            </div>
          </div>

          <div className="progress-markers">
            <div className="marker" style={{ left: '0%' }}>
              <span>0h</span>
            </div>
            <div className="marker" style={{ left: '50%' }}>
              <span>4h</span>
            </div>
            <div className="marker" style={{ left: '100%' }}>
              <span>8h</span>
            </div>
          </div>
        </div>

        <div className="daily-motivation">
          <span className="motivation-icon">✨</span>
          <span className="motivation-text">
            {dailyProgress >= 100
              ? '太棒了！今日目标已完成 🎉'
              : dailyProgress >= 50
              ? '加油，已经完成一半了！'
              : '新的一天，新的开始！'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default TimeGoal;