import React, { useEffect, useMemo, useState } from "react";

/*
  Prices come from TCGdex (https://tcgdex.dev) — free, no API key.
  It bundles TCGplayer (USD) and Cardmarket (EUR) prices into each card.
  We look for this Pokémon in Base Set, Jungle and Fossil first,
  then fall back to its oldest printing anywhere.
*/
const API = "https://api.tcgdex.net/v2/en";
const VINTAGE_SETS = ["base1", "base2", "base3"]; // Base Set, Jungle, Fossil
const TCGPLAYER_SET_SLUG = { base1: "base-set", base2: "jungle", base3: "fossil" };

// Module-level caches so each request happens once per page load
const setCache = new Map(); // setId -> Promise<set>
const cardCache = new Map(); // cardId -> Promise<card>
const matchCache = new Map(); // pokemon id -> Promise<cardBrief[]>

const getJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

const cached = (map, key, fn) => {
  if (!map.has(key)) {
    const p = fn().catch((err) => {
      map.delete(key); // allow retry on failure
      throw err;
    });
    map.set(key, p);
  }
  return map.get(key);
};

const getSet = (id) => cached(setCache, id, () => getJson(`${API}/sets/${id}`));
const getCard = (id) => cached(cardCache, id, () => getJson(`${API}/cards/${id}`));

// "Nidoran ♀" / "nidoran-f" -> "nidoranf", "Mr. Mime" / "mr-mime" -> "mrmime"
const normalize = (s) =>
  s.toLowerCase().replace(/♀/g, "f").replace(/♂/g, "m").replace(/[^a-z0-9]/g, "");

