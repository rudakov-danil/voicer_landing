/* How it works — 3 steps */
const HowItWorks = () => {
  const steps = [
    {
      n: "01", title: "Запись",
      desc: "Носимые бейджи фиксируют каждый разговор продавца с клиентом в торговом зале. Без вмешательства в работу.",
      tag: "Hardware"
    },
    {
      n: "02", title: "AI-анализ",
      desc: "Распознавание речи, выделение этапов скрипта, классификация возражений и исходов — автоматически.",
      tag: "ML / NLP"
    },
    {
      n: "03", title: "Аналитика",
      desc: "Дашборд с метриками по каждому продавцу, магазину и сети. Рекомендации, алерты, тренды.",
      tag: "Insights"
    }
  ];
  return (
    <section id="product" className="section" style={{ background: "var(--bg-2)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 64, alignItems: "end" }}>
          <div>
            <span className="eyebrow">Как работает</span>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 24 }}>
              Три шага от разговора<br/>до готовой аналитики
            </h2>
          </div>
          <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 460, margin: 0 }}>
            Бейдж включается сам, поток обрабатывается в облаке, результат появляется в едином дашборде через минуты после смены.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {steps.map((s, i) => (
            <StepCard key={i} step={s} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StepCard = ({ step: s, idx: i }) => {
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
        padding: 32, position: "relative", minHeight: 280,
        background: "var(--surface)",
        border: `1px solid ${hover ? "var(--accent)" : "var(--border)"}`,
        borderRadius: "var(--r-lg)",
        transition: "all 0.3s cubic-bezier(.2,.8,.2,1)",
        transform: visible ? `translateY(${hover ? -4 : 0}px)` : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transitionDelay: `${i * 80}ms`,
        boxShadow: hover ? "var(--shadow-md)" : "none",
        overflow: "hidden"
      }}
    >
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(circle at 100% 0%, var(--accent-soft), transparent 60%)",
        opacity: hover ? 1 : 0, transition: "opacity 0.3s", pointerEvents: "none"
      }} />
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
        <span className="mono" style={{ fontSize: 14, color: "var(--accent)", letterSpacing: "0.05em" }}>{s.n}</span>
        <span className="chip" style={{ fontSize: 10 }}>{s.tag}</span>
      </div>
      <h3 style={{ position: "relative", fontSize: 28, marginBottom: 14 }}>{s.title}</h3>
      <p style={{ position: "relative", fontSize: 14, color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>{s.desc}</p>
      <div style={{ position: "relative", marginTop: 28 }}>
        {i === 0 && <BadgeViz />}
        {i === 1 && <NlpViz />}
        {i === 2 && <DashViz />}
      </div>
    </div>
  );
};

const BadgeViz = () => (
  <div style={{
    display: "flex", alignItems: "center", gap: 12, padding: 16,
    background: "var(--bg-2)", borderRadius: 10
  }}>
    <div style={{
      width: 44, height: 56, borderRadius: 6,
      background: "linear-gradient(180deg, #2A303C, #11151D)",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative"
    }}>
      <div style={{
        width: 18, height: 18, borderRadius: "50%",
        background: "var(--accent)", boxShadow: "0 0 0 4px rgba(46,91,255,0.2)"
      }} />
    </div>
    <div style={{ flex: 1 }}>
      <Waveform height={36} bars={36} />
    </div>
  </div>
);

const NlpViz = () => (
  <div style={{ padding: 16, background: "var(--bg-2)", borderRadius: 10, fontSize: 12 }}>
    <div className="mono" style={{ color: "var(--muted)", marginBottom: 8 }}>
      «...мне кажется это будет дорого»
    </div>
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      <span style={{ padding: "3px 8px", background: "var(--accent-soft)", color: "var(--accent-ink)", borderRadius: 6, fontSize: 11 }}>возражение:цена</span>
      <span style={{ padding: "3px 8px", background: "var(--surface)", border: "1px solid var(--border)", color: "var(--muted)", borderRadius: 6, fontSize: 11 }}>скрипт:презентация</span>
      <span style={{ padding: "3px 8px", background: "var(--surface)", border: "1px solid var(--border)", color: "var(--muted)", borderRadius: 6, fontSize: 11 }}>исход:ожидает</span>
    </div>
  </div>
);

const DashViz = () => (
  <div style={{ padding: 16, background: "var(--bg-2)", borderRadius: 10 }}>
    <div style={{ display: "flex", alignItems: "end", gap: 4, height: 56 }}>
      {[40,60,55,72,68,80,75,85,82].map((h, i) => (
        <div key={i} style={{
          flex: 1, height: `${h}%`, background: i === 8 ? "var(--accent)" : "var(--border-2)",
          borderRadius: 2
        }} />
      ))}
    </div>
    <div className="mono" style={{ fontSize: 10, color: "var(--muted)", marginTop: 8, display: "flex", justifyContent: "space-between" }}>
      <span>пн</span><span>вт</span><span>ср</span><span>чт</span><span>пт</span><span>сб</span><span>вс</span>
    </div>
  </div>
);

window.HowItWorks = HowItWorks;
