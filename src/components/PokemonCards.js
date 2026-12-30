"use client";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import PokemonDetailModal, { getDefaultCardNumber } from "./PokemonDetailModal";

const TOTAL = 151;

// ✏️ CARDS YOU STILL NEED — the only place to change the collection.
// List National Dex numbers (Bulbasaur = 1, Pikachu = 25, Mew = 151).
// Got a new card? Delete its number here, then redeploy.
// Every number NOT in this list counts as owned. Visitors can't change this.
const MISSING_IDS = [
  3, 9, 18, 26, 31, 34, 36, 40, 65, 71, 94, 101,
  106, 110, 112, 117, 122, 127, 130, 132, 135, 136,
  141, 142, 143, 144, 145, 146, 149, 150, 151,
];

const OWNED_IDS = Array.from({ length: TOTAL }, (_, i) => i + 1).filter(
  (id) => !MISSING_IDS.includes(id),
);

const SPRITE_URL = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

// PokeAPI slugs that don't read well when just capitalized
const SPECIAL_NAMES = {
  "nidoran-f": "Nidoran ♀",
  "nidoran-m": "Nidoran ♂",
  "mr-mime": "Mr. Mime",
  farfetchd: "Farfetch'd",
};

const toDisplayName = (slug) =>
  SPECIAL_NAMES[slug] ??
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const padNumber = (id) => `#${String(id).padStart(3, "0")}`;

const COPY_LABELS = {
  idle: "Copy missing list",
  loading: "Copying…",
  copied: "Copied!",
  error: "Couldn't copy",
};

const FILTERS = ["all", "missing", "owned"];

