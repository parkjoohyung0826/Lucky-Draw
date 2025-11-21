import "./HistoryList.css";

const HistoryList = ({ history }) => {
  return (
    <section className="history">
      <h3>지난 추첨 기록</h3>
      {history.length === 0 && (
        <p className="placeholder-text">아직 기록이 없습니다.</p>
      )}
      {history.map((item) => (
        <div key={item.round} className="history-item">
          <span className="round-label">{item.round} 라운드</span>
          <span className="round-numbers">{item.numbers.join(", ")}</span>
        </div>
      ))}
    </section>
  );
};

export default HistoryList;