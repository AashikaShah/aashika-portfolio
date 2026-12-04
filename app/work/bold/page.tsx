"use client";

import { motion } from "framer-motion";
import React from "react";

/* ── FADE UP ─────────────────────────────────────────────── */
function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay }}
    >
      {children}
    </motion.div>
  );
}

/* ── BLOB ────────────────────────────────────────────────── */
function Blob({ top, left, right, bottom, size = 320 }: {
  top?: string; left?: string; right?: string; bottom?: string; size?: number;
}) {
  return (
    <div aria-hidden style={{
      position: "absolute",
      top, left, right, bottom,
      width: size,
      height: size,
      borderRadius: "62% 38% 55% 45% / 48% 60% 40% 52%",
      background: "rgba(190,180,210,0.30)",
      pointerEvents: "none",
      zIndex: 0,
      filter: "blur(2px)",
    }} />
  );
}

/* ── PHOTO ───────────────────────────────────────────────── */
function Photo({
  label,
  w = "100%",
  h = 200,
  rotate = 0,
  accent = "#C4B8D8",
  isPolaroid = false,
  src = "",
}: {
  label: string;
  w?: string | number;
  h?: number;
  rotate?: number;
  accent?: string;
  isPolaroid?: boolean;
  src?: string;
}) {
  if (isPolaroid) {
    return (
      <div style={{
        transform: `rotate(${rotate}deg)`,
        background: "#fff",
        padding: "10px 10px 40px 10px",
        boxShadow: "2px 4px 12px rgba(0,0,0,0.15)",
        display: "inline-block",
      }}>
        <div style={{
          width: w,
          height: h,
          background: accent + "33",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          {src ? (
            <img src={src} alt={label} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%" }} />
          ) : (
            <span style={{ fontSize: 12, color: "#aaa" }}>{label}</span>
          )}
        </div>
      </div>
    );
  }
  return (
    <div style={{
      width: w, height: h,
      background: accent + "22",
      borderRadius: 12,
      overflow: "hidden",
      display: "flex", alignItems: "center", justifyContent: "center",
      transform: `rotate(${rotate}deg)`,
    }}>
      {src ? (
        <img src={src} alt={label} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%" }} />
      ) : (
        <span style={{ fontSize: 12, color: "#aaa" }}>{label}</span>
      )}
    </div>
  );
}

/* ── PAPERCLIP SVG ───────────────────────────────────────── */
function Paperclip() {
  return (
    <svg width="24" height="48" viewBox="0 0 24 48" fill="none"
      style={{ display: "block", margin: "0 auto -4px" }}>
      <path
        d="M12 4 C6 4 4 8 4 13 L4 35 C4 41 7 45 12 45 C17 45 20 41 20 35 L20 14 C20 10 18 7 14 7 C10 7 8 10 8 14 L8 34 C8 37 10 39 12 39 C14 39 16 37 16 34 L16 15"
        stroke="#AAA" strokeWidth="2.2" strokeLinecap="round" fill="none"
      />
    </svg>
  );
}

/* ── WORK CARD ───────────────────────────────────────────── */
function WorkCard({ title, subtitle, symbol, topColor, rotate = 0 }: {
  title: string; subtitle: string; symbol: string; topColor: string; rotate?: number;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `rotate(${rotate}deg)` }}>
      <Paperclip />
      <div style={{
        background: "#fff", borderRadius: "0 0 10px 10px",
        borderTop: `5px solid ${topColor}`,
        padding: "1.5rem", boxShadow: "0 4px 18px rgba(0,0,0,0.1)",
        width: "100%", minHeight: 220,
      }}>
        <div style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "0.75rem" }}>{symbol}</div>
        <h3 style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "1.3rem", fontWeight: 400, color: "#1A1A2A",
          textAlign: "center", marginBottom: "0.5rem", lineHeight: 1.25,
        }}>
          {title}
        </h3>
        <p style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.68rem", letterSpacing: "0.08em",
          color: topColor, textAlign: "center", lineHeight: 1.6,
        }}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   ✏️ EASY EDIT ZONE — everything you'll usually change is here
   ══════════════════════════════════════════════════════════
   HOW TO ADD A PHOTO (works for every list below):
   1. Drop the image into /public/images/bold/
   2. Type its path in src, e.g. src: "/images/bold/retreat.jpg"
   3. Leave src as "" to show an empty placeholder frame
   ══════════════════════════════════════════════════════════ */

