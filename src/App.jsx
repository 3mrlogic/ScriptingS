import React, { useState, useEffect } from "react";

const cardsData = [
  {
    tier: "01",
    color: "#3B82F6",
    glow: "rgba(59,130,246,0.45)",
    shadowBase: "rgba(59,130,246,0.15)",
    border: "rgba(59,130,246,0.3)",
    gradient: "linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0.04) 100%)",
    icon: "◈",
    rank: "مبرمج 1",
    level: "چونيور",
    label: "اللوچيك والأساسيات",
    desc: "تكون فاهم اللوجيك والأساسيات كويس، وتعرف تكتب كود يشتغل من غير ما يعقد الدنيا.",
    skills: ["اللوبس والشروط", "الخدمات (Services)", "أنواع الداتا", "الإيفنتس", "برمجة أساسية", "حل المشاكل (ديباج)"],
    detailsTitle: "مطلوب منك إيه كـ چونيور؟",
    details: [
      "تكون فاهم المتغيرات (Variables) والفرق بين أنواع الداتا المختلفة.",
      "تعرف إزاي تستخدم الـ Loops سواء for أو while عشان تكرر أكوادك وتوفر مجهودك.",
      "تستخدم الشروط (if/else/elseif) بشكل سليم وبدون تعقيد زيادة عن اللزوم.",
      "فاهم الـ Events الأساسية زي PlayerAdded و Touched وإزاي تربطهم بالفانكشنز بتاعتك.",
      "بتعرف تتتبع الإيرور اللي بيطلع في الكونسول (Output) وتفهم المشكلة فين وتحلها."
    ]
  },
  {
    tier: "02",
    color: "#10B981",
    glow: "rgba(16,185,129,0.45)",
    shadowBase: "rgba(16,185,129,0.15)",
    border: "rgba(16,185,129,0.3)",
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0.04) 100%)",
    icon: "⬡",
    rank: "مبرمج 2",
    level: "متوسط",
    label: "بناء الأنظمة (ستراكشر)",
    desc: "تفكيرك منظم، بتعرف تقسم الكود كلاسات وتستخدم الموديلز صح، وفاهم الربط بين الكلينت والسيرفر.",
    skills: ["الـ OOP", "الميتا تيبلز", "ربط السيرفر والكلينت", "DataStore", "نظام الموديلز", "إدارة الداتا والمزامنة"],
    detailsTitle: "إيه اللي ينقلك لمتوسط؟",
    details: [
      "خلاص مابقتش بتكتب كل حاجة في سكريبت واحد، بتعرف تقسم الكود لـ ModuleScripts عشان يبقى مرتب وسهل يتعدل.",
      "فاهم يعني إيه Object-Oriented Programming (OOP) وإزاي تعمل Classes وتستخدم Metatables و __index.",
      "بتعرف تفصل بين السيرفر (Server) والكلينت (Client)، وفاهم إزاي تحمي الـ RemoteEvents و RemoteFunctions من الهكر (Exploiters).",
      "بتعرف تبني أنظمة DataStore كاملة ومحترمة من الصفر عشان تحفظ بيانات اللاعبين وتستدعيها بدون فقدان بيانات.",
      "فاهم إزاي تعمل أنظمة معقولة زي (Inventory System, Shop System، إلخ)."
    ]
  },
  {
    tier: "03",
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.45)",
    shadowBase: "rgba(245,158,11,0.15)",
    border: "rgba(245,158,11,0.3)",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0.04) 100%)",
    icon: "⬟",
    rank: "مبرمج 3",
    level: "معلم",
    label: "الأداء وتعقيدات Luau",
    desc: "مرحلة الوحش، كودك طيارة ومبيسحبش ميموري.. فاهم إزاي تتعامل مع الداتا الكبيرة والتزامن بعمق.",
    skills: ["تنظيم الميموري", "Lua C API", "الـ Parallel Luau", "Garbage Collection", "تحسين الأداء", "البفرز (Buffers)"],
    detailsTitle: "هنا لعب الكبار.. إيه المطلوب؟",
    details: [
      "في المرحلة دي إنت مش بس بتكتب كود 'شغال'.. إنت بتكتب كود 'أدائه مثالي' (Optimization) ومبيعملش لاج، وفاهم الـ Data Structures المعقدة.",
      "فاهم بالظبط إزاي الـ Garbage Collector (GC) بيشتغل تحت الكبوت، وإزاي بيلم الحاجات من الميموري وبتمارسه صح عشان تتجنب الـ Memory Leaks.",
      "عندك معرفة محترمة بالـ Lua C API؛ فاهم يعني إيه Lua Stack وإزاي اللوا بتكلم الـ C/C++ وبتنقل الداتا بينهم.",
      "بتعرف تستخدم الـ Buffers في Luau للتعامل مع الميموري مباشرة، عشان تسرّع نقل الداتا وتقلل الـ Overhead بتاع الجداول.",
      "فاهم وعامل مشاريع بالـ Parallel Luau والـ Actors عشان تقسم الشغل (Threads) على كذا Core بدل ما السيرفر يهنج.",
      "عندك وعي كبير إزاي الـ Tables بـ Allocate الميموري، والفرق الجوهري بين Arrays و Dictionaries في سرعة الـ Lookups والـ Metatable overhead."
    ]
  },
  {
    tier: "04",
    color: "#EF4444",
    glow: "rgba(239,68,68,0.5)",
    shadowBase: "rgba(139,0,100,0.2)",
    border: "rgba(200,50,100,0.35)",
    gradient: "linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(139,0,255,0.06) 100%)",
    icon: "✦",
    rank: "مبرمج 4",
    level: "كبير المبرمجين (Principal)",
    label: "الأنظمة الضخمة والفيزياء",
    desc: "بيعمل أنظمة كاملة وفيزيا مخصصة، وبيفهم بنية وفلسفة Lua من الأساس (C/Bytecode)، ويبني أدوات للفرق.",
    skills: ["تصميم الـ Frameworks", "الفيزياء والرياضيات (Quaternions)", "بنية Luau", "Lua C API", "بناء مكتبات ضخمة", "تحليل الكود (AST/Bytecode)"],
    detailsTitle: "مرحلة البرينسيس المظلمة (Deep Systems):",
    details: [
      "مش بس مبرمج روبلوكس، إنت فاهم لغة Lua والـ Luau VM مبنيين إزاي.. ملم تماماً بالـ Lua C API وتقدر تكتب C Modules وتربطها باللوا براحتك.",
      "فاهم تفاصيل الـ AST (Abstract Syntax Tree) وإزاي السكريبتات بتترجم لـ Bytecode، وممكن حتى تعدل أو تقرا الـ Bytecode ده بنفسك.",
      "بتعرف تبني Custom Engine أو Custom Physics بعيدة عن محرك اللعبة، وتلعب بالرياضيات المعقدة (Quaternions, Dot/Cross products, Spatial Partitioning زي Octrees).",
      "بتبني Frameworks ضخمة ومعمارية كاملة (Software Architecture) التيم كله بيقف عليها، وبتعرف تدير السيرفر بحيث يشيل آلاف اللاعبين بدون تأخير.",
      "إنت اللي بتحل أسوأ مشاكل الأداء في اللعبة (Performance Bottlenecks) وبتتعامل مع الداتا ستور والـ Networking كأنك بتتنفسهم."
    ]
  }
];