const findPrintings = (pokemon) =>
  cached(matchCache, pokemon.id, async () => {
    if (pokemon.id === 151) return [await getCard("miscp-001")]; // Ancient Mew
    const target = normalize(pokemon.name);
    const sets = await Promise.all(VINTAGE_SETS.map(getSet));
    const vintage = sets.flatMap((set) =>
      (set.cards || [])
        .filter((c) => normalize(c.name) === target)
        .map((c) => ({ ...c, setId: set.id, setName: set.name })),
    );
    if (vintage.length) return vintage;

    // Not in the first three sets: search everything, oldest release first
    const term = pokemon.displayName.replace(/[♀♂.'’]/g, " ").trim().split(/\s+/)[0];
    const results = await getJson(`${API}/cards?name=${encodeURIComponent(term)}`);
    return results.filter((c) => normalize(c.name) === target).slice(0, 1);
  });

// The printing the modal opens on, as { number, setName }, or null if none exists.
// Used by "Copy missing list" so both always show the same card number.
export const getDefaultCardNumber = async (pokemon) => {
  const [first] = await findPrintings(pokemon);
  if (!first) return null;
  // Fallback search results don't carry a set name, so read it from the full card
  const setName = first.setName ?? (await getCard(first.id)).set?.name;
  return { number: first.localId, setName };
};

// "1st-edition-holofoil" -> "1st Edition Holofoil"
const labelize = (key) =>
  key
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const VARIANT_PREFERENCE = [
  "unlimited-holofoil",
  "holofoil",
  "holo",
  "unlimited",
  "normal",
  "1st-edition-holofoil",
  "1st-edition",
];

const usd = (n) =>
  typeof n === "number"
    ? n.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : "—";
const eur = (n) =>
  typeof n === "number"
    ? n.toLocaleString("en-US", { style: "currency", currency: "EUR" })
    : "—";

const TYPE_COLORS = {
  grass: "bg-green-500",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  lightning: "bg-yellow-400 text-gray-900",
  psychic: "bg-purple-500",
  fighting: "bg-red-700",
  colorless: "bg-gray-400 text-gray-900",
  darkness: "bg-gray-700",
  metal: "bg-slate-400 text-gray-900",
  dragon: "bg-indigo-600",
  fairy: "bg-pink-400",
};

const PokemonDetailModal = ({ pokemon, isOpen, onClose, isOwned }) => {
  const [printings, setPrintings] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [card, setCard] = useState(null);
  const [variantKey, setVariantKey] = useState(null);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  // 1. Find which cards exist for this Pokémon
  useEffect(() => {
    if (!isOpen || !pokemon) return;
    let alive = true;
    setPrintings(null);
    setSelectedId(null);
    setCard(null);
    setError(null);
    findPrintings(pokemon)
      .then((list) => {
        if (!alive) return;
        setPrintings(list);
        setSelectedId(list[0]?.id ?? null);
      })
      .catch(() => alive && setError("Couldn't reach the price service."));
    return () => {
      alive = false;
    };
  }, [isOpen, pokemon, retry]);

  // 2. Load full card (with pricing) for the selected printing
  useEffect(() => {
    if (!selectedId) return;
    let alive = true;
    setCard(null);
    getCard(selectedId)
      .then((c) => {
        if (!alive) return;
        setCard(c);
        const keys = Object.keys(c.pricing?.tcgplayer || {}).filter(
          (k) => typeof c.pricing.tcgplayer[k] === "object" && c.pricing.tcgplayer[k],
        );
        setVariantKey(
          VARIANT_PREFERENCE.find((k) => keys.includes(k)) ?? keys[0] ?? null,
        );
      })
      .catch(() => alive && setError("Couldn't load this card's prices."));
    return () => {
      alive = false;
    };
  }, [selectedId]);

  const tcg = card?.pricing?.tcgplayer;
  const variantKeys = useMemo(
    () =>
      tcg
        ? Object.keys(tcg).filter((k) => typeof tcg[k] === "object" && tcg[k])
        : [],
    [tcg],
  );
  const prices = variantKey ? tcg?.[variantKey] : null;

  // Cardmarket: use foil fields when a holo printing is selected and they exist
  const cm = card?.pricing?.cardmarket;
  const useHolo = !!cm && /holo/.test(variantKey || "") && cm["avg-holo"] != null;
  const cmField = (name) => cm?.[useHolo ? `${name}-holo` : name];
  const cmAverages = cm
    ? [
        { label: "30-day avg", value: cmField("avg30") },
        { label: "7-day avg", value: cmField("avg7") },
        { label: "24h avg", value: cmField("avg1") },
      ]
    : [];
  const cmMax = Math.max(...cmAverages.map((a) => a.value || 0), 0.01);
  const cmChange =
    cmField("avg1") != null && cmField("avg30")
      ? ((cmField("avg1") - cmField("avg30")) / cmField("avg30")) * 100
      : null;

  if (!isOpen || !pokemon) return null;

  const selected = printings?.find((p) => p.id === selectedId);
  const searchTerm = pokemon.displayName.replace(/[♀♂]/g, "").trim();
  const setSlug = TCGPLAYER_SET_SLUG[selected?.setId || card?.set?.id];
  const tcgPlayerUrl =
    `https://www.tcgplayer.com/search/pokemon/product?productLineName=pokemon&q=${encodeURIComponent(searchTerm)}&view=grid` +
    (setSlug ? `&setName=${setSlug}` : "&setName=fossil|jungle|base-set");

  const updated = tcg?.updated || cm?.updated;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60]"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className="bg-gray-800 rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={pokemon.displayName}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-400 text-sm">
              #{String(pokemon.id).padStart(3, "0")}
            </p>
            <h2 className="text-2xl font-bold text-white">{pokemon.displayName}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col items-center mb-4">
          <img src={pokemon.image} alt={pokemon.displayName} className="w-32 h-32" />
          {card && (
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {(card.types || []).map((t) => (
                <span
                  key={t}
                  className={`px-3 py-0.5 rounded-full text-xs font-semibold text-white ${
                    TYPE_COLORS[t.toLowerCase()] ?? "bg-gray-500"
                  }`}
                >
                  {t}
                </span>
              ))}
              {card.rarity && (
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-gray-700 text-gray-200">
                  {card.rarity}
                </span>
              )}
            </div>
          )}
        </div>

        {isOwned && (
          <p className="w-full py-2 rounded font-bold mb-4 text-center bg-green-600 text-white">
            ✓ In my collection
          </p>
        )}

        {/* Printing picker (e.g. Base Set #44 vs Jungle #...) */}
        {printings && printings.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {printings.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                  p.id === selectedId
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {p.setName} #{p.localId}
              </button>
            ))}
          </div>
        )}

        {/* Status messages */}
        {error && (
          <div className="text-center mb-4 space-y-2">
            <p className="text-red-300 text-sm">{error}</p>
            <button
              onClick={() => setRetry((n) => n + 1)}
              className="px-3 py-1 rounded bg-gray-700 text-white text-sm hover:bg-gray-600"
            >
              Try again
            </button>
          </div>
        )}
        {!error && (!printings || (selectedId && !card)) && (
          <p className="text-gray-400 text-sm text-center mb-4">Loading prices…</p>
        )}
        {!error && printings && printings.length === 0 && (
          <p className="text-gray-400 text-sm text-center mb-4">
            No card found for this Pokémon.
          </p>
        )}

        {card && (
          <div className="space-y-4">
            {/* TCGplayer */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-bold">TCGplayer</h3>
                <span className="text-gray-400 text-xs">
                  {card.set?.name} #{card.localId}
                </span>
              </div>

              {variantKeys.length > 1 && (
                <select
                  value={variantKey || ""}
                  onChange={(e) => setVariantKey(e.target.value)}
                  className="w-full mb-3 bg-gray-800 text-white text-sm rounded px-2 py-1.5 border border-gray-600"
                >
                  {variantKeys.map((k) => (
                    <option key={k} value={k}>
                      {labelize(k)}
                    </option>
                  ))}
                </select>
              )}

              {prices ? (
                <div className="flex gap-4">
                  {card.image && (
                    <img
                      src={`${card.image}/low.webp`}
                      alt={`${card.name} card`}
                      className="w-20 rounded shadow"
                      loading="lazy"
                    />
                  )}
                  <div className="flex-1">
                    <div className="text-gray-300 text-sm">Market Price</div>
                    <div className="text-white text-3xl font-bold mb-2">
                      {usd(prices.marketPrice)}
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                      <span className="text-gray-400">Low</span>
                      <span className="text-white text-right">{usd(prices.lowPrice)}</span>
                      <span className="text-gray-400">Mid</span>
                      <span className="text-white text-right">{usd(prices.midPrice)}</span>
                      <span className="text-gray-400">High</span>
                      <span className="text-white text-right">{usd(prices.highPrice)}</span>
                      {prices.directLowPrice != null && (
                        <>
                          <span className="text-gray-400">Direct Low</span>
                          <span className="text-white text-right">
                            {usd(prices.directLowPrice)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-400 text-sm">No TCGplayer prices for this card.</p>
              )}
            </div>

            {/* Cardmarket */}
            {cm && (
              <div className="bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-bold">
                    Cardmarket{useHolo ? " (Holo)" : ""}
                  </h3>
                  {cmChange != null && (
                    <span
                      className={`text-xs font-semibold ${
                        cmChange >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                      title="24h average vs 30-day average"
                    >
                      {cmChange >= 0 ? "▲" : "▼"} {Math.abs(cmChange).toFixed(1)}% vs 30d
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                  {[
                    ["Trend", cmField("trend")],
                    ["Average", cmField("avg")],
                    ["Low", cmField("low")],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-gray-800 rounded p-2">
                      <div className="text-gray-400 text-xs">{label}</div>
                      <div className="text-white font-bold text-sm">{eur(value)}</div>
                    </div>
                  ))}
                </div>

                {/* Rolling averages as bars */}
                <div className="flex items-end justify-around h-24 gap-3">
                  {cmAverages.map((a) => (
                    <div key={a.label} className="flex-1 flex flex-col items-center">
                      <span className="text-white text-xs mb-1">{eur(a.value)}</span>
                      <div
                        className="w-full bg-blue-400/80 rounded-t"
                        style={{
                          height: `${a.value ? Math.max(4, (a.value / cmMax) * 56) : 0}px`,
                        }}
                      />
                      <span className="text-gray-400 text-xs mt-1">{a.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!tcg && !cm && (
              <p className="text-gray-400 text-sm text-center">
                No price data available for this printing yet.
              </p>
            )}

            {updated && (
              <p className="text-gray-500 text-xs text-center">
                Prices via TCGdex · updated {new Date(updated).toLocaleDateString()}
              </p>
            )}
          </div>
        )}

        <a
          href={tcgPlayerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-universal-600 hover:bg-universal-700 text-white font-bold py-2 px-4 rounded mt-4"
        >
          View on TCG Player
        </a>
      </div>
    </div>
  );
};

export default PokemonDetailModal;
