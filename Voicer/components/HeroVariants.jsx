/* Hero variant 2 — split layout with embedded dashboard */
const HeroSplit = () => {
  return (
    <section style={{ padding: "80px 0 100px", borderBottom: "1px solid var(--border)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 64, alignItems: "center" }}>
          <div>
            <span className="chip" style={{ marginBottom: 24 }}>
              <span className="live-dot" />
              <span style={{ color: "var(--ink-2)" }}>Речевая аналитика для офлайн-розницы</span>
            </span>
            <h1 style={{ fontSize: "clamp(44px, 5.5vw, 76px)", letterSpacing: "-0.04em", marginBottom: 20 }}>
              100% разговоров<br/>
              <span style={{ color: "var(--accent)" }}>под контролем</span>
            </h1>
            <p style={{ fontSize: 18, color: "var(--muted)", maxWidth: 480, marginBottom: 32 }}>
              Носимые бейджи + AI-анализ. Узнайте, что именно говорят ваши продавцы — и почему 60–80% посетителей уходят без покупки.
            </p>
            <div style={{ display: "flex", gap: 12, marginBottom: 36 }}>
              <a href="#demo" className="btn btn-primary" style={{ padding: "14px 22px", fontSize: 15 }}>Запросить демо →</a>
              <a href="#analysis" className="btn btn-ghost" style={{ padding: "14px 22px", fontSize: 15 }}>Как работает</a>
            </div>
            <div style={{ display: "flex", gap: 28, paddingTop: 28, borderTop: "1px solid var(--border)" }}>
              {[{v:"+15%",l:"к выручке"},{v:"+21%",l:"конверсия"},{v:"14×",l:"ROI"}].map((s,i)=>(
                <div key={i}>
                  <div className="mono" style={{ fontSize: 24, fontWeight: 500, letterSpacing: "-0.02em" }}>{s.v}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 24, boxShadow: "var(--shadow-lg)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>сеть · 47 магазинов</span>
              <span className="chip" style={{ fontSize: 11 }}><span className="live-dot" /> live</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 14 }}>
              {[{l:"скоринг",v:"76%",d:"+4"},{l:"конверсия",v:"34.7%",d:"+8"},{l:"апсейл",v:"58%",d:"-2"}].map((k,i)=>(
                <div key={i} style={{ padding: 14, background: "var(--surface-2)", borderRadius: 10 }}>
                  <div className="mono" style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase" }}>{k.l}</div>
                  <div className="mono" style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>{k.v}</div>
                </div>
              ))}
            </div>
            <Waveform height={70} bars={64} />
            <div style={{ marginTop: 14, padding: 12, background: "var(--accent-soft)", borderRadius: 8, fontSize: 12, color: "var(--accent-ink)" }}>
              <span className="mono" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", marginRight: 8 }}>возражение</span>
              «Мне кажется, это будет дорого…» — закрыто за 8 сек
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Hero variant 3 — bold typographic */
const HeroBold = () => {
  return (
    <section style={{ padding: "100px 0", borderBottom: "1px solid var(--border)", background: "var(--ink)", color: "var(--bg)" }}>
      <div className="container">
        <span className="mono" style={{ fontSize: 11, color: "var(--accent-2)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          ── Войсер · речевая аналитика
        </span>
        <h1 style={{
          fontSize: "clamp(64px, 11vw, 180px)", letterSpacing: "-0.05em",
          lineHeight: 0.92, marginTop: 32, marginBottom: 32, color: "var(--bg)",
          fontWeight: 500
        }}>
          Слышите<br/>
          <span style={{ color: "var(--accent-2)" }}>каждое</span> слово<br/>
          ваших продавцов.
        </h1>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, marginTop: 48, alignItems: "end" }}>
          <p style={{ fontSize: 19, color: "var(--bg-2)", maxWidth: 560, margin: 0, lineHeight: 1.5 }}>
            Бейджи на продавцах + AI-анализ. 100% разговоров в торговом зале превращаются в данные о скриптах, возражениях и конверсии.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
            <a href="#demo" className="btn" style={{ background: "var(--accent)", color: "#fff", padding: "16px 24px", fontSize: 15 }}>Запросить демо →</a>
          </div>
        </div>
        <div style={{ marginTop: 64, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,0.1)", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
          {[{v:"100%",l:"разговоров под контролем"},{v:"+9–23%",l:"рост выручки"},{v:"180k+",l:"точек в приоритете"},{v:"6 мес.",l:"до результата"}].map((s,i)=>(
            <div key={i}>
              <div className="mono" style={{ fontSize: 32, fontWeight: 500, color: "var(--bg)", letterSpacing: "-0.02em" }}>{s.v}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.HeroSplit = HeroSplit;
window.HeroBold = HeroBold;
