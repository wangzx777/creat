import React, { useState, useRef, useEffect } from 'react';
import './MemoryGalaxy.css';

function MemoryGalaxy({ memories }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);
  const autoPlayRef = useRef(null);

  // 自动轮播
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % memories.length);
      }, 4000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, memories.length]);

  // 处理点击
  const handleCardClick = (index) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
    // 3秒后恢复自动播放
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  // 计算卡片样式
  const getCardStyle = (index) => {
    const diff = index - activeIndex;
    const normalizedDiff = ((diff % memories.length) + memories.length) % memories.length;
    const adjustedDiff = normalizedDiff > memories.length / 2
      ? normalizedDiff - memories.length
      : normalizedDiff;

    const isActive = index === activeIndex;
    const isHovered = index === hoveredIndex;

    let translateX = adjustedDiff * 60;
    let translateZ = isActive ? 0 : -100 * Math.abs(adjustedDiff);
    let rotateY = adjustedDiff * -5;
    let scale = isActive ? 1 : 0.85;
    let opacity = Math.abs(adjustedDiff) > 2 ? 0 : 1 - Math.abs(adjustedDiff) * 0.2;

    if (isHovered && !isActive) {
      scale = 0.9;
      translateZ += 20;
    }

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: memories.length - Math.abs(adjustedDiff),
      transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
    };
  };

  return (
    <div className="memory-galaxy-container">
      <div className="memory-galaxy-header">
        <div className="header-icon">✨</div>
        <h3>回忆星河</h3>
        <div className="memory-counter">
          {activeIndex + 1} / {memories.length}
        </div>
      </div>

      <div className="galaxy-stage" ref={containerRef}>
        <div className="galaxy-cards-container">
          {memories.map((memory, index) => (
            <div
              key={memory.id}
              className={`memory-card ${index === activeIndex ? 'active' : ''}`}
              style={getCardStyle(index)}
              onClick={() => handleCardClick(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="memory-image-wrapper">
                <img
                  src={memory.url}
                  alt={memory.caption}
                  className="memory-image"
                  loading="lazy"
                />
                <div className="memory-overlay" />
              </div>

              <div className="memory-info">
                <p className="memory-caption">{memory.caption}</p>
                <span className="memory-date">{memory.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* 星点装饰 */}
        <div className="galaxy-stars">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* 导航指示器 */}
      <div className="galaxy-nav">
        {memories.map((_, index) => (
          <button
            key={index}
            className={`nav-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => handleCardClick(index)}
            aria-label={`查看回忆 ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default MemoryGalaxy;