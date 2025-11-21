import React, { useState, useEffect } from "react";
import "./CurrentResult.css";

const CurrentResult = ({ isDrawing, currentDraw }) => {
  const [shufflingNumber, setShufflingNumber] = useState(null);
  const [revealedDraw, setRevealedDraw] = useState([]);

  useEffect(() => {
    let shuffleInterval;
    if (isDrawing) {
      setRevealedDraw([]);
      shuffleInterval = setInterval(() => {
        setShufflingNumber(Math.floor(Math.random() * 99) + 1);
      }, 50);
    } else {
      setShufflingNumber(null);
    }
    return () => clearInterval(shuffleInterval);
  }, [isDrawing]);

  useEffect(() => {
    if (isDrawing) {
      return;
    }

    let revealTimeout;
    if (currentDraw.length > 0 && revealedDraw.length < currentDraw.length) {
      revealTimeout = setTimeout(() => {
        setRevealedDraw(currentDraw.slice(0, revealedDraw.length + 1));
      }, 300);
    }
    return () => clearTimeout(revealTimeout);
  }, [isDrawing, currentDraw, revealedDraw]);


  return (
    <section
      className={
        "current-draw-section " + (isDrawing ? "drawing" : "revealed")
      }
    >
      <h2>이번에 뽑힌 번호</h2>
      <div className="ticket-row">
        {isDrawing && shufflingNumber !== null && (
          <div className="ticket-ball shuffling">
            <span className="ticket-number">{shufflingNumber}</span>
            <span className="ticket-glow" />
          </div>
        )}
        {/* Placeholder when no numbers have been revealed yet */}
        {!isDrawing && currentDraw.length === 0 && revealedDraw.length === 0 &&(
          <div className="placeholder-text">
            아직 뽑힌 번호가 없습니다. 시작해 볼까요?
          </div>
        )}
        {/* Render the revealed balls */}
        {revealedDraw.map((n) => (
            <div key={n} className="ticket-ball">
              <span className="ticket-number">{n}</span>
              <span className="ticket-glow" />
            </div>
          ))}
      </div>
    </section>
  );
};

export default CurrentResult;