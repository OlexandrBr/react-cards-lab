import React, { useState, useEffect } from "react";

function MovieCard({ title, director, year, studio, poster }) {
  return (
    <div style={s.card}>
      <div style={s.movieWrap}>
        <div style={s.poster}>
          <img src={poster} alt={title} style={s.posterImg} />
        </div>
        <div style={s.movieInfo}>
          <h1 style={s.title}>{title}</h1>
          <p style={s.row}><span style={s.label}>Режисер:</span> {director}</p>
          <p style={s.row}><span style={s.label}>Рік випуску:</span> {year}</p>
          <p style={s.row}><span style={s.label}>Кіностудія:</span> {studio}</p>
        </div>
      </div>
    </div>
  );
}

function Skill({ name }) {
  return <span style={s.skill}>{name}</span>;
}

function ProfileCard({ fullName, phone, email, city, experience, skills }) {
  const initials = fullName.split(" ").map((w) => w[0]).join("");
  return (
    <div style={s.card}>
      <div style={s.profileHeader}>
        <div style={s.avatar}>{initials}</div>
        <div>
          <h1 style={s.title}>{fullName}</h1>
          <p style={s.muted}>{city}</p>
        </div>
      </div>
      <p style={s.row}><span style={s.label}>Телефон:</span> {phone}</p>
      <p style={s.row}><span style={s.label}>Email:</span> {email}</p>
      <p style={s.row}><span style={s.label}>Досвід роботи:</span> {experience}</p>
      <h3 style={s.skillsTitle}>Навички</h3>
      <div style={s.skillsWrap}>
        {skills.map((skill, i) => (
          <Skill key={i} name={skill} />
        ))}
      </div>
    </div>
  );
}

function Clock({ time }) {
  return (
    <div style={s.card}>
      <p style={s.muted}>Поточний час</p>
      <div style={s.clock}>{time}</div>
    </div>
  );
}

function PetCard({ name, type, breed, age, emoji }) {
  return (
    <div style={s.card}>
      <div style={s.petPhoto}>{emoji}</div>
      <h1 style={{ ...s.title, textAlign: "center" }}>{name}</h1>
      <p style={s.row}><span style={s.label}>Вид:</span> {type}</p>
      <p style={s.row}><span style={s.label}>Порода:</span> {breed}</p>
      <p style={s.row}><span style={s.label}>Вік:</span> {age}</p>
    </div>
  );
}

function App() {
  const [tab, setTab] = useState(1);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const tabs = [
    { id: 1, label: "1 · Фільм" },
    { id: 2, label: "2 · Сторінка" },
    { id: 3, label: "3 · Годинник" },
    { id: 4, label: "4 · Улюбленець" },
  ];

  return (
    <div style={s.page}>
      <div style={s.tabs}>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{ ...s.tab, ...(tab === t.id ? s.tabActive : {}) }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={s.content}>
        {tab === 1 && (
          <MovieCard
            title="Людина-павук: Немає шляху додому"
            director="Джон Воттс"
            year={2021}
            studio="Sony Pictures / Columbia Pictures"
            poster="https://avatars.mds.yandex.net/get-kinopoisk-image/6201401/731c4031-7389-44f4-8c15-f9f4e3b0ed90/600x900"
          />
        )}

        {tab === 2 && (
          <ProfileCard
            fullName="Брузгін Олександр"
            phone="+380 (63) 128-30-63"
            email="sasaboombeach3@gmail.com.com"
            city="Миколаїв, Україна"
            experience="Ваще крутой"
            skills={["React", "Node.js", "MongoDB", "JavaScript", "SQL", "more"]}
          />
        )}

        {tab === 3 && <Clock time={now.toLocaleTimeString("uk-UA")} />}

        {tab === 4 && (
          <PetCard
            name="Лео"
            type="Кіт"
            breed="Шотландец віслоухий"
            age="8 років"
            emoji="🐱"
          />
        )}
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6d28d9, #312e81)",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: "24px",
    boxSizing: "border-box",
  },
  tabs: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "24px",
  },
  tab: {
    background: "rgba(255,255,255,0.15)",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "10px",
    fontSize: "14px",
    cursor: "pointer",
  },
  tabActive: { background: "#fff", color: "#4c1d95", fontWeight: 700 },
  content: { display: "flex", justifyContent: "center", alignItems: "flex-start" },

  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "28px",
    maxWidth: "480px",
    width: "100%",
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
  },
  title: { margin: "0 0 14px", fontSize: "24px", color: "#0f172a" },
  row: { margin: "8px 0", color: "#334155", fontSize: "15px" },
  label: { fontWeight: 600, color: "#64748b" },
  muted: { margin: "0 0 8px", color: "#64748b" },

  movieWrap: { display: "flex", gap: "20px", flexWrap: "wrap" },
  poster: {
    width: "130px", height: "190px", borderRadius: "10px",
    overflow: "hidden", flexShrink: 0, lineHeight: 0,
  },
  posterImg: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
  movieInfo: { flex: 1, minWidth: "190px" },

  profileHeader: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "18px" },
  avatar: {
    width: "66px", height: "66px", borderRadius: "50%",
    background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "24px", fontWeight: 700, flexShrink: 0,
  },
  skillsTitle: { margin: "18px 0 10px", fontSize: "16px", color: "#0f172a" },
  skillsWrap: { display: "flex", flexWrap: "wrap", gap: "8px" },
  skill: {
    background: "#ede9fe", color: "#6d28d9", padding: "5px 12px",
    borderRadius: "20px", fontSize: "14px", fontWeight: 500,
  },

  clock: {
    fontSize: "52px", fontWeight: 700, color: "#0f172a",
    fontVariantNumeric: "tabular-nums", letterSpacing: "2px", textAlign: "center",
  },

  petPhoto: {
    width: "110px", height: "110px", borderRadius: "50%", background: "#fef3c7",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "60px", margin: "0 auto 16px",
  },
};

export default App;