/* 🎨 Text colors — change these two to make all body text darker/lighter */
const TEXT_BODY = "#1A1A2A"; // paragraphs & notes (near-black)
const TEXT_SOFT = "#3A3A4A"; // small labels, closing line & footer (dark gray)

/* 📄 Resume — put the PDF directly in /public/ */
const RESUME_PATH = "/public/Shah_Aashika_Resume.pdf";

/* 📸 Year 2 — each block = text + its photo, sides alternate automatically:
     1st block: text ── photo
     2nd block: photo ── text
     3rd block: text ── photo ...
   heading → small purple title above the text ("" = no title)
   text    → list of paragraphs (each "..." is one paragraph)
   src     → photo path ("" = no photo, text goes full width)
   rotate  → small tilt in degrees
   To reorder, move a whole { ... } block up or down. */
const YEAR2_BLOCKS: { heading: string; text: string[]; src: string; rotate: number }[] = [
  {
    heading: "",
    text: [
      "This semester was full of job applications, a new role on campus, and figuring out what comes after graduation. BOLD became the steady part of my week and the place where I could slow down, learn something useful, and come back to myself.",
    ],
    src: "/images/bold/fullcohort.jpeg",
    rotate: -1.5,
  },
  {
    heading: "Friday sessions",
    text: [
      "Three Friday sessions really stood out to me. Earlier in the semester, the Career Center walked us through interview tips. I was applying for jobs at the same time, so I got to use what I learned almost right away, and I went into my interviews feeling a lot more confident.",
    ],
    src: "/images/bold/Prodev.png",
    rotate: 1.2,
  },
  {
    heading: "",
    text: [
      "Marsha Dawson and Rebecca Coogan Carroll's session on protecting your peace while pursuing your goals came at just the right time. In my last semester, I was overthinking a lot and trying to juggle everything at once. It helped me step back, figure out what actually mattered, and prioritize without losing my peace.",
    ],
    src: "/images/bold/talk.png",
    rotate: -1.0,
  },
  {
    heading: "",
    text: [
      "I also got to meet an alum who works for Corning Inc. It was great to learn from someone connected to a company that is so significant in my field and that makes many of the instruments we use in our biology lab every day.",
    ],
    src: "/images/bold/CorningGlass.png",
    rotate: 1.2,
  },
  {
    heading: "BOLD Retreat",
    text: [
      "What stayed with me from the retreat was hearing about women working in fields that aren't traditionally seen as theirs, and how much they have contributed. It reminded me that leadership often means showing up in spaces where you don't see many people like you, and doing the work anyway.",
      "I also loved watching live glassmaking demonstrations. Glassmaking takes so much precision and patience, and it was inspiring to see the artists turn molten glass into beautiful pieces of art.",
    ],
    src: "/images/bold/art.jpg",
    rotate: -1.2,
  },
  {
    heading: "On campus",
    text: [
      "This semester, I joined a lab as a Learning Assistant. Supporting other students through their lab work has been a different kind of leadership for me, one that is less about having the answers and more about helping someone else find them.",
    ],
    src: "",
    rotate: 0,
  },
  {
    heading: "Career development",
    text: [
      "All of the Friday meetings together built my confidence in myself and, honestly, helped me keep my sanity during a very busy semester.",
    ],
    src: "",
    rotate: 0,
  },
];

/* 🔳 QR code — shown at the very end of the page.
   Put the image in /public/images/bold/ and paste its path in src.
   Leave src as "" to show a placeholder box. */
const QR_CODE = {
  src: "/images/bold/myqr.png",            // e.g. "/images/bold/qr.png"
  caption: "Scan to visit my portfolio",   // text under the QR code
};

/* 🙏 Thank-you section — photo on the left, your note beside it.
   Change src for the photo, note for the words beside it.
   To add a person, copy one { ... } block and change it. */
