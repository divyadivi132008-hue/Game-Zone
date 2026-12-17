import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import Vampir from "./assets/Vampir.jpg";
import NevernesstoEverness from "./assets/NevernesstoEverness.jpg";
import LeagueofLegends from "./assets/LeagueofLegends.jpg";
import Endfield from "./assets/Endfield.jpg";
import WutheringWaves from "./assets/WutheringWaves.jpg";

import vampirTrailer from "./assets/Vampir.mp4";
import nteTrailer from "./assets/NevernesstoEverness.mp4";
import lolTrailer from "./assets/LeagueofLegends.mp4";
import endfieldTrailer from "./assets/Endfield.mp4";
import wutheringTrailer from "./assets/WutheringWaves.mp4";

function CarouselFile({ onDiscoverGame }) {
  const slides = [
    {
      id: 1,
      title: "Vampir",
      description:
        "Fast-paced dark fantasy action with intense night combat, crimson abilities, and gothic boss encounters.",
      genre: "Dark Fantasy • Action RPG",
      players: "Single-player / Co-op",
      mode: "Online & Offline",
      rating: "4.8 / 5",
      image: Vampir,
      trailer: vampirTrailer,
      position: "center 22%",
    },
    {
      id: 2,
      title: "Neverness to Everness",
      description:
        "Explore a vibrant supernatural city filled with anomalies, urban mysteries, and stylish supernatural combat.",
      genre: "Open World • Action RPG",
      players: "Single-player",
      mode: "Online",
      rating: "4.7 / 5",
      image: NevernesstoEverness,
      trailer: nteTrailer,
      position: "center 22%",
    },
    {
      id: 3,
      title: "League of Legends",
      description:
        "Team up in competitive 5v5 arenas with strategic champions, lane mastery, and high-stakes teamfights.",
      genre: "MOBA • Competitive Strategy",
      players: "5v5 Multiplayer (1–5 Players)",
      mode: "Online Only",
      rating: "4.6 / 5",
      image: LeagueofLegends,
      trailer: lolTrailer,
      position: "center 25%",
    },
    {
      id: 4,
      title: "Arknights: Endfield",
      description:
        "Build frontier outposts, automate industrial grids, and battle across untamed sci-fi worlds.",
      genre: "Sci-Fi • 3D Tactical RPG",
      players: "Single-player",
      mode: "Online",
      rating: "4.8 / 5",
      image: Endfield,
      trailer: endfieldTrailer,
      position: "center 88%",
    },
    {
      id: 5,
      title: "Wuthering Waves",
      description:
        "Roam a vast post-apocalyptic world with fluid combo action, resonance skills, and rapid traversal.",
      genre: "Action RPG • Open World",
      players: "Single-player / Co-op",
      mode: "Online",
      rating: "4.9 / 5",
      image: WutheringWaves,
      trailer: wutheringTrailer,
      position: "center 25%",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMediaHovered, setIsMediaHovered] = useState(false);
  const [isTrailerPlaying, setIsTrailerPlaying] = useState(false);
  const [isShowcaseHovered, setIsShowcaseHovered] = useState(false);
  const [isDiscoverHovered, setIsDiscoverHovered] = useState(false);
  const [isWelcomeBoxHovered, setIsWelcomeBoxHovered] = useState(false);
  const [isRightPanelHovered, setIsRightPanelHovered] = useState(false);
  const [hoveredSpecKey, setHoveredSpecKey] = useState(null);

  const videoRef = useRef(null);
  const currentSlide = slides[activeIndex];

  useEffect(() => {
    if (isShowcaseHovered || isTrailerPlaying) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [slides.length, isShowcaseHovered, isTrailerPlaying]);

  useEffect(() => {
    setIsTrailerPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [activeIndex]);

  const startHoverVideo = () => {
    setIsMediaHovered(true);
    const vid = videoRef.current;
    if (!currentSlide.trailer || !vid) return;

    vid.muted = true;
    vid.playsInline = true;
    vid.currentTime = 0;
    vid.load();

    const promise = vid.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => setIsTrailerPlaying(true))
        .catch(() => setIsTrailerPlaying(false));
    } else {
      setIsTrailerPlaying(true);
    }
  };

  const handleMediaMouseEnter = () => {
    startHoverVideo();
  };

  const handleMediaMouseLeave = () => {
    setIsMediaHovered(false);
    setIsTrailerPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleDiscoverClick = () => {
    if (onDiscoverGame) {
      onDiscoverGame(currentSlide.title);
    }

    const exploreSection =
      document.getElementById("explore") ||
      document.querySelector(".games-section") ||
      document.querySelector(".game-shop-app");

    if (exploreSection) {
      exploreSection.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = "#explore";
    }
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const specItems = [
    { key: "genre", label: "TYPE / GENRE", value: currentSlide.genre, color: "#ffffff" },
    { key: "players", label: "PLAYERS", value: currentSlide.players, color: "#ffffff" },
    { key: "mode", label: "PLAY MODE", value: currentSlide.mode, color: "#ffffff" },
    { key: "rating", label: "RATING", value: `★ ${currentSlide.rating}`, color: "#fbbf24" },
  ];

  return (
    <section
      id="myCarousel"
      onMouseEnter={() => setIsShowcaseHovered(true)}
      onMouseLeave={() => setIsShowcaseHovered(false)}
      style={{
        width: "100%",
        backgroundColor: "#050505",
        paddingTop: "78px",
        paddingRight: "32px",
        paddingBottom: "34px",
        paddingLeft: "32px",
        boxSizing: "border-box",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <div style={{ maxWidth: "1360px", margin: "0 auto" }}>
        {/* WELCOME TO GAME ZONE BOX */}
        <div
          onMouseEnter={() => setIsWelcomeBoxHovered(true)}
          onMouseLeave={() => setIsWelcomeBoxHovered(false)}
          style={{
            marginBottom: "20px",
            padding: "16px 22px",
            borderRadius: "12px",
            backgroundColor: "#0c0c10",
            borderLeft: "4px solid #ff1744",
            borderTop: isWelcomeBoxHovered
              ? "1px solid rgba(255, 23, 68, 0.55)"
              : "1px solid rgba(255, 255, 255, 0.07)",
            borderRight: isWelcomeBoxHovered
              ? "1px solid rgba(255, 23, 68, 0.55)"
              : "1px solid rgba(255, 255, 255, 0.07)",
            borderBottom: isWelcomeBoxHovered
              ? "1px solid rgba(255, 23, 68, 0.55)"
              : "1px solid rgba(255, 255, 255, 0.07)",
            transform: isWelcomeBoxHovered ? "scale(1.012)" : "scale(1)",
            boxShadow: isWelcomeBoxHovered
              ? "0 0 24px rgba(255, 23, 68, 0.35), 0 12px 28px rgba(0, 0, 0, 0.7)"
              : "0 8px 20px rgba(0, 0, 0, 0.45)",
            transition:
              "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
          }}
        >
          <h2
            style={{
              margin: "0 0 6px",
              color: "#ffffff",
              fontSize: "21px",
              fontWeight: 800,
              letterSpacing: "0.5px",
            }}
          >
            Welcome to Game Zone
          </h2>
          <p
            style={{
              margin: 0,
              color: "#d1d5db",
              fontSize: "13.8px",
              lineHeight: 1.5,
            }}
          >
            Discover your next adventure! Explore a world of exciting games, uncover hidden gems, experience thrilling gameplay, and find the perfect games to match your style. Your ultimate gaming destination starts here!
          </p>
        </div>

        {/* MAIN SHOWCASE FRAME */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.55fr) minmax(300px, 0.78fr)",
            gap: "22px",
            alignItems: "stretch",
            backgroundColor: "#0c0c10",
            border: "1px solid rgba(255, 23, 68, 0.32)",
            borderRadius: "14px",
            padding: "16px",
            boxShadow:
              "0 0 18px rgba(255, 23, 68, 0.22), 0 18px 45px rgba(0, 0, 0, 0.75)",
          }}
        >
          {/* LEFT: IMAGE / TRAILER SHOWCASE */}
          <div
            onMouseEnter={handleMediaMouseEnter}
            onMouseLeave={handleMediaMouseLeave}
            style={{
              position: "relative",
              height: "450px",
              borderRadius: "10px",
              overflow: "hidden",
              backgroundColor: "#07070a",
              border: isMediaHovered
                ? "1px solid rgba(255, 23, 68, 0.75)"
                : "1px solid rgba(255, 255, 255, 0.1)",
              transition: "border-color 0.25s ease",
            }}
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: currentSlide.position,
                display: isMediaHovered && isTrailerPlaying ? "none" : "block",
                transform:
                  isMediaHovered && !isTrailerPlaying ? "scale(1.03)" : "scale(1)",
                transition: "transform 0.35s ease",
              }}
            />

            {currentSlide.trailer && (
              <video
                key={`${currentSlide.id}-${activeIndex}`}
                ref={videoRef}
                src={currentSlide.trailer}
                poster={currentSlide.image}
                muted
                loop
                playsInline
                preload="auto"
                onCanPlay={() => {
                  if (isMediaHovered && videoRef.current) {
                    videoRef.current
                      .play()
                      .then(() => setIsTrailerPlaying(true))
                      .catch(() => {});
                  }
                }}
                onPlaying={() => setIsTrailerPlaying(true)}
                onError={() => setIsTrailerPlaying(false)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: isMediaHovered && isTrailerPlaying ? "block" : "none",
                }}
              />
            )}

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous slide"
              style={{
                position: "absolute",
                left: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 7,
                border: "none",
                background: "transparent",
                color: "#ffffff",
                fontSize: "30px",
                lineHeight: 1,
                cursor: "pointer",
                padding: "4px",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.85)",
              }}
            >
              ‹
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next slide"
              style={{
                position: "absolute",
                right: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 7,
                border: "none",
                background: "transparent",
                color: "#ffffff",
                fontSize: "30px",
                lineHeight: 1,
                cursor: "pointer",
                padding: "4px",
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.85)",
              }}
            >
              ›
            </button>

            {/* Centered 5 Slide Dots Only */}
            <div
              style={{
                position: "absolute",
                bottom: "14px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 7,
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  style={{
                    width: activeIndex === idx ? "22px" : "9px",
                    height: "9px",
                    borderRadius: "999px",
                    border: "none",
                    backgroundColor:
                      activeIndex === idx ? "#ff1744" : "rgba(255,255,255,0.55)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: FEATURED GAME PANEL */}
          <div
            onMouseEnter={() => setIsRightPanelHovered(true)}
            onMouseLeave={() => setIsRightPanelHovered(false)}
            style={{
              backgroundColor: "#121217",
              borderRadius: "10px",
              border: "1px solid rgba(255, 255, 255, 0.09)",
              outline: isRightPanelHovered ? "1px solid #ff1744" : "1px solid transparent",
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "14px",
              transition: "outline-color 0.2s ease",
            }}
          >
            <div>
              <div
                style={{
                  color: "#ff4d6d",
                  fontSize: "12px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  marginBottom: "6px",
                }}
              >
                Featured Game
              </div>

              <h3
                style={{
                  color: "#ffffff",
                  fontSize: "24px",
                  fontWeight: 800,
                  margin: "0 0 10px",
                  lineHeight: 1.2,
                }}
              >
                {currentSlide.title}
              </h3>

              <p
                style={{
                  color: "#d1d5db",
                  fontSize: "13.8px",
                  lineHeight: 1.55,
                  margin: "0 0 16px",
                }}
              >
                {currentSlide.description}
              </p>

              {/* Specs Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  backgroundColor: "#0b0b0f",
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                {specItems.map((spec) => {
                  const isSpecHovered = hoveredSpecKey === spec.key;
                  return (
                    <div
                      key={spec.key}
                      onMouseEnter={() => setHoveredSpecKey(spec.key)}
                      onMouseLeave={() => setHoveredSpecKey(null)}
                      style={{
                        padding: "8px 10px",
                        borderRadius: "6px",
                        outline: isSpecHovered ? "1px solid #ff1744" : "1px solid transparent",
                        transition: "outline-color 0.2s ease",
                      }}
                    >
                      <div style={{ color: "#9ca3af", fontSize: "11px" }}>{spec.label}</div>
                      <div
                        style={{
                          color: spec.color,
                          fontSize: spec.key === "rating" ? "13px" : "12.5px",
                          fontWeight: spec.key === "rating" ? 700 : 600,
                          marginTop: "2px",
                        }}
                      >
                        {spec.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleDiscoverClick}
              onMouseEnter={() => setIsDiscoverHovered(true)}
              onMouseLeave={() => setIsDiscoverHovered(false)}
              style={{
                width: "100%",
                backgroundColor: isDiscoverHovered ? "#ff2a55" : "#ff1744",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                padding: "12px 18px",
                fontWeight: 700,
                fontSize: "14.5px",
                cursor: "pointer",
                transform: isDiscoverHovered ? "scale(1.05)" : "scale(1)",
                boxShadow: "none",
                transition: "transform 0.25s ease, background-color 0.25s ease",
              }}
            >
              Discover Now →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarouselFile;