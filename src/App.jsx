import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import ControlPanel from "./components/ControlPanel";
import CurrentResult from "./components/CurrentResult";
import HistoryList from "./components/HistoryList";
import Confetti from "./components/Confetti";

function App() {
  const [totalTickets, setTotalTickets] = useState("");
  const [perDraw, setPerDraw] = useState("");
  const [pool, setPool] = useState([]);
  const [currentDraw, setCurrentDraw] = useState([]);
  const [history, setHistory] = useState([]);
  const [round, setRound] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleGenerateTickets = () => {
    const n = parseInt(totalTickets, 10);
    if (isNaN(n) || n <= 0) {
      alert("전체 표 개수를 올바르게 입력해 주세요.");
      return;
    }
    const newPool = Array.from({ length: n }, (_, i) => i + 1);
    setPool(newPool);
    setHistory([]);
    setCurrentDraw([]);
    setRound(1);
    setShowConfetti(false);
  };

  const handleDraw = () => {
    if (isDrawing) return;

    const count = parseInt(perDraw, 10);
    if (isNaN(count) || count <= 0) {
      alert("한 번에 뽑을 표 개수를 올바르게 입력해 주세요.");
      return;
    }
    if (count > pool.length) {
      alert(`현재 남은 표는 ${pool.length}개입니다. 더 적게 뽑아주세요.`);
      return;
    }

    const available = [...pool];
    const selected = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * available.length);
      selected.push(available[idx]);
      available.splice(idx, 1);
    }
    selected.sort((a, b) => a - b);

    setIsDrawing(true);
    setCurrentDraw([]);
    setShowConfetti(false);

    setTimeout(() => {
      setPool(available);
      setCurrentDraw(selected);
      setHistory((prev) => [{ round, numbers: selected }, ...prev]);
      setRound((prev) => prev + 1);
      setIsDrawing(false);
      if (selected.length > 0) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 8000);
      }
    }, 3000);
  };

  return (
    <div className="app-root">
      {showConfetti && <Confetti />}
      <div className="stars">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="star" />
        ))}
      </div>
      <div className="bg-gradient" />
      <div className="bg-orbit bg-orbit-1" />
      <div className="bg-orbit bg-orbit-2" />

      <main className="draw-card">
        <Header />
        <ControlPanel
          totalTickets={totalTickets}
          setTotalTickets={setTotalTickets}
          perDraw={perDraw}
          setPerDraw={setPerDraw}
          remaining={pool.length}
          handleGenerateTickets={handleGenerateTickets}
          handleDraw={handleDraw}
          isDrawing={isDrawing}
        />
        <CurrentResult isDrawing={isDrawing} currentDraw={currentDraw} />
        <HistoryList history={history} />
      </main>
    </div>
  );
}

export default App;