import React, { useState } from 'react';
import { SplashScreen } from './components/SplashScreen.jsx';
import { AboutDialog } from './components/AboutDialog.jsx';
import { TrineLogo } from './components/TrineLogo.jsx';

const CRITERIA = [
  {
    title: '1. Акторська гра',
    description: 'Оцінка переконливості, харизми та глибини виконання ролей.',
    color: '#ff6b57',
    badge: 'Критерій 1',
  },
  {
    title: '2. Сценарій',
    description: 'Оцінка структури сюжету, діалогів і драматургії стрічки.',
    color: '#ffc857',
    badge: 'Критерій 2',
  },
  {
    title: '3. Режисура',
    description: 'Оцінка візуальної мови, ритму монтажу та постановки.',
    color: '#3cc4b5',
    badge: 'Критерій 3',
  },
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashKey, setSplashKey] = useState(0);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const replaySplash = () => {
    setSplashKey((prev) => prev + 1);
    setShowSplash(true);
  };

  return (
    <div className="app-shell">
      {showSplash && (
        <SplashScreen
          key={splashKey}
          onComplete={() => setShowSplash(false)}
        />
      )}

      <header className="topbar">
        <div className="topbar-brand">
          <img
            src="/512.svg"
            alt="Trine"
            className="topbar-logo"
            width="32"
            height="32"
          />
          <span className="topbar-title">Trine</span>
          <span className="topbar-env">UI-прототип: Splash &amp; About</span>
        </div>

        <nav className="topbar-actions" aria-label="Керування демонстрацією">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={replaySplash}
          >
            Показати заставку
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsAboutOpen(true)}
          >
            Про застосунок
          </button>
        </nav>
      </header>

      <main className="workspace">
        <section className="hero-card">
          <div className="hero-content">
            <span className="hero-eyebrow">UX/UI Інтеграція · React + 512.svg</span>
            <h1>Splash Screen та «Про застосунок» для Trine</h1>
            <p>
              Демонстрація візуального оформлення екрану заставки та діалогового
              вікна «Про застосунок» для мобільного кінощоденника{' '}
              <strong>Trine</strong> з трьома незалежними оцінками фільмів.
            </p>
            <div className="hero-cta">
              <button
                type="button"
                className="btn btn-primary"
                onClick={replaySplash}
              >
                Запустити Splash Screen
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsAboutOpen(true)}
              >
                Відкрити «Про застосунок»
              </button>
            </div>
          </div>

          <div className="hero-logos hero-logos--single">
            <div className="logo-specimen">
              <TrineLogo size={140} />
              <span>512.svg (React SVG)</span>
            </div>
          </div>
        </section>

        <section className="modules-grid" aria-label="Три критерії оцінювання Trine">
          {CRITERIA.map((item) => (
            <article key={item.title} className="module-card">
              <div className="module-card-header">
                <span
                  className="module-indicator"
                  style={{ backgroundColor: item.color }}
                />
                <span className="module-badge" style={{ color: item.color }}>
                  {item.badge}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </section>
      </main>

      <AboutDialog isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}
