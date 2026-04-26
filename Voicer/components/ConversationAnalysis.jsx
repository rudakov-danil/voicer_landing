/* Conversation analysis — auto-plays continuously when in view */
const ConversationAnalysis = () => {
  const sectionRef = React.useRef(null);
  const [inView, setInView] = React.useState(false);
  const [activeIdx, setActiveIdx] = React.useState(-1);

  // Continuous looping transcript — phrase-based, not time-based
  const transcript = React.useMemo(() => [
    { who: "Продавец", text: "Здравствуйте! Подбираете для себя?", segIdx: 0 },
    { who: "Клиент", text: "Да, нужен ноутбук, в основном для работы.", segIdx: 1 },
    { who: "Продавец", text: "Какие задачи в приоритете — графика, видео?", segIdx: 1 },
    { who: "Клиент", text: "В основном офис и таблицы. Иногда дизайн.", segIdx: 1 },
    { who: "Продавец", text: "Покажу две модели — оптимальную и с запасом.", segIdx: 2 },
    { who: "Клиент", text: "Мне кажется, это будет дорого…", segIdx: 3 },
    { who: "AI", text: "Возражение: цена", segIdx: 3, isAi: true },
    { who: "Продавец", text: "Расскажу, что входит — расширенная гарантия и чехол в комплекте.", segIdx: 3 },
    { who: "Клиент", text: "А гарантия какая?", segIdx: 3 },
    { who: "AI", text: "Возражение: доверие", segIdx: 3, isAi: true },
    { who: "Продавец", text: "Три года, с обслуживанием в любом нашем магазине.", segIdx: 3 },
    { who: "Продавец", text: "Добавим чехол со скидкой 30%?", segIdx: 4 },
    { who: "AI", text: "Апсейл выполнен", segIdx: 4, isAi: true },
    { who: "Клиент", text: "Хорошо, оформляем.", segIdx: 5 }
  ], []);

  const segments = [
    { label: "Приветствие", score: 100 },
    { label: "Выявление потребностей", score: 95 },
    { label: "Презентация", score: 90 },
    { label: "Возражения", score: 78 },
    { label: "Апсейл", score: 85 },
    { label: "Закрытие", score: 50 }
  ];

  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => {
      setActiveIdx(i => (i + 1) % (transcript.length + 2));
    }, 1700);
    return () => clearInterval(id);
  }, [inView, transcript.length]);

  const visibleMessages = transcript.slice(0, Math.max(0, activeIdx + 1));
  const currentSegIdx = activeIdx >= 0 && activeIdx < transcript.length ? transcript[activeIdx].segIdx : 5;

  return (
    <section id="analysis" className="section" ref={sectionRef}>
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <span className="eyebrow">Анализ разговора</span>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 24, marginBottom: 18 }}>
            Один разговор — десятки сигналов
          </h2>
          <p style={{ fontSize: 17, color: "var(--muted)" }}>
            Каждый разговор раскладывается на этапы скрипта, типы возражений, исход и конкретные рекомендации продавцу.
          </p>
        </div>

        <div className="card" style={{ overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "16px 24px", borderBottom: "1px solid var(--border)",
            background: "var(--surface-2)"
          }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <span className="live-dot" />
              <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>#4821 · ноутбуки</span>
              <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>чек 94 980 ₽</span>
            </div>
            <div className="mono" style={{ fontSize: 12 }}>
              скоринг <span style={{ color: "var(--accent)", fontWeight: 600 }}>83%</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr" }}>
            <div style={{ padding: 28, borderRight: "1px solid var(--border)" }}>
              <div style={{ position: "relative", height: 80, marginBottom: 18 }}>
                <LiveWave active={inView} />
              </div>

              <div style={{ display: "flex", height: 28, borderRadius: 6, overflow: "hidden", border: "1px solid var(--border)" }}>
                {segments.map((s, i) => {
                  const active = i === currentSegIdx;
                  return (
                    <div key={i} style={{
                      flex: 1,
                      background: active ? "var(--accent)" : "var(--surface-2)",
                      borderRight: i < segments.length - 1 ? "1px solid var(--border)" : "none",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "all 0.3s"
                    }}>
                      <span className="mono" style={{
                        fontSize: 10, color: active ? "#fff" : "var(--muted)",
                        whiteSpace: "nowrap", padding: "0 4px", overflow: "hidden", textOverflow: "ellipsis"
                      }}>{s.label}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{
                marginTop: 24, height: 280, overflow: "hidden", display: "flex",
                flexDirection: "column", gap: 8, justifyContent: "flex-end"
              }}>
                {visibleMessages.slice(-5).map((msg, i, arr) => (
                  <div key={`${activeIdx}-${i}`} style={{
                    display: "flex", gap: 12, padding: "10px 14px",
                    background: msg.isAi ? "var(--accent-soft)" : "var(--surface-2)",
                    borderRadius: 8, fontSize: 13,
                    animation: "slide-in 0.4s ease both",
                    opacity: i === arr.length - 1 ? 1 : 0.5 + i * 0.12,
                    transition: "opacity 0.3s"
                  }}>
                    <span className="mono" style={{
                      fontSize: 10, color: "var(--muted)", textTransform: "uppercase",
                      letterSpacing: "0.1em", minWidth: 60
                    }}>{msg.who}</span>
                    <span style={{ color: msg.isAi ? "var(--accent-ink)" : "var(--ink-2)", flex: 1 }}>
                      {msg.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: 28, background: "var(--surface-2)" }}>
              <div className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 20 }}>
                Чек-лист скрипта
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {segments.map((s, i) => {
                  const passed = i < currentSegIdx || (i === currentSegIdx && activeIdx === transcript.length - 1);
                  const active = i === currentSegIdx;
                  return (
                    <div key={i} style={{ opacity: passed || active ? 1 : 0.35, transition: "opacity 0.4s" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, color: "var(--ink-2)", fontWeight: active ? 500 : 400 }}>{s.label}</span>
                        <span className="mono" style={{
                          fontSize: 12, fontWeight: 600,
                          color: passed ? "var(--accent)" : active ? "var(--accent)" : "var(--muted)"
                        }}>{passed ? `${s.score}%` : active ? "…" : "—"}</span>
                      </div>
                      <div style={{ height: 4, background: "var(--bg-2)", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{
                          width: passed ? `${s.score}%` : active ? "30%" : "0%",
                          height: "100%",
                          background: "var(--accent)",
                          transition: "width 0.6s ease"
                        }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 28, padding: 16, background: "var(--surface)", borderRadius: 10, border: "1px solid var(--border)" }}>
                <div className="mono" style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>
                  Обнаруженные возражения
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <ObjectionRow type="Цена" closed={currentSegIdx >= 4} />
                  <ObjectionRow type="Доверие" closed={currentSegIdx >= 4} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ObjectionRow = ({ type, closed }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
    <span style={{ color: "var(--ink-2)" }}>{type}</span>
    <span style={{
      fontSize: 11, fontFamily: "var(--font-mono)",
      padding: "3px 8px", borderRadius: 6,
      background: closed ? "var(--accent-soft)" : "var(--bg-2)",
      color: closed ? "var(--accent-ink)" : "var(--muted)",
      transition: "all 0.4s"
    }}>
      {closed ? "закрыто" : "ожидает"}
    </span>
  </div>
);

const LiveWave = ({ active }) => {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    if (!active) return;
    let raf;
    const tick = () => { setT(performance.now() / 1000); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  const bars = 100;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2, height: "100%", width: "100%" }}>
      {Array.from({ length: bars }).map((_, i) => {
        const phase = i / bars;
        const env = Math.sin(phase * Math.PI);
        const a = 0.5 + 0.5 * Math.sin(t * 2 + i * 0.4);
        const b = 0.4 + 0.6 * Math.sin(t * 0.8 + i * 0.18 + 1.2);
        const h = Math.max(3, 64 * env * (0.3 + 0.7 * a * b));
        return (
          <span key={i} style={{
            flex: 1, height: h, borderRadius: 1.5,
            background: "var(--accent)",
            opacity: 0.45 + 0.55 * a,
            transition: "height 80ms linear"
          }} />
        );
      })}
    </div>
  );
};

window.ConversationAnalysis = ConversationAnalysis;
