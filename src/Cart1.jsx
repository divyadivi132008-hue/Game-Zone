import React, { useState, useEffect, useRef } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import "./App1.css";

import Asphalt from "./assets/Asphalt.jpg";
import Bloodstained from "./assets/Bloodstained.jpg";
import Botanymanor from "./assets/Botanymanor.jpg";
import BreadFred from "./assets/BreadFred.jpg";
import CozyGrove from "./assets/Cozy-Grove.jpg";
import Endfield from "./assets/Endfield.jpg";
import Eternights from "./assets/Eternights.jpg";
import Fortnite from "./assets/Fortnite.jpg";
import Genshin from "./assets/Genshin.jpg";
import Harvesttycoon from "./assets/Harvesttycoon.jpg";
import LeagueofLegends from "./assets/LeagueofLegends.jpg";
import NevernesstoEverness from "./assets/NevernesstoEverness.jpg";
import PetitPlanet from "./assets/PetitPlanet.jpg";
import Speeddrifters from "./assets/Speeddrifters.jpg";
import Styx from "./assets/Styx.jpg";
import Trine from "./assets/Trine.jpg";
import Trine2 from "./assets/Trine2.jpg";
import Trine3 from "./assets/Trine3.jpg";
import Trine4 from "./assets/Trine4.jpg";
import Valorant from "./assets/Valorant.jpg";
import Vampir from "./assets/Vampir.jpg";
import Wherewindsmeet from "./assets/Wherewindsmeet.jpg";
import WutheringWaves from "./assets/WutheringWaves.jpg";

import Ananta from "./assets/Ananta.jpg";
import Cyberpunk2077 from "./assets/Cyberpunk 2077.jpg";
import FrostyFest from "./assets/Frosty Fest.jpg";
import Gta5 from "./assets/GTA 5.jpg";
import Gta6 from "./assets/GTA 6.jpg";
import GtaSanandreas from "./assets/GTA Sanandreas.jpg";
import GtaViceCity from "./assets/GTA Vice city.jpg";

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