const colors = {
  bg: "#0d0d16",
  navBg: "rgba(10,10,20,0.8)",
  bgGradient1: "rgba(99,102,241,0.15)",
  bgGradient2: "rgba(16,185,129,0.06)",
  textMain: "#ffffff",
  textMuted: "rgba(255,255,255,0.45)",
  particle: "rgba(255,255,255,0.6)",
  grid: "rgba(255,255,255,0.025)",
  cardBgEnd: "rgba(14,14,24,0.94)",
  cardBgStart: "rgba(18,18,28,0.88)",
  cardHoverStart: "rgba(22,22,32,0.92)",
  cardHoverEnd: "rgba(12,12,22,0.97)",
  borderMuted: "rgba(255,255,255,0.08)",
  cardSkillBg: "rgba(255,255,255,0.04)",
  cardSkillText: "rgba(255,255,255,0.6)",
  scrollbarTrack: "#060610",
  scrollbarThumb: "rgba(255,255,255,0.1)",
  shadow: "rgba(0,0,0,0.4)"
};

function ParticleField() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.4 + 0.05,
    dur: Math.random() * 8 + 4,
    delay: Math.random() * 6,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: colors.particle,
            opacity: p.opacity,
            animation: `float ${p.dur}s ease-in-out ${p.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

function GridLines() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        backgroundImage:
          `linear-gradient(${colors.grid} 1px, transparent 1px), linear-gradient(90deg, ${colors.grid} 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }}
    />
  );
}

