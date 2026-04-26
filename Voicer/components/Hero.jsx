/* Hero — main variant: large headline + animated waveform + live transcript */
const Waveform = ({ height = 140, bars = 96 }) => {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    let raf;
    const tick = () => {
      setT(performance.now() / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: 3, height, width: "100%"
    }}>
      {Array.from({ length: bars }).map((_, i) => {
        const phase = i / bars;
        const a = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.4);
        const b = 0.4 + 0.6 * Math.sin(t * 0.8 + i * 0.18 + 1.2);
        const env = Math.sin(phase * Math.PI);
        const h = Math.max(4, height * 0.85 * env * (0.35 + 0.65 * a * b));
        const isAccent = i > bars * 0.42 && i < bars * 0.58;
        return (
          <span key={i} style={{
            width: 2, height: h, borderRadius: 2,
            background: isAccent ? "var(--accent)" : "var(--ink-2)",
            opacity: isAccent ? 1 : 0.55,
            transition: "height 80ms linear"
          }} />
        );
      })}
    </div>
  );
};

const TranscriptPills = () => {
  const items = [
    { who: "Продавец", text: "Здравствуйте, чем могу помочь?", tag: "Приветствие", ok: true },
    { who: "Клиент", text: "Мне кажется, это будет дорого…", tag: "Возражение: цена", ok: null },
    { who: "Продавец", text: "Расскажу, что входит в гарантию", tag: "Работа с возражением", ok: true },
    { who: "AI", text: "Возражение закрыто · Апсейл предложен", tag: "Итог", ok: true }
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {items.map((it, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "10px 14px",
          background: it.who === "AI" ? "var(--accent-soft)" : "var(--surface)",
          border: `1px solid ${it.who === "AI" ? "transparent" : "var(--border)"}`,
          borderRadius: 10,
          fontSize: 13,
          animation: `slide-in 0.5s ease ${i * 0.15}s both`
        }}>
          <span className="mono" style={{
            fontSize: 10, color: "var(--muted)", textTransform: "uppercase",
            letterSpacing: "0.1em", minWidth: 64
          }}>{it.who}</span>
          <span style={{ flex: 1, color: "var(--ink-2)" }}>{it.text}</span>
          <span style={{
            fontSize: 11, fontFamily: "var(--font-mono)",
            color: it.who === "AI" ? "var(--accent-ink)" : "var(--muted)",
            background: it.who === "AI" ? "transparent" : "var(--bg-2)",
            padding: "3px 8px", borderRadius: 6
          }}>{it.tag}</span>
        </div>
      ))}
    </div>
  );
};

const Hero = () => {
  return (
    <section id="top" style={{ position: "relative", overflow: "hidden", paddingTop: 80, paddingBottom: 100 }}>
      {/* Subtle grid backdrop */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
        backgroundSize: "32px 32px",
        maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 80%)",
        opacity: 0.5
      }} />
      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <span className="chip">
            <span className="live-dot" />
            <span style={{ color: "var(--ink-2)" }}>Речевая аналитика для офлайн-розницы</span>
          </span>
        </div>

        <h1 style={{
          textAlign: "center", fontSize: "clamp(48px, 7vw, 96px)",
          letterSpacing: "-0.04em", maxWidth: 1100, margin: "0 auto 20px",
          textWrap: "balance"
        }}>
          Каждый разговор<br/>
          с клиентом — <span style={{ color: "var(--accent)" }}>на виду</span>
        </h1>

        <p style={{
          textAlign: "center", fontSize: 19, color: "var(--muted)",
          maxWidth: 620, margin: "0 auto 36px", textWrap: "pretty"
        }}>
          Войсер записывает и анализирует 100% разговоров продавцов в торговом зале — и показывает, почему вы теряете 60–80% посетителей.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 64 }}>
          <a href="#demo" className="btn btn-primary" style={{ padding: "14px 22px", fontSize: 15 }}>
            Запросить демо
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M3 6h6m0 0L6 3m3 3L6 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </a>
          <a href="#analysis" className="btn btn-ghost" style={{ padding: "14px 22px", fontSize: 15 }}>
            Как работает
          </a>
        </div>

        {/* Live analysis card */}
        <div className="card" style={{
          maxWidth: 1080, margin: "0 auto",
          boxShadow: "var(--shadow-lg)",
          padding: 0, overflow: "hidden"
        }}>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 20px", borderBottom: "1px solid var(--border)",
            background: "var(--surface-2)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span className="live-dot" />
              <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>
                LIVE · #4821 · Магазин 014
              </span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>04:35</span>
              <span style={{
                fontSize: 11, fontFamily: "var(--font-mono)",
                background: "color-mix(in oklab, var(--success) 15%, transparent)",
                color: "var(--success)", padding: "3px 8px", borderRadius: 6
              }}>
                СКОРИНГ 83%
              </span>
            </div>
          </div>
          <div style={{
            display: "grid", gridTemplateColumns: "1.1fr 1fr",
            gap: 0, alignItems: "stretch"
          }}>
            <div style={{ padding: "32px 28px", borderRight: "1px solid var(--border)" }}>
              <Waveform height={120} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
                <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>00:00</span>
                <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>04:35</span>
              </div>
            </div>
            <div style={{ padding: "20px" }}>
              <TranscriptPills />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

window.Hero = Hero;
window.Waveform = Waveform;
