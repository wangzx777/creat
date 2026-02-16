import React, { useState, useEffect, useRef } from 'react';
import './MemoryGalaxy.css';

// 生成60张照片数据
const generateMemories = () => {
  const captions = [
    '第一次见面', '一起看海', '你的生日', '视频通话', '第一次旅行',
    '雨天约会', '深夜聊天', '分享音乐', '一起学习', '牵手散步',
    '看电影', '吃冰淇淋', '逛书店', '公园野餐', '看日落',
    '星空下', '海边漫步', '咖啡馆', '购物时光', '做饭时光',
    '打游戏', '运动健身', '听音乐会', '放风筝', '赏樱花',
    '堆雪人', '过圣诞节', '跨年倒数', '情人节', '周年纪念'
  ];

  const moods = ['happy', 'peaceful', 'excited', 'romantic', 'adventurous'];

  return Array.from({ length: 60 }, (_, i) => ({
    id: i + 1,
    url: `https://picsum.photos/400/300?random=${i + 1}`,
    caption: captions[i % captions.length],
    date: `2024.${String((i % 12) + 1).padStart(2, '0')}.${String((i % 28) + 1).padStart(2, '0')}`,
    mood: moods[i % moods.length]
  }));
};

const ALL_MEMORIES = generateMemories();

// 将照片分配到3行
const ROW_1_MEMORIES = ALL_MEMORIES.filter((_, i) => i % 3 === 0); // 顶层 - 慢
const ROW_2_MEMORIES = ALL_MEMORIES.filter((_, i) => i % 3 === 1); // 中层 - 中
const ROW_3_MEMORIES = ALL_MEMORIES.filter((_, i) => i % 3 === 2); // 底层 - 快

function MemoryGalaxy() {
  const [isPaused, setIsPaused] = useState(false);
  const [flippedCard, setFlippedCard] = useState(null);
  const containerRef = useRef(null);

  // 悬停时暂停
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => {
    setIsPaused(false);
    setFlippedCard(null);
  };

  // 点击翻转
  const handleCardClick = (id) => {
    setFlippedCard(flippedCard === id ? null : id);
  };

  // 渲染单行
  const renderRow = (memories, rowClass, duration) => {
    // 复制数组以实现无缝循环
    const duplicatedMemories = [...memories, ...memories];

    return (
      <div
        className={`memory-row ${rowClass} ${isPaused ? 'paused' : ''}`}
        style={{ '--scroll-duration': duration }}
      >
        <div className="row-track">
          {duplicatedMemories.map((memory, idx) => (
            <div
              key={`${memory.id}-${idx}`}
              className={`memory-card ${flippedCard === memory.id ? 'flipped' : ''}`}
              onClick={() => handleCardClick(memory.id)}
            >
              {/* 正面 - 照片 */}
              <div className="card-face card-front">
                <img src={memory.url} alt={memory.caption} loading="lazy" />
                <div className="card-overlay">
                  <span className="card-mood">{memory.mood === 'happy' ? '😊' : memory.mood === 'romantic' ? '💕' : memory.mood === 'excited' ? '🎉' : '🌸'}</span>
                </div>
              </div>

              {/* 背面 - 详情 */}
              <div className="card-face card-back">
                <div className="back-content">
                  <span className="back-date">{memory.date}</span>
                  <p className="back-caption">"{memory.caption}"</p>
                  <button className="play-audio-btn" onClick={(e) => { e.stopPropagation(); }}>
                    <span className="wave-icon">〰️</span>
                    <span>播放回忆</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="memory-galaxy" ref={containerRef}>
      {/* 背景粒子 */}
      <div className="galaxy-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* 三行视差滚动照片墙 */}
      <div
        className="parallax-stream"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* 顶层 - 慢速 - 背景深度 */}
        {renderRow(ROW_1_MEMORIES, 'row-top', '45s')}

        {/* 中层 - 中速 - 主焦点 */}
        {renderRow(ROW_2_MEMORIES, 'row-middle', '30s')}

        {/* 底层 - 快速 - 前景深度 */}
        {renderRow(ROW_3_MEMORIES, 'row-bottom', '20s')}
      </div>

      {/* 悬停提示 */}
      <div className={`hover-hint ${isPaused ? 'visible' : ''}`}>
        <span>✨ 悬停查看回忆</span>
      </div>
    </div>
  );
}

export default MemoryGalaxy;
