import React, { useEffect, useState } from 'react';
import { TrineLogo } from './TrineLogo.jsx';

const LOADING_STAGES = [
  { threshold: 0, label: 'Завантаження бази фільмів...', accent: '#3cc4b5' },
  { threshold: 35, label: 'Синхронізація щоденника та рецензій...', accent: '#ffc857' },
  { threshold: 70, label: 'Підготовка трьох шкал оцінювання...', accent: '#ff6b57' },
  { threshold: 96, label: 'Готово до перегляду', accent: '#3cc4b5' },
];

export function SplashScreen({ onComplete, durationMs = 3200 }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const nextProgress = Math.round(eased * 100);
      setProgress(nextProgress);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => onComplete?.(), 320);
        }, 280);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [durationMs, onComplete]);

  const currentStage =
    [...LOADING_STAGES].reverse().find((s) => progress >= s.threshold) ??
    LOADING_STAGES[0];

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => onComplete?.(), 240);
  };

  return (
    <div
      className={`splash-overlay ${isExiting ? 'splash-overlay--exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Завантаження мобільного застосунку Trine"
    >
      <div className="splash-window splash-window--mobile">
        <div className="splash-glow splash-glow--teal" aria-hidden="true" />
        <div className="splash-glow splash-glow--amber" aria-hidden="true" />
        <div className="splash-glow splash-glow--coral" aria-hidden="true" />

        <div className="splash-header">
          <span className="splash-badge">v1.0.0 · Mobile</span>
          <button
            type="button"
            className="splash-skip"
            onClick={handleSkip}
            title="Пропустити заставку"
          >
            Пропустити
          </button>
        </div>

        <div className="splash-brand">
          <div className="splash-logo-frame">
            <TrineLogo size={132} animated />
          </div>
          <h1 className="splash-wordmark">Trine</h1>
          <p className="splash-tagline">
            Акторська гра · Сценарій · Режисура
          </p>
        </div>

        <div className="splash-pillars" aria-hidden="true">
          <span className="pillar-dot pillar-dot--coral" />
          <span className="pillar-dot pillar-dot--amber" />
          <span className="pillar-dot pillar-dot--teal" />
        </div>

        <div className="splash-progress-section">
          <div className="splash-status-row">
            <span className="splash-status-text">
              <span
                className="splash-status-indicator"
                style={{ backgroundColor: currentStage.accent }}
              />
              {currentStage.label}
            </span>
            <span className="splash-percent">{progress}%</span>
          </div>

          <div
            className="splash-progress-track"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="splash-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="splash-footer">
          <span>Кінощоденник та агрегатор оцінок</span>
          <span>Build 2026.11</span>
        </div>
      </div>
    </div>
  );
}
