import { useState, useEffect } from 'react';
import { Timer } from './components/Timer';
import { NeonBackground } from './components/NeonBackground';
import { BubblesGame } from './components/BubblesGame';
import { BonusItem } from './components/BonusItem';
import { MouseGlow } from './components/MouseGlow';
import { AutoPlayMusic } from './components/AutoPlayMusic';
import { ShareButton } from './components/ShareButton';
import { useCountdown } from './hooks/useCountdown';
import './App.css';

function App() {
  const targetDate = '2026-03-02T22:30:00';
  const { totalSeconds, days, hours, minutes, seconds, isPartyTime } =
    useCountdown(targetDate);

  const headerCountdown = isPartyTime
    ? 'PARTY TIME'
    : `${days}D ${String(hours).padStart(2, '0')}H ${String(minutes).padStart(
        2,
        '0'
      )}M ${String(seconds).padStart(2, '0')}S`;

  const [score, setScore] = useState(0);
  const [purimMode, setPurimMode] = useState(false);
  const [showBonusScore, setShowBonusScore] = useState(false);

  // Calculate urgency (0-1) based on time remaining
  const urgency = totalSeconds > 0 ? Math.max(0, 1 - totalSeconds / (7 * 24 * 60 * 60)) : 1;
  const intensity = purimMode ? 2 : 1 + urgency * 0.5;

  const handleBubblePop = () => {
    setScore((prev) => prev + 1);
  };

  const handleBonusCollect = () => {
    setScore((prev) => prev + 10);
    setShowBonusScore(true);
    setTimeout(() => setShowBonusScore(false), 1000);
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      // Could disable some animations here if needed
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPurimMode((prev) => !prev);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <NeonBackground intensity={intensity} purimMode={purimMode} />
      <MouseGlow />
      <BubblesGame onPop={handleBubblePop} purimMode={purimMode} />
      <BonusItem onCollect={handleBonusCollect} purimMode={purimMode} />
      <AutoPlayMusic purimMode={purimMode} />

      {showBonusScore && (
        <div className="bonus-popup">
          +10! 🔺
        </div>
      )}

      <div className="content-wrapper">
        <header className="header">
          <h1 className="main-title">
            EITAN PURIM PARTY
            <br />
            <span className="date-big">{headerCountdown}</span>
          </h1>
          <p className="subtitle"><span className="day-name">MONDAY</span> March 2, 2026 — 22:30</p>
          <p className="location">הראשונים 12, סביון</p>
        </header>

        <main className="main-content">
          <Timer />
        </main>

        <footer className="footer">
          <div className="footer-item score-display">
            <span className="score-label">Score:&nbsp;</span>
            <span className="score-value">{score}</span>
          </div>

          <div className="footer-item share-item">
            <ShareButton />
          </div>

          <div className="footer-item buy-item">
            <a
              className="buy-button"
              href="https://artax.events/event/מסיבת-פורים-שכבת-איתן-abb5c9"
              target="_blank"
              rel="noreferrer"
            >
              Buy Tickets
            </a>
          </div>

        </footer>
      </div>
    </div>
  );
}

export default App;