const MENTORS: { name: string; role: string; src: string; rotate: number; accent: string; note: string }[] = [
  {
    name: "Prof. Te-Wen Lo",
    role: "My IC BOLD Sponsor",
    src: "/images/bold/te-wen.jpg",
    rotate: -2,
    accent: "#D4A8B8",
    note: "Prof. Te-Wen Lo is truly one of the most incredible human beings I know. She has helped me in so many ways, from helping me sort through my thoughts and calming me down when I overthink to being there whenever I need advice. She has supported me consistently throughout my job application process, and I really love how she cares for her students and always puts their well-being first. I appreciate her so much, and whatever little success I have in life, I will owe a great deal of it to her.",
  },
  {
    name: "Elizabeth Reilly",
    role: "My BOLD Mentor",
    src: "/images/bold/elizabeth.png",
    rotate: 2,
    accent: "#A8C4D4",
    note: "Elizabeth Reilly has been a greatmentor to me. She has generously given her time and guidance to help me navigate the challenges of job applications and interviews.",
  },
];

const THANKFUL: { name: string; role: string; src: string; rotate: number; accent: string; note: string }[] = [
  {
    name: "Mish Lenhart",
    role: "Program Director, BOLD Women's Leadership Network",
    src: "/images/bold/mish.jpeg",
    rotate: -1.5,
    accent: "#C4D4A8",
    note: "Mish Lenhart has been so loving, kind, and supportive throughout my time in BOLD. I am truly grateful for her decision to bring me into the program. It has meant more to me than I can put into words.",
  },
];

/* ── ACKNOWLEDGEMENT PERSON: photo + note beside it ─────── */
function ThanksPerson({ name, role, src, rotate, accent, note }: {
  name: string; role: string; src: string; rotate: number; accent: string; note: string;
}) {
  return (
    <div className="thanks-person" style={{
      display: "flex", alignItems: "center", gap: "1.8rem",
      maxWidth: 560, width: "100%", textAlign: "left",
    }}>
      <div style={{ flexShrink: 0 }}>
        <Photo label={name} w={160} h={200} rotate={rotate} accent={accent} src={src} isPolaroid />
      </div>
      <div>
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontStyle: "italic", fontSize: "1.25rem",
          color: "#1A1A2A", marginBottom: role ? "0.2rem" : "0.6rem",
        }}>
          {name}
        </p>
        {role && (
          <p style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontSize: "0.58rem", letterSpacing: "0.28em",
            textTransform: "uppercase", color: "#A87EC8",
            marginBottom: "0.6rem",
          }}>
            {role}
          </p>
        )}
        <p style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          fontSize: "0.88rem", lineHeight: 1.75,
          color: TEXT_BODY,
        }}>
          {note}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════════════════════ */
