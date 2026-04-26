/* Problem section — what business loses without conversation control */
const Problem = () => {
  const stats = [
    { num: "60–80%", label: "посетителей уходят без покупки", note: "И вы не знаете — это продавец или продукт" },
    { num: "3–5×", label: "разрыв конверсии между продавцами", note: "Аналитика сокращает разрыв на 15–20%" },
    { num: "37%", label: "продавцов не делают кросс-продажи", note: "Апсейл даёт +20–40% LTV без контроля" },
    { num: "84%", label: "неверно оценивают возражения", note: "Считают, что дело в цене. На деле — в коммуникации" },
    { num: "45%", label: "годовая текучесть в рознице", note: "Новички выходят на план 5–9 месяцев" },
    { num: "90%", label: "обратной связи теряется", note: "Жалобы и тренды не доходят до руководства" }
  ];
  return (
    <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ maxWidth: 760, marginBottom: 64 }}>
          <span className="eyebrow">Проблема</span>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", marginTop: 24, marginBottom: 20 }}>
            Вы знаете, что продано.<br/>
            <span style={{ color: "var(--muted)" }}>Но не знаете, почему.</span>
          </h2>
          <p style={{ fontSize: 17, color: "var(--muted)", maxWidth: 620 }}>
            Данные о чеках, счётчики трафика, тайные покупатели — всё это покрывает меньше 0,1% разговоров.
            Главный канал решения о покупке — речь продавца — остаётся в слепой зоне.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {stats.map((s, i) => (
            <ProblemTile key={i} {...s} index={i} />
          ))}
        </div>

        {/* Comparison row */}
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div className="card" style={{ padding: 28 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Сейчас</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                "< 0,1% разговоров под контролем",
                "Причины ухода клиентов неизвестны",
                "Обучение общими тренингами",
                "Апсейл никто не контролирует"
              ].map((t, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--ink-2)" }}>
                  <span style={{ color: "var(--muted-2)" }}>—</span> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="card" style={{
            padding: 28,
            background: "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)",
            color: "#fff", borderColor: "transparent"
          }}>
            <div className="mono" style={{ fontSize: 11, color: "rgba(255,255,255,0.85)", letterSpacing: "0.1em", textTransform: "uppercase" }}>С Войсером</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                "100% разговоров записаны и оценены",
                "Каждый отказ классифицирован",
                "Персональные рекомендации по реальным разговорам",
                "Алерты при пропуске обязательных предложений"
              ].map((t, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.95)" }}>
                  <span>✓</span> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemTile = ({ num, label, note, index }) => {
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative", overflow: "hidden",
        padding: "32px 28px",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-lg)",
        transition: "all 0.3s cubic-bezier(.2,.8,.2,1)",
        transform: visible ? `translateY(${hover ? -4 : 0}px)` : "translateY(20px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${index * 60}ms`,
        boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)",
        borderColor: hover ? "var(--accent)" : "var(--border)",
        cursor: "default"
      }}
    >
      {/* Background glow on hover */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(circle at 0% 0%, var(--accent-soft), transparent 60%)",
        opacity: hover ? 1 : 0, transition: "opacity 0.3s",
        pointerEvents: "none"
      }} />
      <div className="mono" style={{
        position: "relative",
        fontSize: 44, fontWeight: 500, letterSpacing: "-0.03em",
        color: hover ? "var(--accent)" : "var(--ink)",
        lineHeight: 1, transition: "color 0.3s"
      }}>{num}</div>
      <div style={{ position: "relative", marginTop: 14, fontSize: 15, fontWeight: 500, color: "var(--ink)" }}>{label}</div>
      <div style={{ position: "relative", marginTop: 6, fontSize: 13, color: "var(--muted)" }}>{note}</div>
    </div>
  );
};

window.Problem = Problem;
