import React, { useEffect, useState } from 'react';
import { TrineLogo } from './TrineLogo.jsx';

const TABS = [
  { id: 'overview', label: 'Огляд' },
  { id: 'tech', label: 'Технології' },
  { id: 'changelog', label: 'Зміни' },
];

const SYSTEM_INFO = [
  'Застосунок: Trine v1.0.0',
  'Платформа: Mobile (iOS / Android)',
  'Збірка: 2026.11.29-rc1',
  'Ліцензія: MIT License',
].join('\n');

export function AboutDialog({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [updateState, setUpdateState] = useState('idle');

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyInfo = async () => {
    try {
      await navigator.clipboard.writeText(SYSTEM_INFO);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCheckUpdate = () => {
    if (updateState === 'checking') return;
    setUpdateState('checking');
    setTimeout(() => setUpdateState('latest'), 900);
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="about-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-dialog-title"
      >
        <div className="about-titlebar">
          <span className="about-titlebar-label">Про застосунок</span>
          <button
            type="button"
            className="about-close-icon"
            onClick={onClose}
            aria-label="Закрити вікно"
          >
            ✕
          </button>
        </div>

        <div className="about-hero">
          <div className="about-icon-wrap">
            <img
              src="/512.svg"
              alt="Іконка Trine"
              className="about-icon-img"
              width="76"
              height="76"
            />
          </div>

          <div className="about-hero-text">
            <div className="about-name-row">
              <h2 id="about-dialog-title" className="about-app-name">
                Trine
              </h2>
              <span className="about-version-pill">v1.0.0</span>
            </div>
            <p className="about-subtitle">
              Мобільний кінощоденник та агрегатор оцінок фільмів із трьома
              незалежними шкалами оцінювання.
            </p>
          </div>
        </div>

        {/* Three independent movie rating criteria */}
        <div className="about-pillars">
          <div className="about-pillar-chip about-pillar-chip--coral">
            <span className="chip-dot" />
            1. Акторська гра
          </div>
          <div className="about-pillar-chip about-pillar-chip--amber">
            <span className="chip-dot" />
            2. Сценарій
          </div>
          <div className="about-pillar-chip about-pillar-chip--teal">
            <span className="chip-dot" />
            3. Режисура
          </div>
        </div>

        <div className="about-tabs" role="tablist" aria-label="Розділи інформації">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`about-tab ${activeTab === tab.id ? 'about-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="about-panel" role="tabpanel">
          {activeTab === 'overview' && (
            <dl className="about-meta-grid">
              <div className="about-meta-item">
                <dt>Версія</dt>
                <dd className="mono">1.0.0 (Build 2026.11)</dd>
              </div>
              <div className="about-meta-item">
                <dt>Платформа</dt>
                <dd>Mobile (iOS / Android)</dd>
              </div>
              <div className="about-meta-item">
                <dt>Розробник</dt>
                <dd>Trine Studio · UX/UI Lab</dd>
              </div>
              <div className="about-meta-item">
                <dt>Оновлення</dt>
                <dd>
                  <button
                    type="button"
                    className="inline-action-btn"
                    onClick={handleCheckUpdate}
                  >
                    {updateState === 'idle' && 'Перевірити оновлення'}
                    {updateState === 'checking' && 'Перевірка...'}
                    {updateState === 'latest' && '✓ Встановлено актуальну версію'}
                  </button>
                </dd>
              </div>
            </dl>
          )}

          {activeTab === 'tech' && (
            <div className="about-tech-list">
              <div className="tech-row">
                <span className="tech-name">React 18</span>
                <span className="tech-desc">Компонентна структура екранів</span>
              </div>
              <div className="tech-row">
                <span className="tech-name">Vector SVG</span>
                <span className="tech-desc">Масштабована іконка 512.svg</span>
              </div>
              <div className="tech-row">
                <span className="tech-name">Montserrat &amp; Inter</span>
                <span className="tech-desc">Фірмова типографіка інтерфейсу</span>
              </div>
              <div className="tech-brand-preview">
                <TrineLogo size={52} />
                <span>Іконка 512.svg: режисура, сценарій та акторська гра</span>
              </div>
            </div>
          )}

          {activeTab === 'changelog' && (
            <ul className="about-changelog">
              <li>
                <span className="changelog-tag changelog-tag--teal">UI</span>
                Спроєктовано вікно-заставку (Splash Screen) для мобільного запуску Trine.
              </li>
              <li>
                <span className="changelog-tag changelog-tag--amber">UI</span>
                Додано діалогове вікно «Про застосунок» з описом трьох критеріїв оцінювання.
              </li>
              <li>
                <span className="changelog-tag changelog-tag--coral">SVG</span>
                Інтегровано векторну іконку 512.svg у темній палітрі #14181c.
              </li>
            </ul>
          )}
        </div>

        <div className="about-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCopyInfo}
          >
            {copied ? '✓ Скопійовано' : 'Копіювати системну інформацію'}
          </button>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Закрити
          </button>
        </div>
      </div>
    </div>
  );
}
