/* Top navigation */
const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      backdropFilter: "blur(14px)",
      background: scrolled ? "color-mix(in oklab, var(--bg) 78%, transparent)" : "transparent",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "all 0.2s ease"
    }}>
      <div className="container" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 68
      }}>
        <a href="#top" style={{ textDecoration: "none", color: "var(--ink)" }}>
          <VoicerLogo size={20} />
        </a>
        <nav style={{ display: "flex", gap: 28, fontSize: 14, color: "var(--ink-2)" }}>
          <a href="#product" style={navLinkStyle}>Продукт</a>
          <a href="#analysis" style={navLinkStyle}>Как работает</a>
          <a href="#calculator" style={navLinkStyle}>Эффект</a>
        </nav>
        {/* login removed */}
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a href="#demo" className="btn btn-primary" style={{ fontSize: 13, padding: "8px 16px" }}>
            Запросить демо
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 6h6m0 0L6 3m3 3L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </a>
        </div>
      </div>
    </header>
  );
};
const navLinkStyle = {
  textDecoration: "none", color: "inherit", transition: "color 0.15s",
  fontWeight: 450
};

window.Nav = Nav;