const PokemonCards = ({ isOpen = true, onClose }) => {
  const [allCards, setAllCards] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error | ready
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [copyState, setCopyState] = useState("idle"); // see COPY_LABELS

  const owned = useMemo(() => new Set(OWNED_IDS), []);

  // One request for the 151 names; sprites come from a predictable URL,
  // and stats are only fetched when a detail modal is opened.
  const fetchPokemon = useCallback(async () => {
    setStatus("loading");
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${TOTAL}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setAllCards(
        data.results.map((p, i) => {
          const id = i + 1;
          return {
            id,
            name: p.name,
            displayName: toDisplayName(p.name),
            image: SPRITE_URL(id),
          };
        }),
      );
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    if (isOpen && status === "idle") fetchPokemon();
  }, [isOpen, status, fetchPokemon]);

  // Escape closes the detail modal first, then this one
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (selectedPokemon) setSelectedPokemon(null);
      else onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, selectedPokemon, onClose]);

  const ownedCount = owned.size;
  const missingCount = TOTAL - ownedCount;
  const percent = Math.round((ownedCount / TOTAL) * 100);

  const visibleCards = useMemo(() => {
    const q = search.trim().toLowerCase().replace(/^#/, "");
    return allCards.filter((card) => {
      const isOwned = owned.has(card.id);
      if (filter === "owned" && !isOwned) return false;
      if (filter === "missing" && isOwned) return false;
      if (!q) return true;
      return (
        card.displayName.toLowerCase().includes(q) ||
        card.name.includes(q) ||
        String(card.id) === q.replace(/^0+/, "")
      );
    });
  }, [allCards, owned, filter, search]);

  // "#15 Venusaur (Base Set)": the number printed on the card, same as the modal
  const buildMissingList = async () => {
    const lines = await Promise.all(
      allCards
        .filter((c) => !owned.has(c.id))
        .map(async (c) => {
          const card = await getDefaultCardNumber(c);
          if (!card) return `${c.displayName} (no card found)`;
          return `#${card.number} ${c.displayName}${card.setName ? ` (${card.setName})` : ""}`;
        }),
    );
    return lines.join("\n") || "Collection complete!";
  };

  const copyMissing = async () => {
    setCopyState("loading");
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        // Start the write during the click and let the text arrive later:
        // Safari blocks clipboard writes that begin after waiting on a fetch.
        const blob = buildMissingList().then(
          (text) => new Blob([text], { type: "text/plain" }),
        );
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
      } else {
        await navigator.clipboard.writeText(await buildMissingList());
      }
      setCopyState("copied");
    } catch {
      // card lookup failed, or clipboard blocked (e.g. non-HTTPS)
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 2000);
  };

  if (!isOpen) return null;

  const counts = { all: TOTAL, missing: missingCount, owned: ownedCount };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-800 rounded-lg shadow-lg max-w-5xl mx-auto w-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header: stays put while the grid scrolls */}
        <div className="p-6 pb-4 border-b border-gray-700 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">Original 151 Tracker</h1>
              <p className="text-gray-400 text-sm mt-1">
                Green cards are in the collection. Tap the $ for market prices.
              </p>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white text-xl"
                aria-label="Close"
              >
                ✕
              </button>
            )}
          </div>

          {/* Progress */}
          <div>
            <div className="flex justify-between text-sm text-gray-300 mb-1">
              <span>
                {ownedCount} / {TOTAL} collected
              </span>
              <span>{missingCount} remaining · {percent}%</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-lg overflow-hidden border border-gray-600">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 text-sm capitalize ${
                    filter === f
                      ? "bg-gray-600 text-white"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  {f} ({counts[f]})
                </button>
              ))}
            </div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or #"
              className="flex-1 min-w-[10rem] bg-gray-900 text-white text-sm rounded-lg px-3 py-1.5 border border-gray-600 focus:outline-none focus:border-gray-400"
            />
            <button
              onClick={copyMissing}
              disabled={status !== "ready" || copyState !== "idle"}
              className="px-3 py-1.5 text-sm rounded-lg bg-gray-700 text-gray-200 hover:bg-gray-600 disabled:opacity-50"
            >
              {COPY_LABELS[copyState]}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="p-6 pt-4 overflow-y-auto">
          {status === "loading" && (
            <p className="text-center text-gray-400 py-12">Loading Pokémon…</p>
          )}

          {status === "error" && (
            <div className="text-center py-12 space-y-3">
              <p className="text-red-300">Couldn't load the Pokémon list.</p>
              <button
                onClick={fetchPokemon}
                className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-600"
              >
                Try again
              </button>
            </div>
          )}

          {status === "ready" && visibleCards.length === 0 && (
            <p className="text-center text-gray-400 py-12">
              {filter === "missing" && !search
                ? "You've got all 151! 🎉"
                : "No Pokémon match."}
            </p>
          )}

          {status === "ready" && visibleCards.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {visibleCards.map((card) => {
                const isOwned = owned.has(card.id);
                return (
                  <div
                    key={card.id}
                    className={`group relative rounded-lg bg-gray-900 flex flex-col select-none border-2 overflow-hidden transition ${
                      isOwned ? "border-green-500" : "border-transparent"
                    }`}
                  >
                    <span className="absolute top-1 left-2 text-xs text-gray-400">
                      {padNumber(card.id)}
                    </span>
                    <button
                      onClick={() => setSelectedPokemon(card)}
                      onKeyDown={(e) => e.stopPropagation()}
                      title="Prices & details"
                      className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-gray-700 ring-1 ring-gray-500 text-gray-200 text-xs font-bold flex items-center justify-center hover:bg-blue-600 hover:ring-blue-400 hover:text-white transition"
                      aria-label={`Prices and details for ${card.displayName}`}
                    >
                      $
                    </button>
                    {isOwned && (
                      <span className="absolute bottom-1 right-2 text-green-400 text-sm font-bold">
                        ✓
                      </span>
                    )}

                    {/* Only the art dims for missing cards, so the prices button stays bright */}
                    <div
                      className={`flex flex-col items-center px-3 pt-3 pb-2 transition ${
                        isOwned ? "" : "opacity-50 grayscale group-hover:opacity-80"
                      }`}
                    >
                      <img
                        src={card.image}
                        alt={card.displayName}
                        loading="lazy"
                        className="w-20 h-20 mt-2 mb-1"
                      />
                      <h2 className="text-white text-center text-sm">{card.displayName}</h2>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <PokemonDetailModal
        pokemon={selectedPokemon}
        isOpen={!!selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
        isOwned={selectedPokemon ? owned.has(selectedPokemon.id) : false}
      />
    </div>
  );
};

export default PokemonCards;
