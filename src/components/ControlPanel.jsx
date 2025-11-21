import "./ControlPanel.css";

const ControlPanel = ({
  totalTickets,
  setTotalTickets,
  perDraw,
  setPerDraw,
  remaining,
  handleGenerateTickets,
  handleDraw,
  isDrawing,
}) => {
  const perDrawNum = parseInt(perDraw || "0", 10);

  return (
    <section className="config">
      <div className="field">
        <label>전체 표 개수</label>
        <input
          type="number"
          min="1"
          value={totalTickets}
          onChange={(e) => setTotalTickets(e.target.value)}
          placeholder="예: 70"
          disabled={isDrawing}
        />
        <button onClick={handleGenerateTickets} disabled={isDrawing}>
          표 생성
        </button>
      </div>

      <div className="field">
        <label>한 번에 뽑을 개수</label>
        <input
          type="number"
          min="1"
          value={perDraw}
          onChange={(e) => setPerDraw(e.target.value)}
          placeholder="예: 1"
          disabled={isDrawing}
        />
      </div>

      <div className="status-row">
        <span>남은 표: {remaining}</span>
      </div>

      <button
        className={`draw-button ${isDrawing ? "spinning" : ""}`}
        onClick={handleDraw}
        disabled={
          isDrawing ||
          remaining === 0 ||
          !perDraw ||
          perDrawNum <= 0 ||
          perDrawNum > remaining
        }
      >
        {isDrawing ? "🎲 추첨 중..." : "🎲 랜덤 뽑기!"}
      </button>
    </section>
  );
};

export default ControlPanel;