import "./Confetti.css";

const Confetti = ({ count = 400 }) => {
  const particles = Array.from({ length: count });

  return (
    <div className="confetti-container">
      {particles.map((_, i) => (
        <div key={i} className="confetti-particle" />
      ))}
    </div>
  );
};

export default Confetti;