const GAME_META = {
  Asphalt: {
    about:
      "High-speed arcade street racing with hypercars, nitro boosts, and fast tracks. Drift through sharp corners and outpace live rivals in every race.",
    mode: "Online & Offline",
    players: "1 - 8 Players",
    type: "Arcade Racing",
    rating: "4.6 ★",
  },
  Bloodstained: {
    about:
      "Gothic action RPG packed with shard abilities, relics, and intense bosses. Explore dark castle halls and customize your combat loadout.",
    mode: "Offline",
    players: "Single Player",
    type: "Action RPG",
    rating: "4.7 ★",
  },
  Botanymanor: {
    about:
      "Puzzle adventure exploring a historic estate and uncovering rare botanical clues. Tend to exotic plants and solve clever environmental mysteries.",
    mode: "Offline",
    players: "Single Player",
    type: "Puzzle Adventure",
    rating: "4.5 ★",
  },
  BreadFred: {
    about:
      "Precision platforming adventure filled with tricky jumps and playful hazards. Time every leap carefully to reach the top of the tower.",
    mode: "Offline & Online",
    players: "1 - 2 Players",
    type: "Precision Platformer",
    rating: "4.4 ★",
  },
  "Cozy-Grove": {
    about:
      "Relaxing life-sim adventure on a haunted island with spirit stories. Gather resources, decorate campfires, and help friendly spectral bears.",
    mode: "Offline",
    players: "Single Player",
    type: "Life-Sim Adventure",
    rating: "4.6 ★",
  },
  Endfield: {
    about:
      "Sci-fi frontier tactical action RPG blending base building with squad combat. Command operators in real-time fights and expand your outpost.",
    mode: "Online",
    players: "1 - 4 Players",
    type: "Sci-Fi Action RPG",
    rating: "4.8 ★",
  },
  Eternights: {
    about:
      "Fast-paced action RPG combining stylish combat, dungeon runs, and story bonds. Slash through threats and make choices that shape your journey.",
    mode: "Offline",
    players: "Single Player",
    type: "Action RPG",
    rating: "4.5 ★",
  },
  Fortnite: {
    about:
      "High-energy shooter arena featuring squad tactics and fast-paced matches. Outbuild, outshoot, and outlast rival squads to claim Victory Royale.",
    mode: "Online",
    players: "5v5 / Squads",
    type: "Battle Royale Shooter",
    rating: "4.6 ★",
  },
  Genshin: {
    about:
      "Open-world action RPG driven by elemental reactions, exploration, and party combos. Glide across vast regions and switch heroes seamlessly in battle.",
    mode: "Online",
    players: "1 - 4 Players",
    type: "Open-World RPG",
    rating: "4.7 ★",
  },
  Harvesttycoon: {
    about:
      "Laid-back farming and town-life adventure focused on crops, seasons, and quests. Grow harvests, raise animals, and build a thriving homestead.",
    mode: "Offline",
    players: "Single Player",
    type: "Farming & Life Sim",
    rating: "4.3 ★",
  },
  "League of Legends": {
    about:
      "Competitive 5v5 lane and teamfight strategy with unique champions. Outplay opponents, secure objectives, and destroy the enemy Nexus.",
    mode: "Online",
    players: "5v5 Multiplayer",
    type: "MOBA Strategy",
    rating: "4.6 ★",
  },
  "Neverness to Everness": {
    about:
      "Supernatural urban open-world RPG filled with anomalies and action combat. Explore city districts, take on contracts, and uncover hidden mysteries.",
    mode: "Online",
    players: "1 - 4 Players",
    type: "Urban Open-World RPG",
    rating: "4.8 ★",
  },
  PetitPlanet: {
    about:
      "Whimsical cosmic adventure where you nurture your own planet and neighbors. Craft, explore cozy worlds, and visit friends across the stars.",
    mode: "Online & Offline",
    players: "1 - 4 Players",
    type: "Cosmic Life Adventure",
    rating: "4.7 ★",
  },
  Styx: {
    about:
      "Stealth-driven action title rewarding shadows, infiltration, and clever takedowns. Slip past guards undetected and strike from the dark.",
    mode: "Offline & Online",
    players: "1 - 2 Players",
    type: "Stealth Action",
    rating: "4.5 ★",
  },
  Trine: {
    about:
      "Fantasy action-platformer switching between three heroes with distinct skills. Combine wizard spells, knight combat, and thief agility to pass traps.",
    mode: "Offline & Online",
    players: "1 - 3 Players",
    type: "Fantasy Platformer",
    rating: "4.6 ★",
  },
  Trine2: {
    about:
      "Fairy-tale action adventure with puzzles, combat, and physics traps. Team up or swap characters to solve inventive stages across lush realms.",
    mode: "Offline & Online",
    players: "1 - 3 Players",
    type: "Action Puzzle Adventure",
    rating: "4.7 ★",
  },
  Trine3: {
    about:
      "3D realm-hopping action adventure expanding hero abilities across vibrant worlds. Navigate floating ruins and solve multi-layered challenges.",
    mode: "Offline & Online",
    players: "1 - 3 Players",
    type: "3D Action Adventure",
    rating: "4.2 ★",
  },
  Trine4: {
    about:
      "Side-scrolling fantasy adventure with polished puzzle-solving and boss fights. Journey through enchanted forests with smooth co-op and solo play.",
    mode: "Offline & Online",
    players: "1 - 4 Players",
    type: "Puzzle Action RPG",
    rating: "4.7 ★",
  },
  Valorant: {
    about:
      "Tactical 5v5 character shooter built around crisp gunplay and ability strategy. Coordinate team pushes, plant spikes, and clutch high-stakes rounds.",
    mode: "Online",
    players: "5v5 Multiplayer",
    type: "Tactical Shooter",
    rating: "4.6 ★",
  },
  Vampir: {
    about:
      "Dark fantasy action with vampiric powers, night hunts, and relentless combat. Master fast combos and supernatural abilities in shadowy arenas.",
    mode: "Offline",
    players: "Single Player",
    type: "Dark Action RPG",
    rating: "4.4 ★",
  },
  "Where Winds Meet": {
    about:
      "Open-world martial arts adventure blending combat, movement, and lore. Leap across rooftops, master swordplay, and forge your own path.",
    mode: "Offline & Online",
    players: "1 - 4 Players",
    type: "Wuxia Open-World RPG",
    rating: "4.8 ★",
  },
  "Wuthering Waves": {
    about:
      "Fast open-world action RPG featuring nimble movement and resonance skills. Chain dodges, parries, and Echo abilities in high-speed battles.",
    mode: "Online",
    players: "1 - 3 Players",
    type: "Action RPG",
    rating: "4.7 ★",
  },
  Speeddrifters: {
    about:
      "Drift-heavy racing action with tight corners, boost timing, and fast tracks. Chain turbo drifts to leave rivals behind on every lap.",
    mode: "Online & Offline",
    players: "1 - 6 Players",
    type: "Drift Racing",
    rating: "4.5 ★",
  },
  Ananta: {
    about:
      "Stylish urban open-world action RPG with dynamic traversal and fast-paced combat. Swing through city streets and tackle high-energy missions.",
    mode: "Online",
    players: "1 - 4 Players",
    type: "Urban Action RPG",
    rating: "4.8 ★",
  },
  "Cyberpunk 2077": {
    about:
      "Futuristic open-world action RPG set in Night City with cyberware and intense gunplay. Shape your story through choices, upgrades, and street action.",
    mode: "Offline",
    players: "Single Player",
    type: "Sci-Fi Action RPG",
    rating: "4.8 ★",
  },
  "Frosty Fest": {
    about:
      "High-speed winter arcade racing featuring icy tracks, boosts, and rival showdowns. Hold drift control on snow circuits and chase top podiums.",
    mode: "Online & Offline",
    players: "1 - 8 Players",
    type: "Winter Arcade Racing",
    rating: "4.6 ★",
  },
  "GTA 5": {
    about:
      "Open-world action-adventure across Los Santos with heist missions and street action. Drive fast vehicles, explore huge maps, and jump into online modes.",
    mode: "Online & Offline",
    players: "1 - 30 Players",
    type: "Open-World Action",
    rating: "4.9 ★",
  },
  "GTA 6": {
    about:
      "Next-gen open-world action-adventure set across vibrant modern cities and dynamic worlds. Experience high-speed chases, story arcs, and living worlds.",
    mode: "Online & Offline",
    players: "Single / Multiplayer",
    type: "Next-Gen Open-World",
    rating: "4.9 ★",
  },
  "GTA Sanandreas": {
    about:
      "Classic open-world action-adventure following gang turf wars, missions, and city life. Explore three cities, customize rides, and complete story jobs.",
    mode: "Offline",
    players: "Single Player",
    type: "Classic Open-World",
    rating: "4.8 ★",
  },
  "GTA Vice city": {
    about:
      "Neon-soaked open-world action-adventure with fast cars, music, and high-stakes missions. Rise through the city streets in a vibrant retro setting.",
    mode: "Offline",
    players: "Single Player",
    type: "Retro Open-World",
    rating: "4.7 ★",
  },
};

