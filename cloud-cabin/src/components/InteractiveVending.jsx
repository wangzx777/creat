import React, { useState, useEffect } from 'react';
import './InteractiveVending.css';

const VOUCHER_ICONS = {
  'bubble-tea': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 8h-1V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v3H7a2 2 0 00-2 2v7a2 2 0 002 2h10a2 2 0 002-2v-7a2 2 0 00-2-2z" />
      <path d="M12 5v15" />
    </svg>
  ),
  'call': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  ),
  'movie': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M7 4v16M17 4v16M3 8h4M17 8h4M3 12h18M3 16h4M17 16h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
    </svg>
  ),
  'hug': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
};

function InteractiveVending({ vouchers }) {
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [animatingVoucher, setAnimatingVoucher] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [usedVouchers, setUsedVouchers] = useState([]);

  const handleVoucherClick = (voucher) => {
    if (usedVouchers.includes(voucher.id)) return;

    setAnimatingVoucher(voucher.id);
    setSelectedVoucher(voucher);

    setTimeout(() => {
      setShowModal(true);
      setAnimatingVoucher(null);
    }, 400);
  };

  const handleUseVoucher = () => {
    if (selectedVoucher) {
      setUsedVouchers([...usedVouchers, selectedVoucher.id]);
    }
    setShowModal(false);
    setSelectedVoucher(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedVoucher(null);
  };

  return (
    <div className="interactive-vending-container">
      <div className="vending-header">
        <div className="header-icon">🎁</div>
        <h3>兑换小店</h3>
        <div className="vending-subtitle">挑选一份心意</div>
      </div>

      <div className="vending-grid">
        {vouchers.map((voucher, index) => {
          const isUsed = usedVouchers.includes(voucher.id);
          const isAnimating = animatingVoucher === voucher.id;

          return (
            <div
              key={voucher.id}
              className={`voucher-card ${isUsed ? 'used' : ''} ${isAnimating ? 'animating' : ''}`}
              style={{
                background: `linear-gradient(135deg, ${voucher.color}20 0%, ${voucher.color}40 100%)`,
                borderColor: `${voucher.color}60`,
                animationDelay: `${index * 100}ms`,
              }}
              onClick={() => handleVoucherClick(voucher)}
            >
              <div className="voucher-icon-wrapper">
                <div
                  className="voucher-icon"
                  style={{ color: voucher.color }}
                >
                  {VOUCHER_ICONS[voucher.id] || <span>🎫</span>}
                </div>
              </div>

              <div className="voucher-info">
                <h4 className="voucher-name">{voucher.name}</h4>
                <p className="voucher-description">{voucher.description}</p>
              </div>

              {isUsed && (
                <div className="voucher-used-badge">
                  <span>已使用</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 使用确认弹窗 */}
      {showModal && selectedVoucher && (
        <div className="voucher-modal-overlay" onClick={handleCloseModal}>
          <div className="voucher-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div
                className="modal-icon"
                style={{ color: selectedVoucher.color }}
              >
                {VOUCHER_ICONS[selectedVoucher.id] || <span>🎫</span>}
              </div>
              <h3>{selectedVoucher.name}</h3>
            </div>

            <div className="modal-body">
              <p className="modal-description">{selectedVoucher.description}</p>
              <div className="modal-message">
                <span className="message-icon">💌</span>
                <p>确定要使用这张券吗？<br />使用后对方将收到通知。</p>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="btn-cancel"
                onClick={handleCloseModal}
              >
                取消
              </button>
              <button
                className="btn-confirm"
                onClick={handleUseVoucher}
                style={{
                  background: `linear-gradient(135deg, ${selectedVoucher.color} 0%, ${selectedVoucher.color}dd 100%)`,
                }}
              >
                确认使用
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InteractiveVending;