export default function BoldPage() {
  return (
    <main style={{ backgroundColor: "#F7F3FA", color: "#1A1A2A", overflowX: "hidden" }}>

      {/* ── 1. HERO ─────────────────────────────────────── */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", textAlign: "center",
        padding: "8rem 2rem 6rem", position: "relative",
        background: "linear-gradient(160deg, #EDE6F5 0%, #F7F3FA 100%)",
        overflow: "hidden",
      }}>
        <Blob top="-80px" left="-100px" size={380} />
        <Blob bottom="-60px" right="-80px" size={300} />
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <p style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontSize: "0.58rem", letterSpacing: "0.5em",
            textTransform: "uppercase", color: "#A87EC8", marginBottom: "1rem",
          }}>
            BOLD Women&apos;s Leadership Network · Ithaca College
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 7rem)", fontWeight: 300,
            color: "#1A1A2A", letterSpacing: "-0.03em",
            lineHeight: 0.92, marginBottom: "2.5rem",
          }}>
            Aashika Shah<br />
            <span style={{ color: "#A87EC8" }}>BOLD Leadership Scholar</span>
          </h1>
          <div style={{ maxWidth: 520, margin: "0 auto" }}>
            <Photo label="boldhero.jpg" h={320} src="/images/bold/boldhero.JPG" />
          </div>
        </motion.div>
      </section>

      {/* ── 2. INTRO ────────────────────────────────────── */}
      <section style={{
        padding: "6rem 2rem", background: "#EDE8F5",
        position: "relative", overflow: "hidden",
      }}>
        <Blob top="-60px" right="-80px" size={260} />
        <FadeUp>
          <div style={{
            maxWidth: 720, margin: "0 auto", textAlign: "center",
            position: "relative", zIndex: 1,
          }}>
            <p style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(1.2rem, 2vw, 1.65rem)", lineHeight: 1.8,
              color: TEXT_BODY,
            }}>
              Being part of the BOLD Women&apos;s Leadership Network has been a transformative experience
              in my academic and personal journey. With aspirations in biology, neuroscience, and
              nutrition, I sought out this program to grow as a leader, gain confidence in my voice,
              and surround myself with a community of women who inspire and challenge me. This
              portfolio captures the moments, lessons, and relationships that have guided my growth
              through my involvement in the program.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* ── 3a. YEAR 2 REFLECTION — text & photos alternate sides ── */}
      <section style={{
        padding: "5rem 2rem 2rem", background: "#F7F3FA",
        position: "relative", overflow: "hidden",
      }}>
        <Blob top="-40px" right="-60px" size={300} />
        <div className="max-w-[1060px] mx-auto" style={{ position: "relative", zIndex: 1 }}>
          <FadeUp>
            <p style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.58rem", letterSpacing: "0.46em",
              textTransform: "uppercase", color: "#A87EC8",
              marginBottom: "0.75rem",
            }}>
              Year 2 Reflection
            </p>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(1.7rem, 3vw, 2.6rem)", fontWeight: 300,
              color: "#1A1A2A", lineHeight: 1.05,
              letterSpacing: "-0.02em", marginBottom: "2.5rem",
            }}>
              A busy last semester,<br />and learning to stay grounded.
            </h2>
          </FadeUp>

          {/* Rows (edit YEAR2_BLOCKS in the EASY EDIT ZONE at the top) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {YEAR2_BLOCKS.map((b, i) => (
              <FadeUp key={i}>
                <div
                  className="year2-row"
                  style={{
                    display: "flex",
                    flexDirection: i % 2 === 0 ? "row" : "row-reverse", // even → text left, odd → text right
                    alignItems: "center",
                    gap: "3rem",
                  }}
                >
                  {/* TEXT */}
                  <div style={{ flex: 1.3 }}>
                    {b.heading && (
                      <h3 style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        fontSize: "1.3rem", fontWeight: 400, fontStyle: "italic",
                        color: "#A87EC8", marginBottom: "0.5rem",
                      }}>
                        {b.heading}
                      </h3>
                    )}
                    {b.text.map((para, j) => (
                      <p key={j} style={{
                        fontFamily: "var(--font-inter), system-ui, sans-serif",
                        fontSize: "0.93rem", lineHeight: 1.82,
                        color: TEXT_BODY,
                        marginBottom: j < b.text.length - 1 ? "1.2rem" : 0,
                      }}>
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* PHOTO (skipped if src is "") */}
                  {b.src && (
                    <div style={{
                      flex: 1,
                      width: "100%",
                      transform: `rotate(${b.rotate}deg)`,
                      borderRadius: 10,
                      overflow: "hidden",
                    }}>
                      <img
                        src={b.src}
                        alt={b.heading || `Year 2 photo ${i + 1}`}
                        style={{ display: "block", width: "100%", height: 260, objectFit: "cover", objectPosition: "center 30%", borderRadius: 10 }}
                      />
                    </div>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp>
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block", marginTop: "2rem",
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontStyle: "italic", fontSize: "1.2rem",
                color: "#A87EC8", textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              View my resume →
            </a>
          </FadeUp>
        </div>
      </section>

      {/* ── 3. YEAR 1 REFLECTION ─────────────────────── */}
      <section style={{
        padding: "5rem 2rem", background: "#F7F3FA",
        position: "relative", overflow: "hidden",
      }}>
        <Blob top="-40px" left="-60px" size={300} />
        <div className="max-w-[1060px] mx-auto" style={{ position: "relative", zIndex: 1 }}>
          <FadeUp>
            <p style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.58rem", letterSpacing: "0.46em",
              textTransform: "uppercase", color: "#A87EC8",
              marginBottom: "0.75rem",
            }}>
              Year 1 Reflection
            </p>
          </FadeUp>
          <div className="reflection-grid" style={{
            display: "grid", gridTemplateColumns: "1.5fr 1fr",
            gap: "3rem", alignItems: "start", marginTop: "0.5rem",
          }}>
            {/* LEFT — text */}
            <FadeUp>
              <h2 style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(1.7rem, 3vw, 2.6rem)", fontWeight: 300,
                color: "#1A1A2A", lineHeight: 1.05,
                letterSpacing: "-0.02em", marginBottom: "1.6rem",
              }}>
                Showing up, learning to lead,<br />and finding my voice.
              </h2>
              <p style={{
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                fontSize: "0.93rem", lineHeight: 1.82,
                color: TEXT_BODY, marginBottom: "1.2rem",
              }}>
                The Friday workshops reshaped how I think about leadership. Learning to pitch with
                purpose, navigate difficult conversations, and lead with intention gave me language
                for things I had felt but couldn&apos;t articulate. Each session pushed me to be more
                deliberate about how I show up, how I communicate, and what kind of leader I want
                to become.
              </p>
              <div style={{ borderLeft: "3px solid #C4B8D8", paddingLeft: "1.1rem", margin: "1.4rem 0" }}>
                <p style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)",
                  fontStyle: "italic", lineHeight: 1.65, color: "#A87EC8",
                }}>
                  &quot;You don&apos;t need all the answers right now — just focus on
                  doing your best where you are.&quot;
                </p>
              </div>
              <p style={{
                fontFamily: "var(--font-inter), system-ui, sans-serif",
                fontSize: "0.93rem", lineHeight: 1.82,
                color: TEXT_BODY,
              }}>
                This year, I put those lessons into practice by stepping into new roles as a researcher,
                collaborator, and scholar. Each experience challenged me in different ways and pushed me
                to grow beyond what I thought I was capable of.
              </p>
            </FadeUp>

            {/* RIGHT — photos
                ═══════════════════════════════════════════════
                ADD PHOTOS: add a new { rotate, src } line below.
                src    – path under /public  e.g. "/images/bold/event.jpg"
                rotate – tilt in degrees      e.g. -1.5, 1.2, 0
                Leave src as "" to keep a dashed placeholder.
                ═══════════════════════════════════════════════ */}
            <FadeUp delay={0.1}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                {(
                  [
                    { rotate: -1.5, src: "/images/bold/bold-cohort2027.jpeg" },
                    { rotate: 1.2, src: "/images/bold/nin.jpg" },
                    /* ← add more lines here, e.g.:
                    { rotate: 1.0, src: "/images/bold/photo3.jpg" },
                    { rotate: -1.2, src: "/images/bold/photo4.jpg" },
                    */
                  ] as { rotate: number; src: string }[]
                ).map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                      delay: (i % 3) * 0.08,
                    }}
                    style={{
                      transform: `rotate(${p.rotate}deg) translateX(${i % 2 === 0 ? 4 : -4}px)`,
                      borderRadius: 10,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    {p.src ? (
                      <img
                        src={p.src}
                        alt={`Reflection photo ${i + 1}`}
                        style={{ display: "block", width: "100%", height: 240, objectFit: "cover", objectPosition: "center 30%", borderRadius: 10 }}
                      />
                    ) : (
                      <div style={{
                        height: 160,
                        border: "1px dashed rgba(26,26,42,0.15)",
                        borderRadius: 10,
                        background: "rgba(196,184,216,0.08)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <span style={{
                          fontFamily: "var(--font-inter), system-ui, sans-serif",
                          fontSize: "0.9rem", color: "rgba(26,26,42,0.18)",
                        }}>+</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── 4. ACKNOWLEDGEMENTS ──────────────────────────── */}
      <section style={{
        padding: "5rem 2rem 7rem", background: "#EDE8F5",
        position: "relative", overflow: "hidden",
      }}>
        <Blob top="-40px" left="-60px" size={260} />
        <Blob bottom="-40px" right="-60px" size={220} />
        <div className="max-w-[860px] mx-auto" style={{
          position: "relative", zIndex: 1, textAlign: "center",
        }}>
          {/* Label + heading */}
          <FadeUp>
            <p style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.58rem", letterSpacing: "0.46em",
              textTransform: "uppercase", color: "#A87EC8", marginBottom: "0.75rem",
            }}>
              Acknowledgements
            </p>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300,
              color: "#1A1A2A", letterSpacing: "-0.02em",
              lineHeight: 1.05, marginBottom: "3rem",
            }}>
              Thank you.
            </h2>
          </FadeUp>

          {/* ── Mentor & Sponsor ── */}
          <FadeUp delay={0.06}>
            <p style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.6rem", letterSpacing: "0.28em",
              textTransform: "uppercase", color: TEXT_SOFT,
              marginBottom: "1.6rem",
            }}>
              Mentor &amp; Sponsor
            </p>
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              gap: "2.5rem", marginBottom: "1rem",
            }}>
              {/* Edit names/photos/notes in MENTORS at the top */}
              {MENTORS.map((p) => <ThanksPerson key={p.name} {...p} />)}
            </div>
          </FadeUp>

          {/* Divider */}
          <FadeUp delay={0.1}>
            <div style={{
              width: 40, height: 1,
              background: "rgba(168,126,200,0.35)",
              margin: "2rem auto",
            }} />
          </FadeUp>

          {/* ── Also thankful ── */}
          <FadeUp delay={0.14}>
            <p style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.6rem", letterSpacing: "0.28em",
              textTransform: "uppercase", color: TEXT_SOFT,
              marginBottom: "1.6rem",
            }}>
              Also very thankful to
            </p>
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              gap: "2.5rem", marginBottom: "2rem",
            }}>
              {/* Edit names/photos in THANKFUL at the top */}
              {THANKFUL.map((p) => <ThanksPerson key={p.name} {...p} />)}

              {/* BOLD tile */}
              <div style={{
                background: "#C4B8E0", borderRadius: 14,
                width: 180, height: 180,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                padding: "1.2rem",
              }}>
                <p style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "2.2rem", fontWeight: 900,
                  color: "#fff", letterSpacing: "0.05em", marginBottom: "0.2rem",
                }}>
                  BOLD
                </p>
                <p style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "0.48rem", letterSpacing: "0.16em",
                  textTransform: "uppercase", color: "rgba(255,255,255,0.75)",
                  textAlign: "center", lineHeight: 1.5,
                }}>
                  Women&apos;s<br />Leadership Network
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Closing */}
          <FadeUp delay={0.18}>
            <p style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)", fontWeight: 300,
              color: TEXT_SOFT, fontStyle: "italic",
              marginBottom: "3rem",
            }}>
              &amp; everybody involved in the program!
            </p>

            {/* QR code (edit QR_CODE in the EASY EDIT ZONE at the top) */}
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center",
              marginBottom: "3rem",
            }}>
              <div style={{
                width: 140, height: 140,
                background: "#fff", borderRadius: 12,
                padding: 10,
                boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {QR_CODE.src ? (
                  <img
                    src={QR_CODE.src}
                    alt="QR code"
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                ) : (
                  <div style={{
                    width: "100%", height: "100%",
                    border: "1px dashed rgba(26,26,42,0.25)",
                    borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{
                      fontFamily: "var(--font-inter), system-ui, sans-serif",
                      fontSize: "0.7rem", color: TEXT_SOFT,
                    }}>QR code</span>
                  </div>
                )}
              </div>
              {QR_CODE.caption && (
                <p style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  fontSize: "0.7rem", letterSpacing: "0.08em",
                  color: TEXT_SOFT, marginTop: "0.8rem",
                }}>
                  {QR_CODE.caption}
                </p>
              )}
            </div>

            <p style={{
              fontFamily: "var(--font-inter), system-ui, sans-serif",
              fontSize: "0.56rem", letterSpacing: "0.38em",
              textTransform: "uppercase", color: TEXT_SOFT,
            }}>
              Aashika Shah · BOLD Leadership Scholar · Year 2
            </p>
          </FadeUp>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 760px) {
          .reflection-grid,
          .year2-grid {
            grid-template-columns: 1fr !important;
          }
          .year2-row {
            flex-direction: column !important;
            gap: 1.5rem !important;
          }
          .thanks-person {
            flex-direction: column !important;
            text-align: center !important;
          }
        }
      `}</style>
    </main>
  );
}
