import React, { useState, useRef, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { FaBell, FaHeart } from "react-icons/fa";
import "./Nav.css";
import logoImg from "./assets/logo.png";

import CarouselFile from "./CarouselFile";
import About from "./About";
import Explore from "./Explore";
import Contact from "./Contact";

import AsphaltVid from "./assets/Asphalt.mp4";
import BloodstainedVid from "./assets/Bloodstained.mp4";
import BotanymanorVid from "./assets/Botanymanor.mp4";
import BreadFredVid from "./assets/BreadFred.mp4";
import CozyGroveVid from "./assets/Cozy-Grove.mp4";
import EndfieldVid from "./assets/Endfield.mp4";
import EternightsVid from "./assets/Eternights.mp4";
import FortniteVid from "./assets/Fortnite.mp4";
import GenshinVid from "./assets/Genshin.mp4";
import LeagueofLegendsVid from "./assets/LeagueofLegends.mp4";
import NevernesstoEvernessVid from "./assets/NevernesstoEverness.mp4";
import PetitPlanetVid from "./assets/PetitPlanet.mp4";
import SpeeddriftersVid from "./assets/Speeddrifters.mp4";
import StyxVid from "./assets/Styx.mp4";
import TrineVid from "./assets/Trine.mp4";
import Trine2Vid from "./assets/Trine2.mp4";
import Trine3Vid from "./assets/Trine3.mp4";
import Trine4Vid from "./assets/Trine4.mp4";
import ValorantVid from "./assets/Valorant.mp4";
import VampirVid from "./assets/Vampir.mp4";
import WherewindsmeetVid from "./assets/Wherewindsmeet.mp4";
import WutheringWavesVid from "./assets/WutheringWaves.mp4";
import AnantaVid from "./assets/Ananta.mp4";
import Cyberpunk2077Vid from "./assets/Cyberpunk 2077.mp4";
import FrostyFestVid from "./assets/Frosty Fest.mp4";
import Gta5Vid from "./assets/GTA 5.mp4";
import Gta6Vid from "./assets/GTA 6.mp4";
import GtaSanandreasVid from "./assets/GTA Sanandreas.mp4";
import GtaViceCityVid from "./assets/GTA Vice city.mp4";

const GAME_VIDEOS = {
  Asphalt: AsphaltVid,
  Bloodstained: BloodstainedVid,
  Botanymanor: BotanymanorVid,
  BreadFred: BreadFredVid,
  "Cozy-Grove": CozyGroveVid,
  Endfield: EndfieldVid,
  Eternights: EternightsVid,
  Fortnite: FortniteVid,
  Genshin: GenshinVid,
  "League of Legends": LeagueofLegendsVid,
  "Neverness to Everness": NevernesstoEvernessVid,
  PetitPlanet: PetitPlanetVid,
  Styx: StyxVid,
  Trine: TrineVid,
  Trine2: Trine2Vid,
  Trine3: Trine3Vid,
  Trine4: Trine4Vid,
  Valorant: ValorantVid,
  Vampir: VampirVid,
  "Where Winds Meet": WherewindsmeetVid,
  "Wuthering Waves": WutheringWavesVid,
  Speeddrifters: SpeeddriftersVid,
  Ananta: AnantaVid,
  "Cyberpunk 2077": Cyberpunk2077Vid,
  "Frosty Fest": FrostyFestVid,
  "GTA 5": Gta5Vid,
  "GTA 6": Gta6Vid,
  "GTA Sanandreas": GtaSanandreasVid,
  "GTA Vice city": GtaViceCityVid,
};

const EXPLORE_CATEGORIES = ["All", "Action", "Shooter", "Racing", "Adventure"];

const ALL_GAMES = [
  { id: 1, name: "Asphalt", price: 899, category: "Racing" },
  { id: 2, name: "Bloodstained", price: 1299, category: "Action" },
  { id: 3, name: "Botanymanor", price: 479, category: "Adventure" },
  { id: 4, name: "BreadFred", price: 0, category: "Adventure" },
  { id: 5, name: "Cozy-Grove", price: 699, category: "Adventure" },
  { id: 6, name: "Endfield", price: 1999, category: "Action" },
  { id: 7, name: "Eternights", price: 719, category: "Action" },
  { id: 8, name: "Fortnite", price: 0, category: "Shooter" },
  { id: 9, name: "Genshin", price: 0, category: "Action" },
  { id: 10, name: "Harvesttycoon", price: 899, category: "Adventure" },
  { id: 11, name: "League of Legends", price: 0, category: "Action" },
  { id: 12, name: "Neverness to Everness", price: 0, category: "Adventure" },
  { id: 13, name: "PetitPlanet", price: 749, category: "Adventure" },
  { id: 14, name: "Styx", price: 659, category: "Action" },
  { id: 15, name: "Trine", price: 649, category: "Action" },
  { id: 16, name: "Trine2", price: 449, category: "Action" },
  { id: 17, name: "Trine3", price: 849, category: "Action" },
  { id: 18, name: "Trine4", price: 949, category: "Action" },
  { id: 19, name: "Valorant", price: 0, category: "Shooter" },
  { id: 20, name: "Vampir", price: 899, category: "Action" },
  { id: 21, name: "Where Winds Meet", price: 959, category: "Adventure" },
  { id: 22, name: "Wuthering Waves", price: 0, category: "Adventure" },
  { id: 23, name: "Speeddrifters", price: 1199, category: "Racing" },
  { id: 24, name: "Ananta", price: 0, category: "Action" },
  { id: 25, name: "Cyberpunk 2077", price: 1319, category: "Shooter" },
  { id: 26, name: "Frosty Fest", price: 1099, category: "Racing" },
  { id: 27, name: "GTA 5", price: 1199, category: "Action" },
  { id: 28, name: "GTA 6", price: 2999, category: "Action" },
  { id: 29, name: "GTA Sanandreas", price: 899, category: "Adventure" },
  { id: 30, name: "GTA Vice city", price: 479, category: "Adventure" },
];

const GAME_META = {
  1: {
    mode: "Online & Offline",
    players: "1 - 8 Players",
    rating: "4.6 ★",
    gameType: "Arcade Racing",
    summary:
      "High-speed arcade street and track racing with nitro boosts and live rivals. Built for quick reflexes, drift mastery, and intense championship sprints.",
  },
  2: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.8 ★",
    gameType: "Gothic Action RPG",
    summary:
      "Gothic side-scrolling action RPG set inside a cursed castle filled with bosses. Collect shard abilities, upgrade weapons, and explore dark secrets.",
  },
  3: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.7 ★",
    gameType: "Puzzle Adventure",
    summary:
      "Peaceful botanical puzzle adventure inside a 19th-century English estate. Brew rare flora specimens and uncover clues across quiet garden rooms.",
  },
  4: {
    mode: "Online & Offline",
    players: "1 - 2 Players",
    rating: "4.5 ★",
    gameType: "Co-op Platformer",
    summary:
      "Precision platformer where you climb a towering bell tower with cooperative physics. Every jump counts as you balance momentum and timing.",
  },
  5: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.6 ★",
    gameType: "Cozy Life Sim",
    summary:
      "Cozy life-sim adventure on a hauntingly charming spirit island. Gather resources, help spectral bears, and restore color to the campsite.",
  },
  6: {
    mode: "Online",
    players: "1 - 4 Players",
    rating: "4.8 ★",
    gameType: "Sci-Fi Action RPG",
    summary:
      "Sci-fi frontier action RPG blending squad combat with base construction. Explore uncharted worlds and command tactical operators in real time.",
  },
  7: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.5 ★",
    gameType: "Action RPG",
    summary:
      "Fast-paced action game mixing stylish melee combos with character bonds. Fight through infected zones under tight deadlines and dramatic encounters.",
  },
  8: {
    mode: "Online",
    players: "5v5 Multiplayer",
    rating: "4.7 ★",
    gameType: "Tactical Shooter",
    summary:
      "Competitive tactical shooter combining razor-sharp gunplay with agent abilities. Coordinate team executes, plant spikes, and hold angles.",
  },
  9: {
    mode: "Online",
    players: "1 - 4 Players",
    rating: "4.8 ★",
    gameType: "Open-World RPG",
    summary:
      "Open-world elemental action RPG across Teyvat with four-character party swaps. Chain elemental reactions and glide across vast regions.",
  },
  10: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.4 ★",
    gameType: "Farming Adventure",
    summary:
      "Relaxing farming and town-building adventure with seasonal crops and quests. Tend your homestead, raise animals, and grow your valley.",
  },
  11: {
    mode: "Online",
    players: "5v5 Multiplayer",
    rating: "4.7 ★",
    gameType: "MOBA Action",
    summary:
      "Iconic multiplayer online battle arena with over a hundred champions. Outplay rival lanes, secure objectives, and destroy the enemy Nexus.",
  },
  12: {
    mode: "Online",
    players: "1 - 4 Players",
    rating: "4.6 ★",
    gameType: "Urban Open-World",
    summary:
      "Supernatural urban open-world adventure filled with anomalies and mysteries. Drive through city districts and take on high-energy contracts.",
  },
  13: {
    mode: "Online & Offline",
    players: "1 - 4 Players",
    rating: "4.5 ★",
    gameType: "Planet Adventure",
    summary:
      "Charming planetary adventure where you shape your own tiny world. Craft, explore cozy biomes, and visit friends' planets.",
  },
  14: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.5 ★",
    gameType: "Stealth Action",
    summary:
      "Dark fantasy stealth action game where shadows are your greatest weapon. Slip past guards, use clones, and strike unseen.",
  },
  15: {
    mode: "Online & Offline",
    players: "1 - 3 Players",
    rating: "4.6 ★",
    gameType: "Fantasy Platformer",
    summary:
      "Fantasy puzzle-platformer switching between knight, thief, and wizard. Solve physics traps and battle enemies across storybook realms.",
  },
  16: {
    mode: "Online & Offline",
    players: "1 - 3 Players",
    rating: "4.7 ★",
    gameType: "Co-op Action Puzzle",
    summary:
      "Vibrant fairy-tale action platformer with co-op puzzle mechanics. Combine wizard conjuring, acrobatics, and shield combat.",
  },
  17: {
    mode: "Online & Offline",
    players: "1 - 3 Players",
    rating: "4.4 ★",
    gameType: "3D Puzzle Action",
    summary:
      "Three-dimensional fantasy adventure featuring floating ruins and puzzles. Switch heroes seamlessly to cross tricky gaps and defeat foes.",
  },
  18: {
    mode: "Online & Offline",
    players: "1 - 4 Players",
    rating: "4.8 ★",
    gameType: "Co-op Adventure",
    summary:
      "Polished 2.5D co-op puzzle adventure with rich boss battles and visuals. Team up locally or online to solve inventive challenges.",
  },
  19: {
    mode: "Online",
    players: "5v5 Multiplayer",
    rating: "4.7 ★",
    gameType: "Tactical Shooter",
    summary:
      "Competitive tactical shooter combining razor-sharp gunplay with agent abilities. Coordinate team executes, plant spikes, and hold angles.",
  },
  20: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.5 ★",
    gameType: "Dark Action",
    summary:
      "Dark action adventure focused on agile combat and supernatural skills. Master timing, dodges, and finishers in night-soaked arenas.",
  },
  21: {
    mode: "Online & Offline",
    players: "1 - 4 Players",
    rating: "4.8 ★",
    gameType: "Wuxia Open-World",
    summary:
      "Wuxia open-world action adventure set in an era of martial mastery. Leap across rooftops, duel rivals, and shape your legend.",
  },
  22: {
    mode: "Online",
    players: "1 - 3 Players",
    rating: "4.7 ★",
    gameType: "Action RPG",
    summary:
      "High-mobility open-world action RPG with responsive dodge and parry combat. Traverse ruined landscapes and summon Echoes in battle.",
  },
  23: {
    mode: "Online",
    players: "1 - 6 Players",
    rating: "4.5 ★",
    gameType: "Drift Kart Racing",
    summary:
      "Fast-paced kart and drift racing with turbo chains and track hazards. Race friends in high-speed circuits with snappy controls.",
  },
  24: {
    mode: "Online",
    players: "1 - 4 Players",
    rating: "4.6 ★",
    gameType: "Urban Action RPG",
    summary:
      "Stylish urban action RPG blending fast combo combat with city exploration. Switch styles mid-fight and tackle high-stakes missions.",
  },
  25: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.8 ★",
    gameType: "Cyberpunk Shooter",
    summary:
      "Futuristic open-world action shooter set in neon-lit Night City. Customize cyberware, weapons, and playstyle across branching stories.",
  },
  26: {
    mode: "Online & Offline",
    players: "1 - 8 Players",
    rating: "4.5 ★",
    gameType: "Snow Drift Racing",
    summary:
      "Winter arcade racing across icy tracks, snow drifts, and festive circuits. Keep traction through sharp corners and claim podium finishes.",
  },
  27: {
    mode: "Online & Offline",
    players: "1 - 30 Players",
    rating: "4.9 ★",
    gameType: "Open-World Action",
    summary:
      "Sprawling open-world action adventure across Los Santos and Blaine County. Switch between protagonists or jump into chaotic multiplayer.",
  },
  28: {
    mode: "Online & Offline",
    players: "Single / Multiplayer",
    rating: "4.9 ★",
    gameType: "Open-World Action",
    summary:
      "Next-generation open-world action adventure built for massive scale and detail. Explore vibrant regions, high-speed chases, and dynamic missions.",
  },
  29: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.8 ★",
    gameType: "Classic Open-World",
    summary:
      "Classic open-world action adventure across three iconic cities. Complete turf wars, vehicle missions, and story chapters at your own pace.",
  },
  30: {
    mode: "Offline",
    players: "Single Player",
    rating: "4.7 ★",
    gameType: "Retro Action",
    summary:
      "Retro neon-soaked action adventure inspired by 80s coastal crime dramas. Cruise fast cars, tackle story jobs, and build your empire.",
  },
};

function getActiveUserKey() {
  try {
    const keysToCheck = [
      "gz_active_user",
      "gz_current_user",
      "gz_user_id",
      "gz_user_email",
      "userEmail",
      "user",
    ];
    for (const k of keysToCheck) {
      const raw = localStorage.getItem(k) || sessionStorage.getItem(k);
      if (raw && raw.trim()) {
        const val = raw.trim();
        if (val.startsWith("{")) {
          const parsed = JSON.parse(val);
          const idOrEmail =
            parsed?.email || parsed?.id || parsed?.userId || parsed?.username;
          if (idOrEmail) return String(idOrEmail).toLowerCase().trim();
        }
        return val.toLowerCase().trim();
      }
    }
  } catch {
    // ignore storage errors
  }
  return "guest";
}

function getUserStorageKey(baseKey, userKey = getActiveUserKey()) {
  const safeUser = encodeURIComponent(userKey || "guest");
  return `${baseKey}__${safeUser}`;
}

function readUserJson(baseKey, userKey, fallback = []) {
  try {
    const raw = localStorage.getItem(getUserStorageKey(baseKey, userKey));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeUserJson(baseKey, userKey, value) {
  try {
    localStorage.setItem(
      getUserStorageKey(baseKey, userKey),
      JSON.stringify(value)
    );
  } catch {
    // ignore storage errors
  }
}

function getGameShowcaseInfo(game) {
  const matched = ALL_GAMES.find((g) => g.id === game?.id) || game || {};
  const meta = GAME_META[matched.id] || {};
  const gameName = game?.name || matched.name || "Game Title";
  const category = game?.category || matched.category || "Action";
  const price =
    typeof game?.price === "number"
      ? game.price
      : typeof matched.price === "number"
      ? matched.price
      : 0;

  const defaultMode =
    category === "Shooter"
      ? "Online"
      : category === "Racing"
      ? "Online & Offline"
      : "Offline";

  const defaultPlayers =
    category === "Shooter"
      ? "5v5 Multiplayer"
      : category === "Racing"
      ? "1 - 8 Players"
      : "Single Player";

  const summaryText =
    game?.description ||
    game?.desc ||
    meta.summary ||
    `${gameName} delivers fast-paced ${category.toLowerCase()} gameplay with smooth controls and crisp visuals. Jump right in for instant sessions, rewards, and replayable challenges.`;

  const sentences = summaryText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const twoLineDetail =
    sentences.length >= 2 ? `${sentences[0]} ${sentences[1]}` : summaryText;

  return {
    ...matched,
    ...game,
    name: gameName,
    category,
    price,
    video:
      game?.video ||
      game?.trailer ||
      matched.video ||
      GAME_VIDEOS[gameName] ||
      null,
    image: game?.image || matched.image || null,
    mode: game?.mode || meta.mode || defaultMode,
    players: game?.players || meta.players || defaultPlayers,
    rating: game?.rating || meta.rating || "4.7 ★",
    gameType: game?.gameType || meta.gameType || category,
    twoLineDetail,
  };
}

const DISCOUNT_NOTIFICATIONS = [
  {
    id: "disc-asphalt",
    gameId: 1,
    type: "discount",
    title: "Asphalt — Discount Live (₹899)",
    detail: "Special discount active now. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-botanymanor",
    gameId: 3,
    type: "discount",
    title: "Botanymanor — Discount Live (₹479)",
    detail: "Discount offer available now. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-eternights",
    gameId: 7,
    type: "discount",
    title: "Eternights — Discount Live (₹719)",
    detail: "Discount offer available now. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-styx",
    gameId: 14,
    type: "discount",
    title: "Styx — 40% OFF Sale (₹659)",
    detail: "Cut from ₹1099 to ₹659. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-trine2",
    gameId: 16,
    type: "discount",
    title: "Trine2 — 40% OFF Sale (₹449)",
    detail: "Cut from ₹749 to ₹449. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-vampir",
    gameId: 20,
    type: "discount",
    title: "Vampir — 40% OFF Sale (₹899)",
    detail: "Cut from ₹1499 to ₹899. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-wherewinds",
    gameId: 21,
    type: "discount",
    title: "Where Winds Meet — 40% OFF (₹959)",
    detail: "Cut from ₹1599 to ₹959. Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-cyberpunk",
    gameId: 25,
    type: "discount",
    title: "Cyberpunk 2077 — 40% OFF (₹1319)",
    detail: "Discount live now (was ₹2199). Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-gta5",
    gameId: 27,
    type: "discount",
    title: "GTA 5 — 40% OFF Sale (₹1199)",
    detail: "Discount live now (was ₹1999). Click to open game.",
    badge: "Discount",
  },
  {
    id: "disc-gtavice",
    gameId: 30,
    type: "discount",
    title: "GTA Vice city — 40% OFF (₹479)",
    detail: "Discount live now (was ₹799). Click to open game.",
    badge: "Discount",
  },
];

const FREE_GAMES_NOTIFICATION = {
  id: "upd-free-games-list",
  gameId: 11,
  type: "update",
  title: "Free Games Available Now",
  detail:
    "These games are free now: League of Legends, Ananta, Wuthering Waves, BreadFred, Fortnite, Genshin, Neverness to Everness & Valorant.",
  badge: "Free Games",
};

function Reactrouter() {
  const [currentUserKey, setCurrentUserKey] = useState(() => getActiveUserKey());

  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // "store" | "library" | "wishlist"
  const [activePage, setActivePage] = useState("store");
  const [activeNav, setActiveNav] = useState("home");
  const [hoveredCardId, setHoveredCardId] = useState(null);

  // Compact transparent popup: { mode: "details" | "play", game }
  const [compactPopup, setCompactPopup] = useState(null);

  const [exploreMenuOpen, setExploreMenuOpen] = useState(false);
  const [exploreCategory, setExploreCategory] = useState("All");

  const [bellOpen, setBellOpen] = useState(false);
  const [preRegisteredGames, setPreRegisteredGames] = useState(() =>
    readUserJson("gz_prereg_games", getActiveUserKey(), [])
  );
  const [customNotifications, setCustomNotifications] = useState(() =>
    readUserJson("gz_gift_notifs", getActiveUserKey(), [])
  );
  const [dismissedNotifIds, setDismissedNotifIds] = useState([]);

  const [wishlistItems, setWishlistItems] = useState(() =>
    readUserJson("gz_wishlist_games", getActiveUserKey(), [])
  );

  const [, setPendingPayments] = useState([]);
  const [activeBuyGame, setActiveBuyGame] = useState(null);
  const [buyForm, setBuyForm] = useState({
    email: "",
    phone: "",
    platform: "PC",
    paymentMethod: "Debit Card",
    securityConfirmed: false,
  });
  const [buyReceiptCode, setBuyReceiptCode] = useState("");
  const [buyPaidSuccess, setBuyPaidSuccess] = useState(false);

  const [libraryItems, setLibraryItems] = useState(() => {
    const initialUser = getActiveUserKey();
    const savedPaid = readUserJson("gz_library_games", initialUser, []);
    const savedFree = readUserJson("gz_library", initialUser, []);
    const combined = [...savedPaid, ...savedFree];
    return combined.filter(
      (item, idx, arr) =>
        arr.findIndex((x) => String(x.id) === String(item.id)) === idx
    );
  });

  const searchBoxRef = useRef(null);
  const navRef = useRef(null);
  const bellRef = useRef(null);

  useEffect(() => {
    const syncUserAccount = () => {
      const latestUser = getActiveUserKey();
      setCurrentUserKey((prev) => (prev === latestUser ? prev : latestUser));
    };

    window.addEventListener("storage", syncUserAccount);
    window.addEventListener("hashchange", syncUserAccount);
    window.addEventListener("gz:auth-change", syncUserAccount);
    const timer = setInterval(syncUserAccount, 500);

    return () => {
      window.removeEventListener("storage", syncUserAccount);
      window.removeEventListener("hashchange", syncUserAccount);
      window.removeEventListener("gz:auth-change", syncUserAccount);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    setCustomNotifications(readUserJson("gz_gift_notifs", currentUserKey, []));
    setPreRegisteredGames(
      readUserJson("gz_prereg_games", currentUserKey, [])
    );
    setWishlistItems(readUserJson("gz_wishlist_games", currentUserKey, []));

    const savedPaid = readUserJson("gz_library_games", currentUserKey, []);
    const savedFree = readUserJson("gz_library", currentUserKey, []);
    const combined = [...savedPaid, ...savedFree];
    setLibraryItems(
      combined.filter(
        (item, idx, arr) =>
          arr.findIndex((x) => String(x.id) === String(item.id)) === idx
      )
    );
    setDismissedNotifIds([]);
  }, [currentUserKey]);

  useEffect(() => {
    writeUserJson("gz_library_games", currentUserKey, libraryItems);
    writeUserJson("gz_library", currentUserKey, libraryItems);
  }, [libraryItems, currentUserKey]);

  useEffect(() => {
    writeUserJson("gz_wishlist_games", currentUserKey, wishlistItems);
  }, [wishlistItems, currentUserKey]);

  useEffect(() => {
    writeUserJson("gz_prereg_games", currentUserKey, preRegisteredGames);
  }, [preRegisteredGames, currentUserKey]);

  useEffect(() => {
    const giftOnly = customNotifications.filter((n) => n.badge === "Gift Sent");
    writeUserJson("gz_gift_notifs", currentUserKey, giftOnly);
  }, [customNotifications, currentUserKey]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
      if (navRef.current && !navRef.current.contains(e.target)) {
        setExploreMenuOpen(false);
      }
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setBellOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const pushNotification = (notif) => {
    if (!notif || !notif.id) return;
    setDismissedNotifIds((prev) => prev.filter((id) => id !== notif.id));
    setCustomNotifications((prev) => [
      notif,
      ...prev.filter((item) => item.id !== notif.id),
    ]);
  };

  const handleUninstallGame = (game) => {
    if (!game || (!game.id && !game.name)) return;
    const targetId = game.id;
    const targetName = (game.name || "").toLowerCase().trim();

    const keepFilter = (item) => {
      const sameId = targetId != null && String(item?.id) === String(targetId);
      const sameName =
        targetName && (item?.name || "").toLowerCase().trim() === targetName;
      return !(sameId || sameName);
    };

    setLibraryItems((prev) => {
      const next = prev.filter(keepFilter);
      writeUserJson("gz_library_games", currentUserKey, next);
      writeUserJson("gz_library", currentUserKey, next);
      return next;
    });

    try {
      for (const baseKey of ["gz_library", "gz_library_games"]) {
        const raw = localStorage.getItem(baseKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            localStorage.setItem(
              baseKey,
              JSON.stringify(parsed.filter(keepFilter))
            );
          }
        }
      }
    } catch {
      // ignore
    }

    window.dispatchEvent(
      new CustomEvent("gz:uninstall-game", { detail: { ...game } })
    );
  };

  const isGameOwned = (gameId) => {
    const localOwned = readUserJson("gz_library", currentUserKey, []);
    return (
      libraryItems.some((g) => String(g.id) === String(gameId)) ||
      localOwned.some((g) => String(g.id) === String(gameId))
    );
  };

  const isGameWishlisted = (gameId) =>
    wishlistItems.some((g) => String(g.id) === String(gameId));

  const openCompactDetails = (game) => {
    if (!game) return;
    setBellOpen(false);
    setCompactPopup({
      mode: "details",
      game: getGameShowcaseInfo(game),
    });
  };

  const triggerPlayGame = (game) => {
    if (!game) return;
    const info = getGameShowcaseInfo(game);
    setBellOpen(false);
    setCompactPopup({
      mode: "play",
      game: info,
    });
  };

  const toggleWishlistGame = (game) => {
    if (!game || !game.id) return;
    setWishlistItems((prev) => {
      const exists = prev.some((g) => String(g.id) === String(game.id));
      if (exists) {
        return prev.filter((g) => String(g.id) !== String(game.id));
      }
      return [game, ...prev];
    });
  };

  const openLibraryPage = (e) => {
    if (e) e.preventDefault();
    setExploreMenuOpen(false);
    setBellOpen(false);
    setActivePage("library");
    setActiveNav("library");
    window.history.replaceState(null, "", "#/library");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWishlistPage = (e) => {
    if (e) e.preventDefault();
    setExploreMenuOpen(false);
    setBellOpen(false);
    setActivePage("wishlist");
    setActiveNav("wishlist");
    window.history.replaceState(null, "", "#/wishlist");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e, sectionId) => {
    if (e) e.preventDefault();
    setExploreMenuOpen(false);
    setBellOpen(false);
    setActivePage("store");
    setActiveNav(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);

    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        const yOffset = -72;
        const y =
          target.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }, 50);
  };

  const handleSelectExploreCategory = (cat) => {
    setExploreCategory(cat);
    setExploreMenuOpen(false);
    setBellOpen(false);
    setActivePage("store");
    setActiveNav("explore");

    setTimeout(() => {
      const target = document.getElementById("explore");
      if (target) {
        const y = target.getBoundingClientRect().top + window.pageYOffset - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }, 60);
  };

  const focusGameCard = (gameId) => {
    if (!gameId) return;
    setExploreCategory("All");
    setExploreMenuOpen(false);
    setBellOpen(false);
    setActivePage("store");
    setActiveNav("explore");

    setTimeout(() => {
      const element = document.getElementById(`game-${gameId}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.style.boxShadow = "0 0 24px rgba(255, 23, 68, 0.85)";
        setTimeout(() => {
          element.style.boxShadow = "";
        }, 1800);
      }
    }, 150);
  };

  const openBuyModal = (game) => {
    if (!game) return;
    const matched = ALL_GAMES.find((g) => g.id === game.id) || game;
    const resolvedGame = {
      ...matched,
      image: game.image || matched.image,
      price: typeof game.price === "number" ? game.price : matched.price || 1499,
    };
    setCompactPopup(null);
    setBellOpen(false);
    setBuyPaidSuccess(false);
    setBuyReceiptCode("");
    setBuyForm({
      email: "",
      phone: "",
      platform: "PC",
      paymentMethod: "Debit Card",
      securityConfirmed: false,
    });
    setActiveBuyGame(resolvedGame);
  };

  const handleCloseBuyModalAsPending = () => {
    if (activeBuyGame && !buyPaidSuccess) {
      const pendingId = `pending-pay-${activeBuyGame.id}`;
      setPendingPayments((prev) => {
        if (prev.some((p) => p.id === activeBuyGame.id)) return prev;
        return [activeBuyGame, ...prev];
      });
      pushNotification({
        id: pendingId,
        gameId: activeBuyGame.id,
        type: "discount",
        title: `Pending Payment — ${activeBuyGame.name}`,
        detail: `Payment pending for ${activeBuyGame.name} (₹${activeBuyGame.price}). Click Pay Now to complete.`,
        badge: "Pending Payment",
        canPayPending: true,
        gameData: activeBuyGame,
      });
    }
    setActiveBuyGame(null);
    setBuyPaidSuccess(false);
  };

  const handleConfirmDirectPayment = (e) => {
    e.preventDefault();
    if (!activeBuyGame || !buyForm.securityConfirmed) return;

    const orderId = "GZ-" + Math.floor(100000 + Math.random() * 900000);
    const purchasedDate = new Date().toLocaleDateString();

    const ownedEntry = {
      ...activeBuyGame,
      orderId,
      buyerEmail: buyForm.email.trim(),
      buyerPhone: buyForm.phone.trim(),
      platform: buyForm.platform || "PC",
      paymentMethod: buyForm.paymentMethod,
      purchasedDate,
    };

    setLibraryItems((prev) => {
      const next = prev.some((g) => String(g.id) === String(ownedEntry.id))
        ? prev
        : [ownedEntry, ...prev];
      writeUserJson("gz_library_games", currentUserKey, next);
      writeUserJson("gz_library", currentUserKey, next);
      return next;
    });

    setPendingPayments((prev) => prev.filter((p) => p.id !== activeBuyGame.id));
    setDismissedNotifIds((prev) => [
      ...prev,
      `pending-pay-${activeBuyGame.id}`,
    ]);

    pushNotification({
      id: `pay-success-${activeBuyGame.id}-${Date.now()}`,
      gameId: activeBuyGame.id,
      type: "update",
      title: `Payment Successful — ${activeBuyGame.name}!`,
      detail: `Order ${orderId} • Paid ₹${activeBuyGame.price} on ${buyForm.platform} via ${buyForm.paymentMethod} • Receipt: ${buyForm.email.trim()} (${buyForm.phone.trim()}).`,
      badge: "Payment Successful",
    });

    setBuyReceiptCode(orderId);
    setBuyPaidSuccess(true);
    setTimeout(() => {
      setActiveBuyGame(null);
      setBuyPaidSuccess(false);
      setBuyReceiptCode("");
    }, 1500);
  };

  const handlePreRegisterGame = (game) => {
    if (!game || !game.name) return;
    const notifId = `prereg-success-${game.id}`;

    setPreRegisteredGames((prev) => {
      if (prev.some((g) => g.id === game.id)) return prev;
      return [game, ...prev];
    });

    pushNotification({
      id: notifId,
      gameId: game.id,
      type: "upcoming",
      title: `Successfully pre-registered for ${game.name}!`,
      detail: `Your pre-registration for ${game.name} is completed.`,
      badge: "Pre-registered",
    });
  };

  const handleClaimFreeGame = (libEntry) => {
    if (!libEntry || !libEntry.name) return;
    const notifId = `free-bought-${libEntry.id}`;
    const claimedDate = new Date().toLocaleDateString();

    setLibraryItems((prev) => {
      const next = prev.some((g) => String(g.id) === String(libEntry.id))
        ? prev
        : [
            {
              ...libEntry,
              orderId: "FREE-" + libEntry.id,
              platform: "PC",
              paymentMethod: "Free to Play",
              purchasedDate: claimedDate,
            },
            ...prev,
          ];
      writeUserJson("gz_library_games", currentUserKey, next);
      writeUserJson("gz_library", currentUserKey, next);
      return next;
    });

    pushNotification({
      id: notifId,
      gameId: libEntry.id,
      type: "update",
      title: `Payment Successful — ${libEntry.name}!`,
      detail: `Free game ${libEntry.name} unlocked • Ready to Play.`,
      badge: "Payment Successful",
    });
  };

  const handleGiftNotification = (giftPayload) => {
    if (!giftPayload || !giftPayload.game) return;
    const {
      game,
      friendName,
      friendEmail,
      senderEmail,
      senderPhone,
      giftPin,
      payment,
      letter,
    } = giftPayload;
    const notifId = `gift-sent-${game.id}-${Date.now()}`;

    pushNotification({
      id: notifId,
      gameId: game.id,
      type: "update",
      title: `Secure Gift Sent — ${game.name} to ${friendName}!`,
      detail: `Friend: ${friendEmail} • PIN: ${giftPin} • From: ${senderEmail} (${senderPhone}) • ${payment}${
        letter ? ` — "${letter}"` : ""
      }`,
      badge: "Gift Sent",
    });
  };

  useEffect(() => {
    const onPreRegEvent = (e) => {
      if (e.detail) handlePreRegisterGame(e.detail);
    };
    const onClaimFreeEvent = (e) => {
      if (e.detail) handleClaimFreeGame(e.detail);
    };
    const onGiftEvent = (e) => {
      if (e.detail) handleGiftNotification(e.detail);
    };
    const onWishlistEvent = (e) => {
      if (e.detail) toggleWishlistGame(e.detail);
    };
    const onBuyNowEvent = (e) => {
      if (e.detail) openBuyModal(e.detail);
    };
    const onPlayGameEvent = (e) => {
      if (e.detail) triggerPlayGame(e.detail);
    };
    const onDetailsEvent = (e) => {
      if (e.detail) openCompactDetails(e.detail);
    };

    window.addEventListener("gz:preregister", onPreRegEvent);
    window.addEventListener("gz:claim-free", onClaimFreeEvent);
    window.addEventListener("gz:send-gift", onGiftEvent);
    window.addEventListener("gz:toggle-wishlist", onWishlistEvent);
    window.addEventListener("gz:buy-now", onBuyNowEvent);
    window.addEventListener("gz:play-game", onPlayGameEvent);
    window.addEventListener("gz:open-details", onDetailsEvent);
    window.addEventListener("gz:game-details", onDetailsEvent);

    return () => {
      window.removeEventListener("gz:preregister", onPreRegEvent);
      window.removeEventListener("gz:claim-free", onClaimFreeEvent);
      window.removeEventListener("gz:send-gift", onGiftEvent);
      window.removeEventListener("gz:toggle-wishlist", onWishlistEvent);
      window.removeEventListener("gz:buy-now", onBuyNowEvent);
      window.removeEventListener("gz:play-game", onPlayGameEvent);
      window.removeEventListener("gz:open-details", onDetailsEvent);
      window.removeEventListener("gz:game-details", onDetailsEvent);
    };
  });

  const preRegNotifs = preRegisteredGames.map((g) => {
    const matched = ALL_GAMES.find((x) => x.id === g.id);
    const launchPrice = matched && matched.price > 0 ? matched.price : 1499;
    return {
      id: `prereg-success-${g.id}`,
      gameId: g.id,
      type: "upcoming",
      title: `Successfully pre-registered for ${g.name}!`,
      detail: `Your pre-registration for ${g.name} is completed • ₹${launchPrice}.`,
      badge: "Pre-registered",
      canBuyPreReg: true,
      gameData: { ...g, price: launchPrice },
    };
  });

  const allNotifications = [
    ...customNotifications,
    ...preRegNotifs,
    FREE_GAMES_NOTIFICATION,
    ...DISCOUNT_NOTIFICATIONS,
  ].filter(
    (item, idx, arr) =>
      arr.findIndex((x) => x.id === item.id) === idx &&
      !dismissedNotifIds.includes(item.id)
  );

  const searchResults = searchQuery.trim()
    ? ALL_GAMES.filter(
        (game) =>
          game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          game.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSelectSearchGame = (game) => {
    setSearchQuery("");
    setShowSearchDropdown(false);
    focusGameCard(game.id);
  };

  const inputStyle = {
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #2e2e36",
    background: "rgba(24, 24, 31, 0.92)",
    color: "#fff",
    fontSize: "13px",
  };

  const labelStyle = {
    fontSize: "12px",
    fontWeight: 700,
    color: "#d4d4d8",
  };

  const popupOwned = compactPopup?.game
    ? isGameOwned(compactPopup.game.id)
    : false;
  const popupWishlisted = compactPopup?.game
    ? isGameWishlisted(compactPopup.game.id)
    : false;

  return (
    <>
      <header className="navbar">
        <a
          href="#home"
          className="brand"
          onClick={(e) => scrollToSection(e, "home")}
        >
          <div className="left-logo">
            <img src={logoImg} alt="logo" />
          </div>
          <div className="logo">
            <h1>GAME ZONE</h1>
          </div>
        </a>

        <div className="gz-search-wrapper" ref={searchBoxRef}>
          <span className="gz-search-icon">🔍</span>
          <input
            type="text"
            className="gz-search-input"
            placeholder="Search games..."
            value={searchQuery}
            onFocus={() => setShowSearchDropdown(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchDropdown(true);
            }}
          />
          {searchQuery && (
            <button
              type="button"
              className="gz-search-clear"
              onClick={() => setSearchQuery("")}
            >
              ✕
            </button>
          )}

          {showSearchDropdown && searchQuery.trim() !== "" && (
            <div
              style={{
                position: "absolute",
                top: "44px",
                left: 0,
                right: 0,
                backgroundColor: "#121216",
                border: "1px solid rgba(255, 23, 68, 0.55)",
                borderRadius: "12px",
                maxHeight: "280px",
                overflowY: "auto",
                zIndex: 2000,
                boxShadow: "0 14px 32px rgba(0, 0, 0, 0.8)",
              }}
            >
              {searchResults.length > 0 ? (
                searchResults.map((game) => (
                  <div
                    key={game.id}
                    onClick={() => handleSelectSearchGame(game)}
                    style={{
                      padding: "10px 14px",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          color: "#ffffff",
                          fontSize: "13.5px",
                          fontWeight: 600,
                        }}
                      >
                        {game.name}
                      </div>
                      <div style={{ color: "#a1a1aa", fontSize: "11.5px" }}>
                        {game.category}
                      </div>
                    </div>
                    <span
                      style={{
                        color: "#ff4d6d",
                        fontSize: "13px",
                        fontWeight: 700,
                      }}
                    >
                      {game.price === 0 ? "Free" : `₹${game.price}`}
                    </span>
                  </div>
                ))
              ) : (
                <div
                  style={{ padding: "12px", color: "#a1a1aa", fontSize: "13px" }}
                >
                  No matching games found
                </div>
              )}
            </div>
          )}
        </div>

        <nav className="nav-links" ref={navRef}>
          <a
            href="#home"
            className={
              activePage === "store" && activeNav === "home" ? "active-link" : ""
            }
            onClick={(e) => scrollToSection(e, "home")}
          >
            Home
          </a>

          <div
            className="gz-nav-drop"
            onMouseEnter={() => setExploreMenuOpen(true)}
            onMouseLeave={() => setExploreMenuOpen(false)}
          >
            <button
              type="button"
              className={`gz-nav-trigger ${
                activePage === "store" && activeNav === "explore"
                  ? "active-link"
                  : ""
              }`}
              onClick={() => setExploreMenuOpen((prev) => !prev)}
            >
              Explore <span className="gz-caret">▾</span>
            </button>

            {exploreMenuOpen && (
              <div className="gz-nav-menu">
                {EXPLORE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`gz-nav-menu-item ${
                      exploreCategory === cat ? "selected" : ""
                    }`}
                    onClick={() => handleSelectExploreCategory(cat)}
                  >
                    {cat === "All" ? "All Games" : cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#/library"
            className={activePage === "library" ? "active-link" : ""}
            onClick={openLibraryPage}
          >
            Library
          </a>

          <a
            href="#about"
            className={
              activePage === "store" && activeNav === "about"
                ? "active-link"
                : ""
            }
            onClick={(e) => scrollToSection(e, "about")}
          >
            About
          </a>

          <a
            href="#contact"
            className={
              activePage === "store" && activeNav === "contact"
                ? "active-link"
                : ""
            }
            onClick={(e) => scrollToSection(e, "contact")}
          >
            Contact
          </a>

          <div className="gz-bell-wrapper" ref={bellRef}>
            <button
              type="button"
              className="gz-bell-btn"
              aria-label="Notifications"
              onClick={(e) => {
                e.currentTarget.blur();
                setExploreMenuOpen(false);
                setBellOpen((prev) => !prev);
              }}
            >
              <FaBell className="gz-bell-icon" />
              {allNotifications.length > 0 && (
                <span className="gz-bell-badge">{allNotifications.length}</span>
              )}
            </button>

            {bellOpen && (
              <div className="gz-bell-dropdown">
                <div className="gz-bell-header">
                  <span>Updates &amp; Payments</span>
                  {allNotifications.length > 0 && (
                    <button
                      type="button"
                      className="gz-bell-clear"
                      onClick={() =>
                        setDismissedNotifIds(allNotifications.map((n) => n.id))
                      }
                    >
                      Clear
                    </button>
                  )}
                </div>

                {allNotifications.length > 0 ? (
                  <ul className="gz-bell-list">
                    {allNotifications.map((n) => (
                      <li
                        key={n.id}
                        className={`gz-bell-item gz-bell-${n.type} gz-bell-clickable`}
                        onClick={() => {
                          if (n.gameId) focusGameCard(n.gameId);
                        }}
                      >
                        <div className="gz-bell-item-top">
                          <strong>{n.title}</strong>
                          <span className="gz-bell-tag">{n.badge}</span>
                        </div>
                        {n.detail && <p className="gz-bell-msg">{n.detail}</p>}
                        {n.canPayPending && n.gameData && (
                          <button
                            type="button"
                            className="gz-bell-buy-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              openBuyModal(n.gameData);
                            }}
                          >
                            Pay Now
                          </button>
                        )}
                        {n.canBuyPreReg && n.gameData && (
                          <button
                            type="button"
                            className="gz-bell-buy-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              openBuyModal(n.gameData);
                            }}
                          >
                            Buy Now
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="gz-bell-empty">
                    No new notifications right now.
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            title="Wishlist"
            aria-label="Wishlist"
            onClick={openWishlistPage}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "7px 12px",
              borderRadius: "999px",
              border: "1px solid rgba(255, 23, 68, 0.55)",
              backgroundColor:
                activePage === "wishlist"
                  ? "rgba(255, 23, 68, 0.25)"
                  : "rgba(255, 23, 68, 0.12)",
              color: "#ff4d6d",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "13px",
            }}
          >
            <FaHeart />
            <span>{wishlistItems.length}</span>
          </button>
        </nav>
      </header>

      {/* WISHLIST PAGE */}
      {activePage === "wishlist" && (
        <div
          id="wishlist"
          style={{
            minHeight: "calc(100vh - 64px)",
            backgroundColor: "#050505",
            color: "#ffffff",
            padding: "88px 24px 44px",
          }}
        >
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "28px",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                paddingBottom: "16px",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>
                ♥ Wishlist ({wishlistItems.length})
              </h2>
              <button
                type="button"
                onClick={(e) => scrollToSection(e, "home")}
                style={{
                  backgroundColor: "#1f1f26",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.16)",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                ← Back to Store
              </button>
            </div>

            {wishlistItems.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  backgroundColor: "#111115",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <h3>Your Wishlist is empty</h3>
                <p style={{ color: "#a1a1aa", marginBottom: "20px" }}>
                  Click the heart icon on any game card to save your favorite games here.
                </p>
                <button
                  type="button"
                  onClick={(e) => scrollToSection(e, "explore")}
                  style={{
                    backgroundColor: "#ff1744",
                    color: "#ffffff",
                    border: "none",
                    padding: "10px 22px",
                    borderRadius: "8px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Explore Games
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {wishlistItems.map((game) => {
                  const owned = isGameOwned(game.id);
                  const cardKey = `wish-${game.id}`;
                  const isHovered = hoveredCardId === cardKey;

                  return (
                    <div
                      key={cardKey}
                      onMouseEnter={() => setHoveredCardId(cardKey)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      style={{
                        backgroundColor: "#111115",
                        border: isHovered
                          ? "1px solid #ff1744"
                          : "1px solid rgba(255, 23, 68, 0.35)",
                        borderRadius: "12px",
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        transform: isHovered
                          ? "scale(1.04) translateY(-4px)"
                          : "scale(1)",
                        boxShadow: isHovered
                          ? "0 14px 30px rgba(0, 0, 0, 0.82), 0 0 18px rgba(255, 23, 68, 0.42)"
                          : "0 6px 16px rgba(0, 0, 0, 0.45)",
                        transition:
                          "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                      }}
                    >
                      {game.image && (
                        <div style={{ overflow: "hidden", borderRadius: "8px" }}>
                          <img
                            src={game.image}
                            alt={game.name}
                            style={{
                              width: "100%",
                              height: "150px",
                              objectFit: "cover",
                              borderRadius: "8px",
                              display: "block",
                              transform: isHovered ? "scale(1.07)" : "scale(1)",
                              transition: "transform 0.3s ease",
                            }}
                          />
                        </div>
                      )}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            color: "#ff4d6d",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          {game.category}
                        </span>
                        <span
                          style={{
                            color: "#ffffff",
                            fontWeight: 700,
                            fontSize: "14px",
                          }}
                        >
                          {game.price === 0 ? "Free" : `₹${game.price}`}
                        </span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: "18px" }}>{game.name}</h3>
                      <div
                        style={{
                          display: "flex",
                          gap: "12px",
                          marginTop: "auto",
                          alignItems: "center",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            owned ? triggerPlayGame(game) : openBuyModal(game)
                          }
                          style={{
                            flex: 1,
                            backgroundColor: owned ? "#16a34a" : "#ff1744",
                            color: "#ffffff",
                            border: "none",
                            padding: "9px 12px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {owned ? "Play" : "Buy Now"}
                        </button>
                        <button
                          type="button"
                          onClick={() => openCompactDetails(game)}
                          style={{
                            backgroundColor: "#1b1b22",
                            color: "#e4e4e7",
                            border: "1px solid rgba(255,255,255,0.14)",
                            padding: "9px 11px",
                            borderRadius: "8px",
                            fontWeight: 600,
                            fontSize: "12.5px",
                            cursor: "pointer",
                          }}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlistGame(game)}
                          style={{
                            backgroundColor: "#24242c",
                            color: "#ff6b86",
                            border: "1px solid rgba(255,255,255,0.12)",
                            padding: "9px 12px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          ♥
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEDICATED LIBRARY PAGE (ONLY Play & Uninstall) */}
      {activePage === "library" && (
        <div
          id="library"
          className="library-section"
          style={{
            minHeight: "calc(100vh - 64px)",
            backgroundColor: "#050505",
            color: "#ffffff",
            padding: "88px 24px 44px",
          }}
        >
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "28px",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                paddingBottom: "16px",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "28px", fontWeight: 700 }}>
                📚 Game Library ({libraryItems.length})
              </h2>
              <button
                type="button"
                onClick={(e) => scrollToSection(e, "home")}
                style={{
                  backgroundColor: "#1f1f26",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.16)",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                ← Back to Store
              </button>
            </div>

            {libraryItems.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  backgroundColor: "#111115",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <h3>No games in your Library yet</h3>
                <p style={{ color: "#a1a1aa", marginBottom: "20px" }}>
                  Claim free games or complete a Buy Now payment to unlock Play.
                </p>
                <button
                  type="button"
                  onClick={(e) => scrollToSection(e, "explore")}
                  style={{
                    backgroundColor: "#ff1744",
                    color: "#ffffff",
                    border: "none",
                    padding: "10px 22px",
                    borderRadius: "8px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Explore Games
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                  gap: "20px",
                }}
              >
                {libraryItems.map((game) => {
                  const cardKey = `lib-${game.id}`;
                  const isHovered = hoveredCardId === cardKey;

                  return (
                    <div
                      key={cardKey}
                      onMouseEnter={() => setHoveredCardId(cardKey)}
                      onMouseLeave={() => setHoveredCardId(null)}
                      style={{
                        backgroundColor: "#111115",
                        border: isHovered
                          ? "1px solid #ff1744"
                          : "1px solid rgba(255, 23, 68, 0.35)",
                        borderRadius: "12px",
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        transform: isHovered
                          ? "scale(1.04) translateY(-4px)"
                          : "scale(1)",
                        boxShadow: isHovered
                          ? "0 14px 30px rgba(0, 0, 0, 0.82), 0 0 18px rgba(255, 23, 68, 0.42)"
                          : "0 6px 16px rgba(0, 0, 0, 0.45)",
                        transition:
                          "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                      }}
                    >
                      {game.image && (
                        <div style={{ overflow: "hidden", borderRadius: "8px" }}>
                          <img
                            src={game.image}
                            alt={game.name}
                            style={{
                              width: "100%",
                              height: "150px",
                              objectFit: "cover",
                              borderRadius: "8px",
                              display: "block",
                              transform: isHovered ? "scale(1.07)" : "scale(1)",
                              transition: "transform 0.3s ease",
                            }}
                          />
                        </div>
                      )}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            color: "#ff4d6d",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          {game.category}
                        </span>
                        <span
                          style={{
                            backgroundColor: "rgba(34, 197, 94, 0.16)",
                            color: "#4ade80",
                            fontSize: "11.5px",
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: "999px",
                          }}
                        >
                          Owned • {game.platform || "PC"}
                        </span>
                      </div>
                      <h3 style={{ margin: 0, fontSize: "18px" }}>{game.name}</h3>
                      <p style={{ margin: 0, color: "#a1a1aa", fontSize: "12.5px" }}>
                        {game.orderId ? `Order: ${game.orderId}` : "Free to Play"}
                        {game.purchasedDate ? ` • ${game.purchasedDate}` : ""}
                      </p>
                      <div
                        style={{
                          display: "flex",
                          gap: "12px",
                          marginTop: "auto",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => triggerPlayGame(game)}
                          style={{
                            flex: 1,
                            backgroundColor: "#16a34a",
                            color: "#ffffff",
                            border: "none",
                            padding: "9px 12px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          Play
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUninstallGame(game)}
                          style={{
                            backgroundColor: "rgba(239, 68, 68, 0.14)",
                            color: "#f87171",
                            border: "1px solid rgba(239, 68, 68, 0.45)",
                            padding: "9px 12px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          Uninstall
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* COMPACT TRANSPARENT DETAILS & PLAY POPUP */}
      {compactPopup && compactPopup.game && (
        <div
          onClick={() => setCompactPopup(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.36)",
            backdropFilter: "blur(4px)",
            zIndex: 2550,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "390px",
              backgroundColor: "rgba(15, 15, 22, 0.74)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 23, 68, 0.55)",
              borderRadius: "14px",
              padding: "14px 16px",
              color: "#ffffff",
              boxShadow: "0 14px 34px rgba(0, 0, 0, 0.65)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent:
                  compactPopup.mode === "details"
                    ? "space-between"
                    : "flex-end",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              {compactPopup.mode === "details" && (
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "0.5px",
                    color: "#ff4d6d",
                  }}
                >
                  GAME DETAILS
                </span>
              )}
              <button
                type="button"
                onClick={() => setCompactPopup(null)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "none",
                  borderRadius: "6px",
                  color: "#e4e4e7",
                  fontSize: "12.5px",
                  padding: "3px 8px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                borderRadius: "10px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(0,0,0,0.45)",
                marginBottom: "12px",
              }}
            >
              {compactPopup.game.video ? (
                <video
                  key={compactPopup.game.video}
                  src={compactPopup.game.video}
                  poster={compactPopup.game.image || undefined}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  style={{
                    width: "100%",
                    height: "165px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              ) : compactPopup.game.image ? (
                <img
                  src={compactPopup.game.image}
                  alt={compactPopup.game.name}
                  style={{
                    width: "100%",
                    height: "165px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              ) : (
                <div
                  style={{
                    height: "130px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#a1a1aa",
                    fontSize: "13px",
                  }}
                >
                  {compactPopup.game.name} Trailer
                </div>
              )}
            </div>

            {compactPopup.mode === "play" ? (
              <div>
                <h3
                  style={{
                    margin: "0 0 6px",
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#ffffff",
                  }}
                >
                  {compactPopup.game.name}
                </h3>
                <p
                  style={{
                    margin: "0 0 12px",
                    fontSize: "13px",
                    lineHeight: 1.5,
                    color: "#4ade80",
                    fontWeight: 600,
                  }}
                >
                  This game is ready for you to play. Play here!
                </p>
                <button
                  type="button"
                  onClick={() => setCompactPopup(null)}
                  style={{
                    width: "100%",
                    backgroundColor: "#16a34a",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "9px 12px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Play
                </button>
              </div>
            ) : (
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "10px",
                    marginBottom: "5px",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "17px",
                      fontWeight: 800,
                      color: "#ffffff",
                    }}
                  >
                    {compactPopup.game.name}
                  </h3>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      color:
                        compactPopup.game.price === 0 ? "#4ade80" : "#ff6b86",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {compactPopup.game.price === 0
                      ? "Free"
                      : `₹${compactPopup.game.price}`}
                  </span>
                </div>

                <p
                  style={{
                    margin: "0 0 11px",
                    fontSize: "12.5px",
                    lineHeight: 1.45,
                    color: "#d4d4d8",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {compactPopup.game.twoLineDetail}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "7px",
                    marginBottom: "12px",
                    fontSize: "11.5px",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "7px",
                      padding: "6px 9px",
                    }}
                  >
                    <div style={{ color: "#9e9eab", fontSize: "10px" }}>MODE</div>
                    <div style={{ color: "#ffffff", fontWeight: 700 }}>
                      {compactPopup.game.mode}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "7px",
                      padding: "6px 9px",
                    }}
                  >
                    <div style={{ color: "#9e9eab", fontSize: "10px" }}>
                      PLAYERS
                    </div>
                    <div style={{ color: "#ffffff", fontWeight: 700 }}>
                      {compactPopup.game.players}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "7px",
                      padding: "6px 9px",
                    }}
                  >
                    <div style={{ color: "#9e9eab", fontSize: "10px" }}>
                      RATING
                    </div>
                    <div style={{ color: "#ffcc33", fontWeight: 700 }}>
                      {compactPopup.game.rating}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "7px",
                      padding: "6px 9px",
                    }}
                  >
                    <div style={{ color: "#9e9eab", fontSize: "10px" }}>
                      GAME TYPE
                    </div>
                    <div style={{ color: "#ff6b86", fontWeight: 700 }}>
                      {compactPopup.game.gameType}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  {popupOwned ? (
                    <button
                      type="button"
                      onClick={() => triggerPlayGame(compactPopup.game)}
                      style={{
                        flex: 1,
                        backgroundColor: "#16a34a",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        fontSize: "13px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Play
                    </button>
                  ) : compactPopup.game.price === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        handleClaimFreeGame(compactPopup.game);
                        setCompactPopup({
                          mode: "play",
                          game: compactPopup.game,
                        });
                      }}
                      style={{
                        flex: 1,
                        backgroundColor: "#ff1744",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        fontSize: "13px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Get Free
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openBuyModal(compactPopup.game)}
                      style={{
                        flex: 1,
                        backgroundColor: "#ff1744",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        fontSize: "13px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      Buy Now • ₹{compactPopup.game.price}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleWishlistGame(compactPopup.game)}
                    style={{
                      backgroundColor: popupWishlisted
                        ? "rgba(255, 23, 68, 0.22)"
                        : "rgba(255,255,255,0.08)",
                      color: "#ff6b86",
                      border: "1px solid rgba(255, 23, 68, 0.45)",
                      borderRadius: "8px",
                      padding: "8px 11px",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {popupWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SAFE & SECURE BUY NOW PAYMENT POPUP */}
      {activeBuyGame && (
        <div
          onClick={handleCloseBuyModalAsPending}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.56)",
            backdropFilter: "blur(6px)",
            zIndex: 2600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "380px",
              backgroundColor: "rgba(17, 17, 22, 0.94)",
              border: "1px solid rgba(255, 23, 68, 0.65)",
              borderRadius: "14px",
              padding: "18px 20px",
              color: "#ffffff",
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.85)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <strong style={{ fontSize: "15px", color: "#ff4d6d" }}>
                🔒 Secure Buy — {activeBuyGame.name}
              </strong>
              <button
                type="button"
                onClick={handleCloseBuyModalAsPending}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#a1a1aa",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {buyPaidSuccess ? (
              <div
                style={{
                  padding: "16px 12px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(34, 197, 94, 0.16)",
                  border: "1px solid rgba(34, 197, 94, 0.5)",
                  color: "#4ade80",
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: "13.5px",
                }}
              >
                ✓ Payment Successful! Receipt ID: {buyReceiptCode}
              </div>
            ) : (
              <form
                onSubmit={handleConfirmDirectPayment}
                style={{ display: "flex", flexDirection: "column", gap: "9px" }}
              >
                <div
                  style={{
                    padding: "9px 12px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 23, 68, 0.1)",
                    border: "1px solid rgba(255, 23, 68, 0.3)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "13px",
                  }}
                >
                  <span>{activeBuyGame.category} • Encrypted Checkout</span>
                  <strong style={{ color: "#ff6b86" }}>
                    {activeBuyGame.price === 0
                      ? "Free"
                      : `₹${activeBuyGame.price}`}
                  </strong>
                </div>

                <input
                  type="email"
                  required
                  placeholder="Your Email (for Receipt & License)"
                  value={buyForm.email}
                  onChange={(e) =>
                    setBuyForm({ ...buyForm, email: e.target.value })
                  }
                  style={inputStyle}
                />

                <input
                  type="tel"
                  required
                  pattern="[0-9+\-\s]{10,15}"
                  title="Enter a valid phone number (10-15 digits)"
                  placeholder="Your Phone Number (for Security Alert)"
                  value={buyForm.phone}
                  onChange={(e) =>
                    setBuyForm({ ...buyForm, phone: e.target.value })
                  }
                  style={inputStyle}
                />

                <div
                  style={{ display: "flex", flexDirection: "column", gap: "4px" }}
                >
                  <label htmlFor="gz-buy-platform" style={labelStyle}>
                    Platform
                  </label>
                  <select
                    id="gz-buy-platform"
                    value={buyForm.platform}
                    onChange={(e) =>
                      setBuyForm({ ...buyForm, platform: e.target.value })
                    }
                    style={inputStyle}
                  >
                    <option value="PC">PC</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Xbox">Xbox</option>
                    <option value="PlayStation">PlayStation</option>
                  </select>
                </div>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: "4px" }}
                >
                  <label htmlFor="gz-buy-payment" style={labelStyle}>
                    Payment
                  </label>
                  <select
                    id="gz-buy-payment"
                    value={buyForm.paymentMethod}
                    onChange={(e) =>
                      setBuyForm({ ...buyForm, paymentMethod: e.target.value })
                    }
                    style={inputStyle}
                  >
                    <option value="Debit Card">Debit Card</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="GPay (Online)">GPay (Online)</option>
                    <option value="Gaming Balance">Gaming Balance</option>
                  </select>
                </div>

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12px",
                    color: "#d4d4d8",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    required
                    checked={buyForm.securityConfirmed}
                    onChange={(e) =>
                      setBuyForm({
                        ...buyForm,
                        securityConfirmed: e.target.checked,
                      })
                    }
                  />
                  <span>
                    I verify my email &amp; phone for safe purchase delivery.
                  </span>
                </label>

                <button
                  type="submit"
                  style={{
                    marginTop: "2px",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#ff1744",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "13.5px",
                    cursor: "pointer",
                  }}
                >
                  Pay Now Safely
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MAIN STOREFRONT */}
      {activePage === "store" && (
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div id="home">
                  <CarouselFile
                    onDiscoverGame={(gameTitle) => {
                      const found = ALL_GAMES.find(
                        (g) =>
                          g.name.toLowerCase() ===
                          String(gameTitle || "").toLowerCase()
                      );
                      if (found) focusGameCard(found.id);
                    }}
                  />
                </div>
                <Explore
                  wishlist={wishlistItems}
                  onToggleWishlist={toggleWishlistGame}
                  onBuyNow={openBuyModal}
                  selectedCategory={exploreCategory}
                  onCategoryChange={setExploreCategory}
                  preRegisteredGames={preRegisteredGames}
                  onPreRegister={handlePreRegisterGame}
                  library={libraryItems}
                  setLibrary={setLibraryItems}
                  onClaimFree={handleClaimFreeGame}
                  onGoToLibrary={openLibraryPage}
                  onSendGift={handleGiftNotification}
                />
                <About />
                <Contact />
              </>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </>
  );
}

export default Reactrouter;