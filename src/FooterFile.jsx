import React, { useState } from "react";
import "./FooterFile.css";
import logoImg from "./assets/logo.png";
import {
  FaYoutube,
  FaInstagram,
  FaDiscord,
  FaTelegramPlane,
  FaTiktok,
} from "react-icons/fa";

function FooterFile() {
  const [brandHovered, setBrandHovered] = useState(false);
  const [alertEmail, setAlertEmail] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("PC");
  const [subscribed, setSubscribed] = useState(false);
  const [activeSocial, setActiveSocial] = useState("");
  const [selectedLabel, setSelectedLabel] = useState("");

  const platforms = ["PC", "Mobile", "Xbox", "PlayStation"];

  const socialLinks = [
    { name: "YouTube", icon: <FaYoutube /> },
    { name: "Instagram", icon: <FaInstagram /> },
    { name: "Discord", icon: <FaDiscord /> },
    { name: "Telegram", icon: <FaTelegramPlane /> },
    { name: "TikTok", icon: <FaTiktok /> },
  ];

  const handleSectionScroll = (e, sectionId) => {
    e.preventDefault();
    window.history.replaceState(null, "", `#${sectionId}`);

    const target = document.getElementById(sectionId);
    if (target) {
      const yOffset = -72;
      const y =
        target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSocialClick = (e, name) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveSocial(name);
  };

  const handleStaticClick = (e, label) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedLabel(label);
  };

  const handleAlertSubmit = (e) => {
    e.preventDefault();
    if (!alertEmail.trim()) return;
    setSubscribed(true);
    setAlertEmail("");
  };

  const renderFooterItem = (item) => {
    if (item.type === "top") {
      return (
        <a href="#top" onClick={scrollToTop}>
          {item.label}
        </a>
      );
    }
    if (item.type === "section" && item.target) {
      return (
        <a
          href={`#${item.target}`}
          onClick={(e) => handleSectionScroll(e, item.target)}
        >
          {item.label}
        </a>
      );
    }
    return (
      <span
        className={`gz-footer-static-item ${
          selectedLabel === item.label ? "is-selected" : ""
        }`}
        onClick={(e) => handleStaticClick(e, item.label)}
      >
        {item.label}
      </span>
    );
  };

  const columns = [
    {
      heading: "GAME ZONE",
      items: [
        { label: "Arena Home", type: "section", target: "home" },
        { label: "About Storefront", type: "section", target: "about" },
        { label: "Explore All Games", type: "section", target: "explore" },
        { label: "Jump to Top", type: "top" },
      ],
    },
    {
      heading: "GENRES",
      items: [
        { label: "Action & RPGs", type: "section", target: "explore" },
        { label: "Tactical Shooters", type: "section", target: "explore" },
        { label: "Street & Drift Racing", type: "section", target: "explore" },
        { label: "Open-World Adventure", type: "section", target: "explore" },
      ],
    },
    {
      heading: "VAULT & CARE",
      items: [
        { label: "PIN Gift Pass", type: "static" },
        { label: "Free & Discount Deals", type: "static" },
        { label: "Player Support", type: "section", target: "contact" },
        { label: "Terms, Privacy & Security", type: "static" },
      ],
    },
  ];

  return (
    <footer className="gz-footer" id="footer">
      <div className="gz-footer-container">
        {/* Left Brand & Legal Column */}
        <div className="gz-footer-left">
          <div className="gz-footer-brand-row">
            <img
              src={logoImg}
              alt="Game Zone Logo"
              className="gz-footer-logo"
            />
            <div>
              <h2
                className={`gz-footer-brand ${brandHovered ? "is-hovered" : ""}`}
                onMouseEnter={() => setBrandHovered(true)}
                onMouseLeave={() => setBrandHovered(false)}
              >
                GAME ZONE
              </h2>
              <p className="gz-footer-tagline">ENTER THE GAME. OWN THE BATTLE.</p>
            </div>
          </div>

          <p className="gz-footer-note">
            &copy; 2026 GAME ZONE &mdash; Built for Speed, Precision &amp; Play.
            All game names, visuals, and platform marks belong to their
            respective owners.
          </p>

          <div className="gz-social-icons" aria-label="Community links">
            {socialLinks.map((item) => (
              <button
                key={item.name}
                type="button"
                aria-label={item.name}
                title={item.name}
                className={activeSocial === item.name ? "is-active" : ""}
                onClick={(e) => handleSocialClick(e, item.name)}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Right 4-Column Grid */}
        <div className="gz-footer-cols">
          {columns.map((col) => (
            <div className="gz-footer-col" key={col.heading}>
              <h3 className="gz-footer-heading">{col.heading}</h3>
              <ul className="gz-footer-links">
                {col.items.map((item) => (
                  <li key={item.label}>{renderFooterItem(item)}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Preserved Drop Alerts */}
          <div className="gz-footer-col gz-footer-alerts">
            <h3 className="gz-footer-heading">DROP ALERTS</h3>
            <p className="gz-alerts-copy">
              Get alerts for new game releases.
            </p>

            <form className="gz-alerts-form" onSubmit={handleAlertSubmit}>
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={alertEmail}
                onChange={(e) => {
                  setAlertEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
              />
              <button type="submit">Join</button>
            </form>

            {subscribed && (
              <p className="gz-alerts-success">
                ✓ Drop alerts activated for {selectedPlatform}!
              </p>
            )}

            <div className="gz-platform-tags">
              {platforms.map((platform) => (
                <button
                  key={platform}
                  type="button"
                  className={selectedPlatform === platform ? "active" : ""}
                  onClick={() => setSelectedPlatform(platform)}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterFile;