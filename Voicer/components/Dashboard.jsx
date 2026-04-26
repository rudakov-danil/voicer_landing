/* Animated dashboard mock — sales conversations table style */
const Dashboard = () => {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="section" style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>Дашборд</span>
          <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 24, marginBottom: 16 }}>
            Вся сеть — в одном экране
          </h2>
          <p style={{ fontSize: 17, color: "var(--muted)", maxWidth: 540, margin: "0 auto" }}>
            От разговоров до решений. Без ручных отчётов и Excel-сводок.
          </p>
        </div>

        <div className="card" style={{ overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
          <div style={{
            display: "flex", alignItems: "center", padding: "10px 14px",
            borderBottom: "1px solid var(--border)", background: "var(--surface-2)",
            gap: 10
          }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
            <div className="mono" style={{ flex: 1, textAlign: "center", fontSize: 11, color: "var(--muted)" }}>
              app.voicer.ru / dashboard
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", minHeight: 540 }}>
            <aside style={{ borderRight: "1px solid var(--border)", padding: "20px 14px", background: "var(--surface)" }}>
              <VoicerLogo size={16} />
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 4 }}>
                {[
                  { name: "Обзор" },
                  { name: "Разговоры", c: "1284", active: true },
                  { name: "Продавцы" },
                  { name: "Магазины" },
                  { name: "Возражения" },
                  { name: "Скрипты" }
                ].map((m, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "8px 10px", borderRadius: 6, fontSize: 13,
                    background: m.active ? "var(--accent-soft)" : "transparent",
                    color: m.active ? "var(--accent-ink)" : "var(--ink-2)",
                    fontWeight: m.active ? 500 : 400
                  }}>
                    <span>{m.name}</span>
                    {m.c && <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>{m.c}</span>}
                  </div>
                ))}
              </div>
            </aside>

            <main style={{ padding: 24, background: "var(--surface)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <div className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>разговоры · 30 дней</div>
                  <h3 style={{ fontSize: 22, marginTop: 4 }}>Сеть · 47 магазинов</h3>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span className="chip" style={{ fontSize: 11 }}><span className="live-dot" />онлайн</span>
                  <span className="chip" style={{ fontSize: 11 }}>30д</span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
                <Kpi label="разговоров" value="38 412" delta="+12.4%" positive />
                <Kpi label="скоринг сети" value="76%" delta="+4 п.п." positive />
                <Kpi label="апсейл-выход" value="58%" delta="−2 п.п." />
                <Kpi label="конверсия" value="34.7%" delta="+8.1%" positive />
              </div>

              <ConversationsTable tick={tick} />
            </main>
          </div>
        </div>
      </div>
    </section>
  );
};

const Kpi = ({ label, value, delta, positive }) => (
  <div className="card" style={{ padding: 16 }}>
    <div className="mono" style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</div>
    <div className="mono" style={{ fontSize: 26, fontWeight: 500, marginTop: 6, letterSpacing: "-0.02em" }}>{value}</div>
    <div style={{
      fontSize: 12, marginTop: 4,
      color: positive ? "var(--accent)" : "var(--muted)",
      fontFamily: "var(--font-mono)"
    }}>{delta}</div>
  </div>
);

/* Conversations table — full bleed, matches the screenshot reference */
const ConversationsTable = ({ tick }) => {
  const initials = (name) => name.split(" ").map(p => p[0]).join("").slice(0, 2);
  const colorFor = (name) => {
    const hues = [220, 200, 250, 180, 270, 160, 230, 290];
    let s = 0;
    for (let i = 0; i < name.length; i++) s += name.charCodeAt(i);
    return `hsl(${hues[s % hues.length]} 60% 55%)`;
  };

  const rows = [
    { date: "27 февр.", time: "13:40", seller: "Михаил Фёдоров", store: "ТЦ Европейский", dur: "8:44", score: 30, upsell: true,  outcome: "Ценовой отказ" },
    { date: "26 февр.", time: "15:45", seller: "Екатерина Соколова", store: "ТЦ Метрополис", dur: "9:18", score: 45, upsell: true,  outcome: "Отложил" },
    { date: "26 февр.", time: "15:09", seller: "Сергей Лебедев", store: "ТЦ Ривьера", dur: "6:45", score: 79, upsell: true,  outcome: "Отложил" },
    { date: "24 февр.", time: "13:41", seller: "Дмитрий Волков", store: "ТЦ Метрополис", dur: "3:09", score: 65, upsell: true,  outcome: "Покупка", highlighted: true },
    { date: "23 февр.", time: "18:04", seller: "Наталья Попова", store: "ТЦ Галерея", dur: "3:09", score: 87, upsell: false, outcome: "Отложил" },
    { date: "22 февр.", time: "17:52", seller: "Мария Козлова", store: "ТЦ Европейский", dur: "7:49", score: 92, upsell: false, outcome: "Не определён" },
    { date: "22 февр.", time: "16:45", seller: "Ольга Виноградова", store: "ТЦ Ривьера", dur: "5:09", score: 30, upsell: true,  outcome: "Покупка" },
    { date: "22 февр.", time: "14:16", seller: "Ольга Виноградова", store: "ТЦ Ривьера", dur: "4:07", score: 81, upsell: true,  outcome: "Отложил" }
  ];

  // gentle live update — rotate one score
  const [scoreShift, setScoreShift] = React.useState(0);
  React.useEffect(() => {
    setScoreShift((tick % 5) - 2);
  }, [tick]);

  const scoreColor = (s) => {
    if (s >= 80) return { fg: "var(--accent)", bg: "var(--accent-soft)" };
    if (s >= 60) return { fg: "#9C7A00", bg: "#FFF6D6" };
    return { fg: "#B91C1C", bg: "#FEE6E6" };
  };
  const outcomeStyle = (o) => {
    if (o === "Покупка") return { fg: "#067A4A", bg: "#DCFCE7" };
    if (o === "Ценовой отказ") return { fg: "#B91C1C", bg: "#FEE6E6" };
    if (o === "Не определён") return { fg: "var(--muted)", bg: "var(--bg-2)" };
    return { fg: "#9C7A00", bg: "#FFF6D6" };
  };

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "120px 1.4fr 1fr 90px 100px 90px 130px",
        padding: "14px 20px", borderBottom: "1px solid var(--border)",
        background: "var(--surface-2)",
        fontFamily: "var(--font-mono)", fontSize: 10,
        textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)"
      }}>
        <span>дата и время</span>
        <span>продавец</span>
        <span>магазин</span>
        <span>длит.</span>
        <span style={{ textAlign: "center" }}>скоринг</span>
        <span style={{ textAlign: "center" }}>апсейл</span>
        <span style={{ textAlign: "center" }}>исход</span>
      </div>
      {rows.map((r, i) => {
        const liveScore = i === 0 ? Math.max(0, Math.min(100, r.score + scoreShift)) : r.score;
        const sc = scoreColor(liveScore);
        const oc = outcomeStyle(r.outcome);
        return (
          <div key={i} style={{
            display: "grid",
            gridTemplateColumns: "120px 1.4fr 1fr 90px 100px 90px 130px",
            alignItems: "center",
            padding: "14px 20px",
            borderBottom: i < rows.length - 1 ? "1px solid var(--border)" : "none",
            background: r.highlighted ? "var(--accent-soft)" : "transparent",
            fontSize: 13,
            transition: "background 0.3s"
          }}>
            <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.3 }}>
              <div>{r.date}</div>
              <div style={{ color: "var(--muted)" }}>{r.time}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{
                width: 30, height: 30, borderRadius: "50%",
                background: colorFor(r.seller), color: "#fff",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 600, flexShrink: 0
              }}>{initials(r.seller)}</span>
              <span style={{ fontWeight: 500, color: "var(--ink)" }}>{r.seller}</span>
            </div>
            <span style={{ color: "var(--muted)", fontSize: 12 }}>{r.store}</span>
            <span className="mono" style={{ fontSize: 12, color: "var(--ink-2)" }}>{r.dur}</span>
            <div style={{ textAlign: "center" }}>
              <span className="mono" style={{
                display: "inline-block", minWidth: 52,
                fontSize: 12, fontWeight: 600,
                padding: "4px 10px", borderRadius: 6,
                background: sc.bg, color: sc.fg
              }}>{liveScore}%</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{
                display: "inline-block", minWidth: 44,
                fontSize: 11, fontWeight: 500,
                padding: "3px 10px", borderRadius: 999,
                background: r.upsell ? "var(--accent-soft)" : "var(--bg-2)",
                color: r.upsell ? "var(--accent-ink)" : "var(--muted)"
              }}>{r.upsell ? "Да" : "Нет"}</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{
                display: "inline-block",
                fontSize: 11, fontWeight: 500,
                padding: "3px 10px", borderRadius: 999,
                background: oc.bg, color: oc.fg
              }}>{r.outcome}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

window.Dashboard = Dashboard;