function Card({ card, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const time = setTimeout(() => setMounted(true), index * 120 + 300);
    return () => clearTimeout(time);
  }, [index]);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "20px",
        padding: "2px",
        background: hovered
          ? `linear-gradient(135deg, ${card.color}, transparent 60%)`
          : `linear-gradient(135deg, ${card.border}, transparent 60%)`,
        boxShadow: hovered
          ? `0 0 50px ${card.glow}, 0 20px 60px ${card.shadowBase}, inset 0 1px 0 rgba(255,255,255,0.1)`
          : `0 0 20px ${card.shadowBase}, 0 8px 32px ${colors.shadow}`,
        transform: hovered ? "translateY(-12px) scale(1.03)" : mounted ? "translateY(0) scale(1)" : "translateY(30px) scale(0.96)",
        opacity: mounted ? 1 : 0,
        transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
        cursor: "pointer", // Added pointer cursor since it's clickable
      }}
    >
      <div
        style={{
          borderRadius: "18px",
          background: hovered
            ? `linear-gradient(145deg, ${colors.cardHoverStart} 0%, ${colors.cardHoverEnd} 100%)`
            : `linear-gradient(145deg, ${colors.cardBgStart} 0%, ${colors.cardBgEnd} 100%)`,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "32px 28px",
          height: "100%",
          overflow: "hidden",
          position: "relative",
          direction: "rtl",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0, // In RTL, gradient on top left fits the aesthetic well
            width: "160px",
            height: "160px",
            borderRadius: "50%",
            background: card.gradient,
            filter: "blur(30px)",
            opacity: hovered ? 1 : 0.5,
            transition: "opacity 0.4s ease",
            transform: "translate(-30%, -30%)",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
            <div>
              <div
                style={{
                  fontFamily: "'Cairo', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "1px",
                  color: card.color,
                  opacity: 0.8,
                  marginBottom: "4px",
                  fontWeight: 700,
                }}
              >
                مستوى — {card.tier}
              </div>
              <div
                style={{
                  fontFamily: "'Cairo', sans-serif",
                  fontSize: "24px",
                  fontWeight: 800,
                  color: colors.textMain,
                  lineHeight: 1.2,
                }}
              >
                {card.rank}
              </div>
            </div>
            <div
              style={{
                fontSize: "28px",
                color: card.color,
                filter: hovered ? `drop-shadow(0 0 12px ${card.color})` : "none",
                transition: "filter 0.3s ease",
                lineHeight: 1,
              }}
            >
              {card.icon}
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              background: `${card.color}18`,
              border: `1px solid ${card.color}40`,
              borderRadius: "6px",
              padding: "4px 10px",
              marginBottom: "20px",
              alignSelf: "flex-start",
            }}
          >
            <span
              style={{
                fontFamily: "'Cairo', sans-serif",
                fontSize: "12px",
                letterSpacing: "1px",
                color: card.color,
                fontWeight: 700,
              }}
            >
              {card.level}
            </span>
          </div>

          <div
            style={{
              fontFamily: "'Cairo', sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              color: colors.textMain,
              marginBottom: "8px",
            }}
          >
            {card.label}
          </div>

          <p
            style={{
              fontFamily: "'Cairo', sans-serif",
              fontSize: "14px",
              color: colors.textMuted,
              lineHeight: 1.8,
              marginBottom: "24px",
              flex: 1,
            }}
          >
            {card.desc}
          </p>

          <div
            style={{
              width: "100%",
              height: "1px",
              background: `linear-gradient(-90deg, ${card.color}50, transparent)`,
              marginBottom: "20px",
            }}
          />

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {card.skills.map((skill) => (
              <span
                key={skill}
                style={{
                  fontFamily: "'Cairo', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: hovered ? card.color : colors.cardSkillText,
                  background: hovered ? `${card.color}15` : colors.cardSkillBg,
                  border: hovered ? `1px solid ${card.color}35` : `1px solid ${colors.borderMuted}`,
                  borderRadius: "6px",
                  padding: "6px 10px",
                  transition: "all 0.2s ease",
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          <div style={{
            marginTop: "20px",
            textAlign: "center",
            fontFamily: "'Cairo', sans-serif",
            fontSize: "13px",
            fontWeight: 700,
            color: card.color,
            opacity: hovered ? 1 : 0.4,
            transition: "all 0.3s ease",
            transform: hovered ? "translateY(0)" : "translateY(4px)"
          }}>
            اضغط للتفاصيل ←
          </div>
        </div>
      </div>
    </div>
  );
}

// Modal component to show details when a card is clicked
function DetailsModal({ card, onClose }) {
  if (!card) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          animation: "fadeIn 0.3s ease forwards"
        }}
      />

      {/* Modal Content */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "700px",
          background: `linear-gradient(145deg, ${colors.cardBgStart} 0%, ${colors.cardBgEnd} 100%)`,
          borderRadius: "24px",
          border: `1px solid ${card.color}60`,
          boxShadow: `0 0 60px ${card.shadowBase}, 0 20px 40px rgba(0,0,0,0.6)`,
          padding: "40px",
          direction: "rtl",
          maxHeight: "90vh",
          overflowY: "auto",
          animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            left: "20px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "20px",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239,68,68,0.2)";
            e.currentTarget.style.borderColor = "rgba(239,68,68,0.5)";
            e.currentTarget.style.color = "#ef4444";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            e.currentTarget.style.color = "#fff";
          }}
        >
          ✕
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
          <div
            style={{
              fontSize: "40px",
              color: card.color,
              filter: `drop-shadow(0 0 16px ${card.color})`,
            }}
          >
            {card.icon}
          </div>
          <div>
            <div style={{ color: card.color, fontSize: "14px", fontWeight: 700, fontFamily: "'Cairo', sans-serif" }}>
              مستوى — {card.tier}
            </div>
            <h2 style={{ fontSize: "32px", fontWeight: 800, color: colors.textMain, fontFamily: "'Cairo', sans-serif", margin: 0 }}>
              {card.rank} ({card.level})
            </h2>
          </div>
        </div>

        <div style={{ width: "100%", height: "1px", background: `linear-gradient(-90deg, ${card.color}80, transparent)`, marginBottom: "30px" }} />

        <h3 style={{ fontSize: "22px", fontWeight: 700, color: card.color, fontFamily: "'Cairo', sans-serif", marginBottom: "20px" }}>
          {card.detailsTitle}
        </h3>

        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
          {card.details.map((detail, idx) => (
            <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "12px", fontFamily: "'Cairo', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.85)", lineHeight: 1.8 }}>
              <div style={{
                minWidth: "8px",
                height: "8px",
                borderRadius: "50%",
                background: card.color,
                marginTop: "10px",
                boxShadow: `0 0 8px ${card.color}`
              }} />
              <div>{detail}</div>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [titleVisible, setTitleVisible] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setTitleVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { 
          background: ${colors.bg}; 
          color: ${colors.textMain};
          font-family: 'Cairo', sans-serif;
        }
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px); }
          100% { transform: translateY(-20px) translateX(8px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        ::selection { background: rgba(99,102,241,0.4); color: white; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: ${colors.scrollbarTrack}; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          background: `radial-gradient(ellipse 80% 60% at 50% -10%, ${colors.bgGradient1} 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, ${colors.bgGradient2} 0%, transparent 50%), ${colors.bg}`,
          position: "relative",
          overflow: "hidden",
          direction: "rtl",
        }}
      >
        <ParticleField />
        <GridLines />

        {/* Top border line */}
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.8), rgba(16,185,129,0.8), transparent)",
            zIndex: 50,
          }}
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "1400px", margin: "0 auto", padding: "0 32px 80px" }}>
          <div
            style={{
              paddingTop: "120px",
              paddingBottom: "80px",
              textAlign: "center",
              transform: titleVisible ? "translateY(0)" : "translateY(20px)",
              opacity: titleVisible ? 1 : 0,
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: colors.cardSkillBg,
                border: `1px solid ${colors.borderMuted}`,
                borderRadius: "100px",
                padding: "8px 24px",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#10B981",
                  animation: "pulse-glow 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontSize: "14px",
                  letterSpacing: "1px",
                  color: colors.textMuted,
                  fontWeight: 700,
                }}
              >
                نظام التقييم
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(48px, 8vw, 88px)",
                fontWeight: 800,
                color: colors.textMain,
                lineHeight: 1.2,
                marginBottom: "24px",
              }}
            >
              مستويات
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #6366F1 0%, #3B82F6 30%, #10B981 60%, #F59E0B 80%, #EF4444 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                المبرمجين
              </span>
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: colors.textMuted,
                maxWidth: "600px",
                margin: "0 auto 40px auto",
                lineHeight: 1.8,
                fontWeight: 600,
              }}
            >
              أربع مستويات من الاحتراف. من أول ما تفهم اللوجيك والأساسيات لحد ما تبقى برنس في هندسة السيرفرات والفيزياء المعقدة والـ Garbage Collection.
            </p>

            <a
              href="https://discord.com/invite/arab-dev-hub-1291109037261197433"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "16px 40px",
                background: "linear-gradient(135deg, #6366F1 0%, #3B82F6 100%)",
                color: "#ffffff",
                fontSize: "18px",
                fontWeight: 800,
                textDecoration: "none",
                borderRadius: "14px",
                boxShadow: "0 10px 30px rgba(99,102,241,0.3)",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(99,102,241,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(99,102,241,0.3)";
              }}
            >
              قدم دلوقتي معانا
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {cardsData.map((card, i) => (
              <Card
                key={card.rank}
                card={card}
                index={i}
                onClick={() => setSelectedCard(card)}
              />
            ))}
          </div>
        </div>

        <DetailsModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
        />
      </div>
    </>
  );
}