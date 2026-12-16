import React, { useState } from "react";

function About() {
  const [hoveredBox, setHoveredBox] = useState(null);

  const highlights = [
    {
      title: "Library, Play & Uninstall",
      desc: "Claim free games or complete checkout to unlock instant Play in your Library, and uninstall titles anytime you want.",
    },
    {
      title: "Safe Gifting & Checkout",
      desc: "Send gifts to a friend's name and email with a private Gift PIN, or buy safely with phone/email verification and instant receipts.",
    },
    {
      title: "Wishlist & Live Alerts",
      desc: "Save favorites to Wishlist, filter by genre or deal status, pre-register upcoming games, and track pending or successful payments.",
    },
  ];

  return (
    <section
      id="about"
      style={{
        backgroundColor: "#050505",
        color: "#ffffff",
        padding: "64px 24px",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        scrollMarginTop: "72px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <span
          style={{
            display: "inline-block",
            backgroundColor: "rgba(255, 23, 68, 0.16)",
            color: "#ff4d6d",
            padding: "5px 12px",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "12px",
          }}
        >
          About Game Zone
        </span>

        <h2 style={{ fontSize: "32px", fontWeight: 700, marginBottom: "14px" }}>
          Built for Instant Play, Safe Gifting &amp; Full Control
        </h2>

        <p
          style={{
            color: "#b8b8c2",
            fontSize: "16px",
            lineHeight: 1.7,
            maxWidth: "760px",
            marginBottom: "36px",
          }}
        >
          Game Zone brings together Action, Shooter, Racing, and Adventure titles
          with smart sorting, personal wishlists, live payment and offer alerts,
          an easy Library with Play and Uninstall controls, and PIN-protected
          gifting for PC and Mobile players.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {highlights.map((item, index) => {
            const isHovered = hoveredBox === index;

            return (
              <div
                key={item.title}
                onMouseEnter={() => setHoveredBox(index)}
                onMouseLeave={() => setHoveredBox(null)}
                style={{
                  backgroundColor: isHovered ? "#181014" : "#111115",
                  border: isHovered
                    ? "1px solid rgba(255, 23, 68, 0.85)"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "22px",
                  transform: isHovered ? "scale(1.05)" : "scale(1)",
                  boxShadow: isHovered
                    ? "0 0 24px rgba(255, 23, 68, 0.45), 0 14px 30px rgba(255, 23, 68, 0.28)"
                    : "0 4px 12px rgba(0, 0, 0, 0.3)",
                  transition:
                    "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease, background-color 0.3s ease",
                }}
              >
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    marginBottom: "8px",
                    color: "#ffffff",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "#a1a1aa",
                    fontSize: "14px",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;