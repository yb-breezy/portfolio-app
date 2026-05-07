const Header = () => {
  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <div className="accent-bar" />
      <header className="site-header">
        <span className="header-label">Personal / Portfolio</span>
        <span className="site-title">Project Showcase</span>
        <span className="header-label right">{dateLabel}</span>
      </header>
    </>
  );
};

export default Header;