const UNINSTALLED_IDS_KEY = "gz_uninstalled_game_ids";
const UNINSTALLED_NAMES_KEY = "gz_uninstalled_game_names";

function readStringSet(key) {
  try {
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.map((v) => String(v)) : []);
  } catch {
    return new Set();
  }
}

function writeStringSet(key, setObj) {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
  } catch {
    // ignore
  }
}

function isLibraryStorageKey(key) {
  return (
    typeof key === "string" &&
    (key === "gz_library" ||
      key === "gz_library_games" ||
      key.startsWith("gz_library__") ||
      key.startsWith("gz_library_games__"))
  );
}

function readAllLibraryStorage() {
  try {
    const collected = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (isLibraryStorageKey(key)) {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            collected.push(...parsed);
          }
        }
      }
    }
    return collected.filter(
      (item, idx, arr) =>
        item && arr.findIndex((x) => String(x.id) === String(item.id)) === idx
    );
  } catch {
    return [];
  }
}

function Cart1({
  wishlist = [],
  onToggleWishlist,
  onBuyNow,
  selectedCategory = "All",
  onCategoryChange,
  preRegisteredGames = [],
  onPreRegister,
  library = [],
  setLibrary,
  onClaimFree,
  onSendGift,
}) {
  const games = [
    { id: 1, name: "Asphalt", price: 899, oldPrice: 1499, discountLabel: "40% OFF", statusType: "discount", isUpdated: true, category: "Racing", image: Asphalt },
    { id: 2, name: "Bloodstained", price: 1299, statusType: "normal", category: "Action", image: Bloodstained },
    { id: 3, name: "Botanymanor", price: 479, oldPrice: 799, discountLabel: "40% OFF", statusType: "discount", is2026: true, category: "Adventure", image: Botanymanor },
    { id: 4, name: "BreadFred", price: 0, statusType: "free", category: "Adventure", image: BreadFred },
    { id: 5, name: "Cozy-Grove", price: 699, statusType: "normal", isUpdated: true, category: "Adventure", image: CozyGrove },
    { id: 6, name: "Endfield", price: 1499, statusType: "upcoming", isNew: true, is2026: true, category: "Action", image: Endfield },
    { id: 7, name: "Eternights", price: 719, oldPrice: 1199, discountLabel: "40% OFF", statusType: "discount", category: "Action", image: Eternights },
    { id: 8, name: "Fortnite", price: 0, statusType: "free", isUpdated: true, is2026: true, category: "Shooter", image: Fortnite },
    { id: 9, name: "Genshin", price: 0, statusType: "free", isUpdated: true, is2026: true, category: "Action", image: Genshin },
    { id: 10, name: "Harvesttycoon", price: 899, statusType: "normal", category: "Adventure", image: Harvesttycoon },
    { id: 11, name: "League of Legends", price: 0, statusType: "free", isUpdated: true, is2026: true, category: "Action", image: LeagueofLegends },
    { id: 12, name: "Neverness to Everness", price: 0, statusType: "free", isNew: true, is2026: true, category: "Adventure", image: NevernesstoEverness },
    { id: 13, name: "PetitPlanet", price: 749, statusType: "upcoming", isNew: true, is2026: true, category: "Adventure", image: PetitPlanet },
    { id: 14, name: "Styx", price: 659, oldPrice: 1099, discountLabel: "40% OFF", statusType: "discount", category: "Action", image: Styx },
    { id: 15, name: "Trine", price: 649, statusType: "normal", category: "Action", image: Trine },
    { id: 16, name: "Trine2", price: 449, oldPrice: 749, discountLabel: "40% OFF", statusType: "discount", category: "Action", image: Trine2 },
    { id: 17, name: "Trine3", price: 849, statusType: "normal", category: "Action", image: Trine3 },
    { id: 18, name: "Trine4", price: 949, statusType: "normal", isUpdated: true, category: "Action", image: Trine4 },
    { id: 19, name: "Valorant", price: 0, statusType: "free", isUpdated: true, is2026: true, category: "Shooter", image: Valorant },
    { id: 20, name: "Vampir", price: 899, oldPrice: 1499, discountLabel: "40% OFF", statusType: "discount", isNew: true, is2026: true, category: "Action", image: Vampir },
    { id: 21, name: "Where Winds Meet", price: 959, oldPrice: 1599, discountLabel: "40% OFF", statusType: "discount", isUpdated: true, is2026: true, category: "Adventure", image: Wherewindsmeet },
    { id: 22, name: "Wuthering Waves", price: 0, statusType: "free", isUpdated: true, is2026: true, category: "Adventure", image: WutheringWaves },
    { id: 23, name: "Speeddrifters", price: 1199, statusType: "normal", category: "Racing", image: Speeddrifters },
    { id: 24, name: "Ananta", price: 0, statusType: "free", isNew: true, is2026: true, category: "Action", image: Ananta },
    { id: 25, name: "Cyberpunk 2077", price: 1319, oldPrice: 2199, discountLabel: "40% OFF", statusType: "discount", isUpdated: true, is2026: true, category: "Shooter", image: Cyberpunk2077 },
    { id: 26, name: "Frosty Fest", price: 1099, statusType: "upcoming", isNew: true, is2026: true, category: "Racing", image: FrostyFest },
    { id: 27, name: "GTA 5", price: 1199, oldPrice: 1999, discountLabel: "40% OFF", statusType: "discount", isUpdated: true, is2026: true, category: "Action", image: Gta5 },
    { id: 28, name: "GTA 6", price: 2999, statusType: "upcoming", isNew: true, is2026: true, category: "Action", image: Gta6 },
    { id: 29, name: "GTA Sanandreas", price: 899, statusType: "normal", category: "Adventure", image: GtaSanandreas },
    { id: 30, name: "GTA Vice city", price: 479, oldPrice: 799, discountLabel: "40% OFF", statusType: "discount", category: "Adventure", image: GtaViceCity },
  ];

  const categories = ["All", "Action", "Shooter", "Racing", "Adventure"];

  const sortOptions = [
    { value: "all", label: "All Games" },
    { value: "discount", label: "Discount" },
    { value: "free", label: "Free to Play" },
    { value: "upcoming", label: "Upcoming" },
    { value: "normal", label: "Normal" },
    { value: "new-updated", label: "New & Updated" },
    { value: "2026", label: "2026" },
  ];

  const [category, setCategory] = useState(selectedCategory || "All");
  const [sortFilter, setSortFilter] = useState("all");
  const [localPreReg, setLocalPreReg] = useState([]);
  const [localWishlist, setLocalWishlist] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("gz_wishlist_games") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [localLibrary, setLocalLibrary] = useState(() => readAllLibraryStorage());

  const uninstalledIdsRef = useRef(readStringSet(UNINSTALLED_IDS_KEY));
  const uninstalledNamesRef = useRef(readStringSet(UNINSTALLED_NAMES_KEY));

  const [activeGameModal, setActiveGameModal] = useState(null);
  const [playingGameModal, setPlayingGameModal] = useState(null);

  const detailVideoRef = useRef(null);
  const playVideoRef = useRef(null);

  const [giftGame, setGiftGame] = useState(null);
  const [friendName, setFriendName] = useState("");
  const [friendEmail, setFriendEmail] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [giftPayment, setGiftPayment] = useState("Debit Card");
  const [giftLetter, setGiftLetter] = useState("");
  const [giftSecurityConfirmed, setGiftSecurityConfirmed] = useState(false);
  const [generatedGiftPin, setGeneratedGiftPin] = useState("");
  const [giftSentStatus, setGiftSentStatus] = useState(false);

  const gridRef = useRef(null);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeGameModal) return;
    const vid = detailVideoRef.current;
    if (!vid) return;

    vid.muted = true;
    vid.playsInline = true;
    vid.load();
    const promise = vid.play();
    if (promise && typeof promise.then === "function") {
      promise.catch(() => {});
    }
  }, [activeGameModal]);

  useEffect(() => {
    if (!playingGameModal) return;
    const vid = playVideoRef.current;
    if (!vid) return;

    vid.muted = true;
    vid.playsInline = true;
    vid.load();
    const promise = vid.play();
    if (promise && typeof promise.then === "function") {
      promise.catch(() => {});
    }
  }, [playingGameModal]);

  useEffect(() => {
    const removeGameEverywhere = (game) => {
      const targetId = game?.id;
      const targetName = (game?.name || "").toLowerCase().trim();
      if (!targetId && !targetName) return;

      if (targetId != null) {
        uninstalledIdsRef.current.add(String(targetId));
        writeStringSet(UNINSTALLED_IDS_KEY, uninstalledIdsRef.current);
      }
      if (targetName) {
        uninstalledNamesRef.current.add(targetName);
        writeStringSet(UNINSTALLED_NAMES_KEY, uninstalledNamesRef.current);
      }

      const keepFilter = (g) => {
        const sameId = targetId != null && String(g?.id) === String(targetId);
        const sameName =
          targetName && (g?.name || "").toLowerCase().trim() === targetName;
        return !(sameId || sameName);
      };

      setLocalLibrary((prev) => {
        const next = prev.filter(keepFilter);
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (isLibraryStorageKey(key)) {
              const raw = localStorage.getItem(key);
              if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                  localStorage.setItem(
                    key,
                    JSON.stringify(parsed.filter(keepFilter))
                  );
                }
              }
            }
          }
        } catch {
          // ignore
        }
        return next;
      });

      if (typeof setLibrary === "function") {
        setLibrary((prev = []) =>
          Array.isArray(prev) ? prev.filter(keepFilter) : []
        );
      }
    };

    const syncOwnedFromStorage = () => {
      try {
        uninstalledIdsRef.current = readStringSet(UNINSTALLED_IDS_KEY);
        uninstalledNamesRef.current = readStringSet(UNINSTALLED_NAMES_KEY);

        const collected = readAllLibraryStorage();
        const merged = collected.filter((item) => {
          if (!item) return false;
          const idStr = item.id != null ? String(item.id) : "";
          const nameStr = (item.name || "").toLowerCase().trim();
          return (
            !uninstalledIdsRef.current.has(idStr) &&
            (!nameStr || !uninstalledNamesRef.current.has(nameStr))
          );
        });
        setLocalLibrary(merged);
      } catch {
        // ignore
      }
    };

    const onPlayGameEvent = (e) => {
      if (e.detail) {
        const found = games.find((g) => g.id === e.detail.id) || e.detail;
        setActiveGameModal(null);
        setPlayingGameModal(found);
      }
    };

    const onUninstallEvent = (e) => {
      if (e.detail) {
        removeGameEverywhere(e.detail);
      }
    };

    syncOwnedFromStorage();
    window.addEventListener("gz:play-game", onPlayGameEvent);
    window.addEventListener("gz:uninstall-game", onUninstallEvent);
    const interval = setInterval(syncOwnedFromStorage, 500);
    return () => {
      window.removeEventListener("gz:play-game", onPlayGameEvent);
      window.removeEventListener("gz:uninstall-game", onUninstallEvent);
      clearInterval(interval);
    };
  });

  const filteredGames = games.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    if (!matchesCategory) return false;

    if (sortFilter === "discount") return item.statusType === "discount";
    if (sortFilter === "free") return item.statusType === "free";
    if (sortFilter === "upcoming") return item.statusType === "upcoming";
    if (sortFilter === "normal") return item.statusType === "normal";
    if (sortFilter === "new-updated")
      return Boolean(item.isNew || item.isUpdated);
    if (sortFilter === "2026") return Boolean(item.is2026);
    return true;
  });

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;

    const cards = Array.from(container.querySelectorAll(".gz-scroll-card"));

    if (typeof IntersectionObserver === "undefined") {
      cards.forEach((card) => card.classList.add("is-arrived"));
      return;
    }

    let step = 0;
    let resetTimer = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Math.min(step * 45, 220);
            step += 1;
            entry.target.style.setProperty("--gz-delay", `${delay}ms`);
            entry.target.classList.add("is-arrived");

            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
              step = 0;
            }, 60);
          } else {
            entry.target.style.setProperty("--gz-delay", "0ms");
            entry.target.classList.remove("is-arrived");
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "20px 0px 20px 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => {
      clearTimeout(resetTimer);
      observer.disconnect();
    };
  }, [category, sortFilter, filteredGames.length]);

  const isGameWishlisted = (gameId) => {
    if (wishlist && wishlist.length > 0) {
      return wishlist.some((g) => g.id === gameId);
    }
    return localWishlist.some((g) => g.id === gameId);
  };

  const handleWishlistClick = (e, game) => {
    if (e) e.stopPropagation();
    setLocalWishlist((prev) => {
      const exists = prev.some((g) => g.id === game.id);
      const next = exists ? prev.filter((g) => g.id !== game.id) : [game, ...prev];
      try {
        localStorage.setItem("gz_wishlist_games", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    if (onToggleWishlist) {
      onToggleWishlist(game);
    }
    window.dispatchEvent(new CustomEvent("gz:toggle-wishlist", { detail: game }));
  };

  const clearUninstalledFlag = (game) => {
    if (!game) return;
    if (game.id != null) {
      uninstalledIdsRef.current.delete(String(game.id));
      writeStringSet(UNINSTALLED_IDS_KEY, uninstalledIdsRef.current);
    }
    const nameKey = (game.name || "").toLowerCase().trim();
    if (nameKey) {
      uninstalledNamesRef.current.delete(nameKey);
      writeStringSet(UNINSTALLED_NAMES_KEY, uninstalledNamesRef.current);
    }
  };

  const handleBuyNowClick = (game) => {
    clearUninstalledFlag(game);
    setActiveGameModal(null);
    if (onBuyNow) {
      onBuyNow(game);
    }
    window.dispatchEvent(new CustomEvent("gz:buy-now", { detail: game }));
  };

  const handlePlayClick = (game) => {
    setActiveGameModal(null);
    setPlayingGameModal(game);
  };

  const isGamePreRegistered = (gameId) => {
    if (preRegisteredGames && preRegisteredGames.length > 0) {
      return preRegisteredGames.some((g) => g.id === gameId);
    }
    return localPreReg.some((g) => g.id === gameId);
  };

  const isGameUnlocked = (gameId) => {
    const matchedGame = games.find((g) => String(g.id) === String(gameId));
    const nameKey = (matchedGame?.name || "").toLowerCase().trim();
    if (uninstalledIdsRef.current.has(String(gameId))) {
      return false;
    }
    if (nameKey && uninstalledNamesRef.current.has(nameKey)) {
      return false;
    }
    if (typeof setLibrary === "function" && Array.isArray(library)) {
      return library.some((g) => String(g.id) === String(gameId));
    }
    return localLibrary.some((g) => String(g.id) === String(gameId));
  };

  const handleSelectCategory = (cat) => {
    setCategory(cat);
    if (onCategoryChange) {
      onCategoryChange(cat);
    }
  };

  const handlePreRegisterClick = (game) => {
    if (isGamePreRegistered(game.id)) return;
    setLocalPreReg((prev) => [...prev, game]);
    if (onPreRegister) {
      onPreRegister(game);
    }
    window.dispatchEvent(new CustomEvent("gz:preregister", { detail: game }));
  };

  const handleGetFreeGame = (game) => {
    clearUninstalledFlag(game);
    const libEntry = {
      id: game.id,
      name: game.name,
      category: game.category,
      image: game.image,
      price: 0,
      freeToPlay: true,
    };

    setLocalLibrary((prev) => {
      const next = prev.some((item) => item.id === game.id)
        ? prev
        : [...prev, libEntry];
      try {
        localStorage.setItem("gz_library", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    if (setLibrary) {
      setLibrary((prev = []) =>
        prev.some((item) => item.id === game.id) ? prev : [...prev, libEntry]
      );
    }

    if (onClaimFree) {
      onClaimFree(libEntry);
    }
    window.dispatchEvent(new CustomEvent("gz:claim-free", { detail: libEntry }));
  };

  const openGiftPopup = (e, game) => {
    if (e) e.stopPropagation();
    setGiftGame(game);
    setFriendName("");
    setFriendEmail("");
    setSenderEmail("");
    setSenderPhone("");
    setGiftPayment("Debit Card");
    setGiftLetter("");
    setGiftSecurityConfirmed(false);
    setGeneratedGiftPin("");
    setGiftSentStatus(false);
  };

  const closeGiftPopup = () => {
    setGiftGame(null);
    setFriendName("");
    setFriendEmail("");
    setSenderEmail("");
    setSenderPhone("");
    setGiftPayment("Debit Card");
    setGiftLetter("");
    setGiftSecurityConfirmed(false);
    setGeneratedGiftPin("");
    setGiftSentStatus(false);
  };

  const handleGiftSubmit = (e) => {
    e.preventDefault();
    if (!giftGame || !giftSecurityConfirmed) return;

    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    const payload = {
      game: giftGame,
      friendName: friendName.trim(),
      friendEmail: friendEmail.trim(),
      senderEmail: senderEmail.trim(),
      senderPhone: senderPhone.trim(),
      giftPin: pin,
      payment: giftPayment,
      letter: giftLetter.trim(),
    };

    if (onSendGift) {
      onSendGift(payload);
    }
    window.dispatchEvent(new CustomEvent("gz:send-gift", { detail: payload }));

    setGeneratedGiftPin(pin);
    setGiftSentStatus(true);
    setTimeout(() => {
      closeGiftPopup();
    }, 1600);
  };

  const renderStatusPill = (item) => {
    if (item.statusType === "free") {
      return <span className="gz-status-pill gz-pill-free">Free to Play</span>;
    }
    if (item.statusType === "upcoming") {
      return <span className="gz-status-pill gz-pill-upcoming">Upcoming</span>;
    }
    if (item.statusType === "discount") {
      return (
        <span className="gz-status-pill gz-pill-discount">
          {item.discountLabel || "Discount"}
        </span>
      );
    }
    return null;
  };

  const renderPriceBlock = (item) => {
    if (item.statusType === "free") {
      return <p className="game-price gz-price-free">Free to Play</p>;
    }
    if (item.statusType === "upcoming") {
      return (
        <p className="game-price gz-price-upcoming">
          Pre-register for Release Alert
        </p>
      );
    }
    if (item.statusType === "discount" && item.oldPrice) {
      return (
        <p className="game-price gz-discount-price-row">
          <span className="gz-red-cut-price">₹{item.oldPrice}</span>
          <span className="gz-final-price">₹{item.price}</span>
        </p>
      );
    }
    return <p className="game-price">₹{item.price}</p>;
  };

  const renderPrimaryButton = (item) => {
    if (item.statusType === "upcoming") {
      const done = isGamePreRegistered(item.id);
      return (
        <button
          type="button"
          className="gz-cart-action-btn"
          onClick={() => handlePreRegisterClick(item)}
          style={done ? { backgroundColor: "#16a34a", color: "#ffffff" } : {}}
        >
          {done ? "✓ Pre-registered" : "Pre-register"}
        </button>
      );
    }

    if (isGameUnlocked(item.id)) {
      return (
        <button
          type="button"
          className="gz-cart-action-btn"
          onClick={() => handlePlayClick(item)}
          style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
        >
          Play
        </button>
      );
    }

    if (item.statusType === "free") {
      return (
        <button
          type="button"
          className="gz-cart-action-btn"
          onClick={() => handleGetFreeGame(item)}
        >
          Get Free
        </button>
      );
    }

    return (
      <button
        type="button"
        className="gz-cart-action-btn"
        onClick={() => handleBuyNowClick(item)}
      >
        Buy Now
      </button>
    );
  };

  const modalMeta = activeGameModal
    ? GAME_META[activeGameModal.name] || {
        about:
          "Action-packed digital release ready for your Game Zone Library. Jump into fast sessions and unlock rewards.",
        mode: "Online & Offline",
        players: "1 - 4 Players",
        type: activeGameModal.category,
        rating: "4.6 ★",
      }
    : null;

  const modalVideo = activeGameModal ? GAME_VIDEOS[activeGameModal.name] : null;
  const activePlayVideo = playingGameModal
    ? GAME_VIDEOS[playingGameModal.name]
    : null;

  const giftAmountText =
    giftGame && (!giftGame.price || giftGame.price === 0)
      ? "Free"
      : `₹${giftGame ? giftGame.price : 0}`;

  const giftInputStyle = {
    padding: "8px 11px",
    borderRadius: "8px",
    border: "1px solid #2c2c35",
    backgroundColor: "rgba(24, 24, 31, 0.92)",
    color: "#ffffff",
    fontSize: "13px",
  };

  const giftLabelStyle = {
    fontSize: "12px",
    fontWeight: 700,
    color: "#d4d4d8",
  };

  return (
    <div className="game-shop-app">
      <style>{`
        .gz-scroll-card {
          --gz-delay: 0ms;
          opacity: 0;
          transform: translate3d(0, 28px, 0) scale(0.84);
          transition: opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1) var(--gz-delay),
                      transform 0.48s cubic-bezier(0.22, 1, 0.36, 1) var(--gz-delay);
          will-change: transform, opacity;
        }
        .gz-scroll-card.is-arrived {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      `}</style>

      <section className="games-section" id="explore">
        <h2>Explore Games</h2>

        <p
          style={{
            marginTop: "6px",
            marginBottom: "8px",
            color: "#b8b8c2",
            fontSize: "14px",
            lineHeight: 1.55,
          }}
        >
          <strong style={{ color: "#ffffff", fontWeight: 700 }}>
            PLAY. GIFT. CONQUER.
          </strong>{" "}
          Discover action-packed hits, free-to-play arenas, racing thrills, and
          upcoming releases in one place.
        </p>

        <div className="gz-side-filter-row">
          <div className="game-categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={category === cat ? "active" : ""}
                onClick={() => handleSelectCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gz-sort-side">
            <label htmlFor="gz-sort-select">Sort:</label>
            <select
              id="gz-sort-select"
              value={sortFilter}
              onChange={(e) => setSortFilter(e.target.value)}
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="game-grid" ref={gridRef}>
          {filteredGames.length > 0 ? (
            filteredGames.map((item) => {
              const wishlisted = isGameWishlisted(item.id);
              return (
                <div
                  className="game-card gz-cyber-card gz-scroll-card"
                  id={`game-${item.id}`}
                  key={item.id}
                >
                  <div
                    className="gz-card-media"
                    onClick={() => setActiveGameModal(item)}
                    style={{ cursor: "pointer" }}
                  >
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>

                  <div
                    className="gz-card-meta-row"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <span className="game-tag">{item.category}</span>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginLeft: "auto",
                      }}
                    >
                      {renderStatusPill(item)}
                      <button
                        type="button"
                        title={`Gift ${item.name}`}
                        aria-label={`Gift ${item.name}`}
                        onClick={(e) => openGiftPopup(e, item)}
                        style={{
                          padding: "3px 7px",
                          borderRadius: "6px",
                          border: "1px solid rgba(255, 23, 68, 0.5)",
                          backgroundColor: "rgba(255, 23, 68, 0.14)",
                          color: "#ffffff",
                          fontSize: "12.5px",
                          lineHeight: 1.2,
                          cursor: "pointer",
                        }}
                      >
                        🎁
                      </button>
                      <button
                        type="button"
                        title={
                          wishlisted ? "Remove from Wishlist" : "Add to Wishlist"
                        }
                        aria-label="Wishlist"
                        onClick={(e) => handleWishlistClick(e, item)}
                        style={{
                          padding: "4px 7px",
                          borderRadius: "6px",
                          border: "1px solid rgba(255, 23, 68, 0.5)",
                          backgroundColor: wishlisted
                            ? "rgba(255, 23, 68, 0.25)"
                            : "rgba(255, 255, 255, 0.06)",
                          color: wishlisted ? "#ff4d6d" : "#e4e4e7",
                          fontSize: "12.5px",
                          lineHeight: 1.2,
                          cursor: "pointer",
                        }}
                      >
                        {wishlisted ? <FaHeart /> : <FaRegHeart />}
                      </button>
                    </div>
                  </div>

                  <h3>{item.name}</h3>
                  {renderPriceBlock(item)}

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginTop: "8px",
                    }}
                  >
                    {renderPrimaryButton(item)}
                    <button
                      type="button"
                      className="gz-cart-detail-btn"
                      onClick={() => setActiveGameModal(item)}
                    >
                      Details
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="no-games">No games found in this category.</p>
          )}
        </div>
      </section>

      {/* GAME DETAILS POPUP */}
      {activeGameModal && modalMeta && (
        <div
          className="gz-modal-backdrop"
          onClick={() => setActiveGameModal(null)}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.38)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            className="gz-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "410px",
              padding: "16px",
              backgroundColor: "rgba(15, 15, 22, 0.78)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 23, 68, 0.55)",
              borderRadius: "14px",
              color: "#ffffff",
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
              <button
                type="button"
                onClick={() => setActiveGameModal(null)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "none",
                  borderRadius: "6px",
                  color: "#e4e4e7",
                  fontSize: "13px",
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
                marginBottom: "11px",
              }}
            >
              {modalVideo ? (
                <video
                  ref={detailVideoRef}
                  key={`${activeGameModal.id}-${modalVideo}`}
                  src={modalVideo}
                  poster={activeGameModal.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="auto"
                  style={{
                    width: "100%",
                    height: "165px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              ) : (
                <img
                  src={activeGameModal.image}
                  alt={activeGameModal.name}
                  style={{
                    width: "100%",
                    height: "165px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "10px",
                marginBottom: "5px",
              }}
            >
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 800 }}>
                {activeGameModal.name}
              </h3>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  color: activeGameModal.price === 0 ? "#4ade80" : "#ff6b86",
                  whiteSpace: "nowrap",
                }}
              >
                {activeGameModal.price === 0
                  ? "Free"
                  : `₹${activeGameModal.price}`}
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
              {modalMeta.about}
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
                  {modalMeta.mode}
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
                <div style={{ color: "#9e9eab", fontSize: "10px" }}>PLAYERS</div>
                <div style={{ color: "#ffffff", fontWeight: 700 }}>
                  {modalMeta.players}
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
                <div style={{ color: "#9e9eab", fontSize: "10px" }}>RATING</div>
                <div style={{ color: "#ffcc33", fontWeight: 700 }}>
                  {modalMeta.rating}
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
                  {modalMeta.type}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              {isGameUnlocked(activeGameModal.id) ? (
                <button
                  type="button"
                  onClick={() => handlePlayClick(activeGameModal)}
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
              ) : activeGameModal.price === 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    handleGetFreeGame(activeGameModal);
                    handlePlayClick(activeGameModal);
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
                  onClick={() => handleBuyNowClick(activeGameModal)}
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
                  Buy Now • ₹{activeGameModal.price}
                </button>
              )}

              <button
                type="button"
                onClick={(e) => handleWishlistClick(e, activeGameModal)}
                style={{
                  backgroundColor: isGameWishlisted(activeGameModal.id)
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
                {isGameWishlisted(activeGameModal.id)
                  ? "♥ Wishlisted"
                  : "♡ Wishlist"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CLEAN PLAY POPUP */}
      {playingGameModal && (
        <div
          className="gz-modal-backdrop"
          onClick={() => setPlayingGameModal(null)}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.38)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            className="gz-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "390px",
              padding: "14px 16px",
              backgroundColor: "rgba(15, 15, 22, 0.76)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 23, 68, 0.55)",
              borderRadius: "14px",
              color: "#ffffff",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: "8px",
              }}
            >
              <button
                type="button"
                onClick={() => setPlayingGameModal(null)}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "none",
                  borderRadius: "6px",
                  color: "#e4e4e7",
                  fontSize: "13px",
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
              {activePlayVideo ? (
                <video
                  ref={playVideoRef}
                  key={`${playingGameModal.id}-${activePlayVideo}`}
                  src={activePlayVideo}
                  poster={playingGameModal.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="auto"
                  style={{
                    width: "100%",
                    height: "165px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              ) : (
                <img
                  src={playingGameModal.image}
                  alt={playingGameModal.name}
                  style={{
                    width: "100%",
                    height: "165px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
            </div>

            <h3 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: 800 }}>
              {playingGameModal.name}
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
              onClick={() => setPlayingGameModal(null)}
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
        </div>
      )}

      {/* SAFE GIFT GAME MODAL */}
      {giftGame && (
        <div
          className="gz-modal-backdrop"
          onClick={closeGiftPopup}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div
            className="gz-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "390px",
              padding: "16px 18px",
              backgroundColor: "rgba(18, 18, 24, 0.94)",
              border: "1px solid rgba(255, 23, 68, 0.65)",
              borderRadius: "14px",
              color: "#ffffff",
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
                🎁 Safe Gift — {giftGame.name}
              </strong>
              <button
                type="button"
                onClick={closeGiftPopup}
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

            {giftSentStatus ? (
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
                ✓ Gift Sent to {friendName}! Security PIN: {generatedGiftPin}
              </div>
            ) : (
              <form
                onSubmit={handleGiftSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <div
                  style={{
                    padding: "8px 10px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(255, 23, 68, 0.1)",
                    border: "1px solid rgba(255, 23, 68, 0.3)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12.5px",
                  }}
                >
                  <span>Protected Gift Delivery</span>
                  <strong style={{ color: "#ff6b86" }}>{giftAmountText}</strong>
                </div>

                <input
                  type="text"
                  required
                  placeholder="Friend's Name"
                  value={friendName}
                  onChange={(e) => setFriendName(e.target.value)}
                  style={giftInputStyle}
                />

                <input
                  type="email"
                  required
                  placeholder="Friend's Email Address"
                  value={friendEmail}
                  onChange={(e) => setFriendEmail(e.target.value)}
                  style={giftInputStyle}
                />

                <input
                  type="email"
                  required
                  placeholder="Your Email (for Gift Receipt)"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  style={giftInputStyle}
                />

                <input
                  type="tel"
                  required
                  pattern="[0-9+\-\s]{10,15}"
                  title="Enter a valid phone number (10-15 digits)"
                  placeholder="Your Phone Number (for Security Alert)"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  style={giftInputStyle}
                />

                <div
                  style={{ display: "flex", flexDirection: "column", gap: "4px" }}
                >
                  <label htmlFor="gz-gift-payment" style={giftLabelStyle}>
                    Payment
                  </label>
                  <select
                    id="gz-gift-payment"
                    value={giftPayment}
                    onChange={(e) => setGiftPayment(e.target.value)}
                    style={giftInputStyle}
                  >
                    <option value="Debit Card">Debit Card</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="GPay (Online)">GPay (Online)</option>
                    <option value="Gaming Balance">Gaming Balance</option>
                  </select>
                </div>

                <textarea
                  rows={2}
                  placeholder="Write a personal gift note (optional)..."
                  value={giftLetter}
                  onChange={(e) => setGiftLetter(e.target.value)}
                  style={{ ...giftInputStyle, resize: "vertical" }}
                />

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    fontSize: "11.5px",
                    color: "#d4d4d8",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    required
                    checked={giftSecurityConfirmed}
                    onChange={(e) => setGiftSecurityConfirmed(e.target.checked)}
                  />
                  <span>
                    I verify my contact info for safe gift delivery &amp; PIN.
                  </span>
                </label>

                <button
                  type="submit"
                  style={{
                    marginTop: "2px",
                    padding: "9px 12px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#ff1744",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  Send Gift Safely
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart1;