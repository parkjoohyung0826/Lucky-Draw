import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="emoji">🎉</div>
      <h1 className="title">GDG Lucky Draw</h1>
      <p className="subtitle">
        참가 번호를 설정하고, 실시간으로 당첨자를 뽑아보세요!
      </p>
    </header>
  );
};

export default Header;