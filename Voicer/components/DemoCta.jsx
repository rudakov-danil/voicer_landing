/* Demo CTA form (step-by-step) + Footer */
const DemoCta = () => {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({ niche: "", points: "", name: "", company: "", phone: "" });
  const update = (k, v) => setData(d => ({ ...d, [k]: v }));

  const niches = ["Салоны связи", "Электроника / БТиЭ", "Автодилеры", "Банки", "Медицина", "Застройщики", "Мебель / кухни", "Другое"];
  const ranges = ["1–10", "10–50", "50–200", "200+"];

  const steps = [
    { title: "Ниша", required: () => !!data.niche },
    { title: "Размер сети", required: () => !!data.points },
    { title: "Контакты", required: () => data.name && data.company && data.phone }
  ];

  if (step === 3) {
    return (
      <section id="demo" className="section">
        <div className="container">
          <div className="card" style={{ padding: 64, textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%", background: "var(--accent-soft)",
              display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 24
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h2 style={{ fontSize: 36, marginBottom: 14 }}>Заявка отправлена</h2>
            <p style={{ fontSize: 16, color: "var(--muted)" }}>
              Мы свяжемся с вами в течение рабочего дня и подготовим демо на ваших задачах.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="section">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 64, alignItems: "start" }}>
          <div style={{ position: "sticky", top: 100 }}>
            <span className="eyebrow">Запросить демо</span>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 24, marginBottom: 18 }}>
              Начните слышать своих клиентов
            </h2>
            <p style={{ fontSize: 16, color: "var(--muted)", marginBottom: 32 }}>
              Покажем систему на ваших данных. Затем — пилот 2–4 недели на 1–2 точках без обязательств.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { n: "01", t: "Демонстрация", d: "Покажем систему на реальных данных" },
                { n: "02", t: "Пилот 2–4 недели", d: "Запуск на 1–2 точках без риска" },
                { n: "03", t: "Масштабирование", d: "Подключение всей сети" }
              ].map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 16, padding: "14px 0", borderTop: "1px solid var(--border)" }}>
                  <span className="mono" style={{ fontSize: 12, color: "var(--accent)", minWidth: 24 }}>{s.n}</span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 500 }}>{s.t}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{s.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 36, boxShadow: "var(--shadow-md)" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 28 }}>
              {steps.map((s, i) => (
                <div key={i} style={{ flex: 1 }}>
                  <div style={{
                    height: 3, borderRadius: 2,
                    background: i <= step ? "var(--accent)" : "var(--border)",
                    transition: "background 0.3s"
                  }} />
                  <div className="mono" style={{
                    fontSize: 11, marginTop: 8,
                    color: i === step ? "var(--ink)" : "var(--muted)",
                    textTransform: "uppercase", letterSpacing: "0.08em"
                  }}>
                    0{i + 1} · {s.title}
                  </div>
                </div>
              ))}
            </div>

            {step === 0 && (
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 18 }}>Какая у вас ниша?</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
                  {niches.map(n => (
                    <button key={n} onClick={() => update("niche", n)} style={{
                      padding: "14px 16px", textAlign: "left", borderRadius: 10, fontSize: 14,
                      cursor: "pointer", transition: "all 0.15s",
                      background: data.niche === n ? "var(--ink)" : "var(--surface)",
                      color: data.niche === n ? "var(--bg)" : "var(--ink)",
                      border: `1px solid ${data.niche === n ? "var(--ink)" : "var(--border)"}`
                    }}>{n}</button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 18 }}>Сколько у вас точек продаж?</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
                  {ranges.map(r => (
                    <button key={r} onClick={() => update("points", r)} style={{
                      padding: "18px 16px", textAlign: "left", borderRadius: 10, fontSize: 16,
                      cursor: "pointer", transition: "all 0.15s",
                      background: data.points === r ? "var(--ink)" : "var(--surface)",
                      color: data.points === r ? "var(--bg)" : "var(--ink)",
                      border: `1px solid ${data.points === r ? "var(--ink)" : "var(--border)"}`,
                      fontFamily: "var(--font-mono)"
                    }}>{r}</button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 style={{ fontSize: 22, marginBottom: 18 }}>Куда отправить материалы?</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <Field label="Имя" value={data.name} onChange={v => update("name", v)} placeholder="Анна" />
                  <Field label="Компания" value={data.company} onChange={v => update("company", v)} placeholder="ООО «Сеть»" />
                  <Field label="Телефон" value={data.phone} onChange={v => update("phone", v)} placeholder="+7 ___ ___-__-__" />
                </div>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32 }}>
              <button onClick={() => setStep(s => Math.max(0, s - 1))}
                disabled={step === 0}
                className="btn btn-ghost"
                style={{ opacity: step === 0 ? 0.4 : 1, padding: "12px 18px" }}>
                ← Назад
              </button>
              <button onClick={() => setStep(s => s + 1)}
                disabled={!steps[step].required()}
                className="btn btn-primary"
                style={{ opacity: steps[step].required() ? 1 : 0.4, padding: "12px 22px" }}>
                {step < 2 ? "Продолжить →" : "Отправить заявку"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, value, onChange, placeholder }) => (
  <label style={{ display: "block" }}>
    <div className="mono" style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{label}</div>
    <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{
        width: "100%", padding: "14px 16px", fontSize: 15, fontFamily: "var(--font-body)",
        border: "1px solid var(--border)", borderRadius: 10,
        background: "var(--surface)", color: "var(--ink)",
        outline: "none", transition: "border-color 0.15s"
      }}
      onFocus={e => e.target.style.borderColor = "var(--accent)"}
      onBlur={e => e.target.style.borderColor = "var(--border)"}
    />
  </label>
);

const Footer = () => (
  <footer style={{ borderTop: "1px solid var(--border)", padding: "48px 0", background: "var(--surface)" }}>
    <div className="container" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48 }}>
      <div>
        <VoicerLogo size={20} />
        <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 14, maxWidth: 320, lineHeight: 1.5 }}>
          Речевая аналитика для офлайн-розницы. Записываем, анализируем, помогаем продавать больше.
        </p>
      </div>
      {[
        { t: "Продукт", l: ["Возможности", "Дашборд", "Бейджи", "Безопасность"] },
        { t: "Решения", l: ["Салоны связи", "Электроника", "Автодилеры", "Застройщики"] },
        { t: "Компания", l: ["О нас", "Кейсы", "Блог", "Контакты"] }
      ].map((c, i) => (
        <div key={i}>
          <div className="mono" style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>{c.t}</div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            {c.l.map(x => <li key={x}><a href="#" style={{ fontSize: 14, color: "var(--ink-2)", textDecoration: "none" }}>{x}</a></li>)}
          </ul>
        </div>
      ))}
    </div>
    <div className="container" style={{ display: "flex", justifyContent: "space-between", marginTop: 48, paddingTop: 24, borderTop: "1px solid var(--border)", fontSize: 12, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
      <span>© 2026 Войсер · voicer.ru</span>
      <span>Сделано в России</span>
    </div>
  </footer>
);

window.DemoCta = DemoCta;
window.Footer = Footer;
