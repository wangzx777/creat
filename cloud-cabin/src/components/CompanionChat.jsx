import React, { useState, useRef, useEffect } from 'react';
import './CompanionChat.css';

const SUGGESTED_QUESTIONS = [
  '今天过得怎么样？',
  '想我了么？',
  '有什么想聊的？',
  '给我讲个故事吧',
];

const MOCK_RESPONSES = [
  '今天也是想你的一天呢～',
  '我在云端小屋等你好久了！',
  '无论多远，我们都在一起。',
  '你的努力我都看得见，加油！',
  '想听听你今天的趣事～',
];

function CompanionChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: '嗨！我是你的云端陪伴助手。有什么想聊的吗？',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // 滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 打开时聚焦输入框
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // 模拟收到新消息提醒
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setHasNewMessage(true);
      }
    }, 30000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // 模拟 AI 回复
    setTimeout(() => {
      const randomResponse = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: randomResponse,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestedClick = (question) => {
    setInputValue(question);
    inputRef.current?.focus();
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      {/* 悬浮按钮 */}
      <button
        className={`companion-chat-float ${hasNewMessage ? 'has-new' : ''}`}
        onClick={() => {
          setIsOpen(!isOpen);
          setHasNewMessage(false);
        }}
        aria-label={isOpen ? '关闭聊天' : '打开聊天'}
      >
        <div className="float-icon">
          {isOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          )}
        </div>

        {!isOpen && hasNewMessage && (
          <span className="new-message-badge" />
        )}
      </button>

      {/* 聊天窗口 */}
      <div className={`companion-chat-window ${isOpen ? 'open' : ''}`}>
        {/* 窗口头部 */}
        <div className="chat-header">
          <div className="chat-avatar">
            <img
              src="https://api.dicebear.com/7.x/bottts/svg?seed=cloud-cabin&backgroundColor=C7D2FE"
              alt="AI Assistant"
            />
            <span className="online-indicator" />
          </div>
          <div className="chat-info">
            <h4>云端小助手</h4>
            <span>随时在线</span>
          </div>
          <button
            className="chat-close"
            onClick={() => setIsOpen(false)}
            aria-label="关闭"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 消息区域 */}
        <div className="chat-messages">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`message ${message.type} ${index === messages.length - 1 ? 'last' : ''}`}
            >
              <div className="message-avatar">
                {message.type === 'ai' ? (
                  <img
                    src="https://api.dicebear.com/7.x/bottts/svg?seed=cloud-cabin&backgroundColor=C7D2FE"
                    alt="AI"
                  />
                ) : (
                  <img
                    src="https://api.dicebear.com/7.x/pixel-art/svg?seed=user&backgroundColor=b6e3f4"
                    alt="You"
                  />
                )}
              </div>
              <div className="message-content">
                <div className="message-bubble">
                  <p>{message.content}</p>
                </div>
                <span className="message-time">{formatTime(message.timestamp)}</span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="message ai typing">
              <div className="message-avatar">
                <img
                  src="https://api.dicebear.com/7.x/bottts/svg?seed=cloud-cabin&backgroundColor=C7D2FE"
                  alt="AI"
                />
              </div>
              <div className="message-content">
                <div className="message-bubble typing-bubble">
                  <div className="typing-indicator">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 建议问题 */}
        <div className="chat-suggestions">
          {SUGGESTED_QUESTIONS.map((question, index) => (
            <button
              key={index}
              className="suggestion-btn"
              onClick={() => handleSuggestedClick(question)}
            >
              {question}
            </button>
          ))}
        </div>

        {/* 输入区域 */}
        <div className="chat-input-area">
          <div className="input-wrapper">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入消息..."
              disabled={isTyping}
            />
            <button
              className={`send-btn ${inputValue.trim() ? 'active' : ''}`}
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function formatTime(date) {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default CompanionChat;