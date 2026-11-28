"use client";
import { useMemo, useState } from "react";
import { CATEGORIES, GAMES, type CategoryId } from "@/data/games";
import GameCard from "@/components/GameCard";
import { toBn } from "@/lib/bn";

const PLAYER_OPTIONS = ["সবাই", "২ জন", "২–৪ জন", "৫+ জন", "দলগত", "সীমা নেই"];

export default function BrowseClient({
  initialQ = "",
  initialCat = "all",
}: {
  initialQ?: string;
  initialCat?: string;
}) {
  const [q, setQ] = useState(initialQ);
  const [cat, setCat] = useState<string>(initialCat);
  const [players, setPlayers] = useState("সবাই");
  const [equip, setEquip] = useState("all");
  const [status, setStatus] = useState("all");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return GAMES.filter((g) => {
      if (cat !== "all" && g.category !== (cat as CategoryId)) return false;
      if (players !== "সবাই" && !g.playerTags.includes(players)) return false;
      if (equip === "needs" && !g.needsEquipment) return false;
      if (equip === "none" && g.needsEquipment) return false;
      if (status === "verified" && g.status !== "verified") return false;
      if (status === "partial" && g.status !== "partial") return false;
      if (needle) {
        const hay = `${g.name} ${g.altName} ${g.transliteration} ${g.description} ${g.players}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, cat, players, equip, status]);

  return (
    <div className="wrap">
      <section className="section">
        <h1 style={{ fontSize: 32, margin: "0 0 6px", color: "var(--green-deep)" }}>
          সব খেলা
        </h1>
        <p className="section-sub">
          নাম লিখে খুঁজুন, বা শ্রেণি, খেলোয়াড়, সরঞ্জাম ও যাচাইয়ের অবস্থা
          দিয়ে ছেঁকে নিন।
        </p>

        <div className="filters">
          <div className="filter-field" style={{ flex: 2, minWidth: 220 }}>
            <label htmlFor="q">খুঁজুন</label>
            <input
              id="q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="খেলার নাম বা প্রতিবর্ণীকরণ…"
            />
          </div>
          <div className="filter-field">
            <label htmlFor="players">খেলোয়াড় সংখ্যা</label>
            <select id="players" value={players} onChange={(e) => setPlayers(e.target.value)}>
              {PLAYER_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="equip">সরঞ্জাম</label>
            <select id="equip" value={equip} onChange={(e) => setEquip(e.target.value)}>
              <option value="all">সব</option>
              <option value="needs">সরঞ্জাম লাগে</option>
              <option value="none">সরঞ্জাম লাগে না</option>
            </select>
          </div>
          <div className="filter-field">
            <label htmlFor="status">যাচাইয়ের অবস্থা</label>
            <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">সব</option>
              <option value="verified">যাচাইকৃত</option>
              <option value="partial">যাচাই-অসম্পূর্ণ</option>
            </select>
          </div>
        </div>

        <div className="chip-row" role="group" aria-label="শ্রেণি">
          <button className={`chip ${cat === "all" ? "active" : ""}`} onClick={() => setCat("all")}>
            সব শ্রেণি
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`chip ${cat === c.id ? "active" : ""}`}
              onClick={() => setCat(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="result-count">{toBn(results.length)}টি খেলা পাওয়া গেছে</p>

        {results.length === 0 ? (
          <div className="empty">
            <p>কোনো খেলা মেলেনি। অন্য নামে খুঁজে দেখুন, বা ফিল্টার বদলে নিন।</p>
            <p>
              খেলাটি তালিকায় না থাকলে <a href="/sompor-ke">সম্পর্কে পাতা</a> থেকে
              সাজেস্ট করতে পারেন।
            </p>
          </div>
        ) : (
          <div className="cards">
            {results.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        )}
        <p className="section-sub" style={{ marginTop: 20 }}>
          খেলোয়াড় সংখ্যার ফিল্টারটি গবেষণায় লেখা খেলোয়াড়-বিবরণের ভিত্তিতে
          কাজ করে; যেসব খেলার সংখ্যা উৎসে নির্দিষ্ট করা হয়নি, সেগুলো শুধু
          “সবাই” বেছে নিলেই দেখা যাবে।
        </p>
      </section>
    </div>
  );
}
