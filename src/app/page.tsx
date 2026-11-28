import Link from "next/link";
import { CATEGORIES, GAMES, TOTAL_GAMES, featuredGames, gamesByCategory } from "@/data/games";
import GameCard from "@/components/GameCard";
import RandomGameButton from "@/components/RandomGameButton";
import { toBn } from "@/lib/bn";
import HomeSearch from "@/components/HomeSearch";

export default function Home() {
  const featured = featuredGames();
  const noEquip = GAMES.filter((g) => !g.needsEquipment).length;
  const partial = GAMES.filter((g) => g.status === "partial").length;
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>খেলাকোষ</h1>
          <p className="tagline">
            বাংলাদেশের গ্রাম্য খেলার সংগ্রহশালা — প্রাচীন লোকখেলা থেকে আজকের
            পাড়ার খেলা পর্যন্ত, প্রতিটি খেলার নিয়ম ও সরঞ্জাম এক জায়গায়।
          </p>
          <HomeSearch />
          <RandomGameButton />
        </div>
      </section>

      <div className="wrap">
        <div className="stats">
          <div className="stat">
            <div className="stat-num">{toBn(TOTAL_GAMES)}</div>
            <div className="stat-label">টি খেলা</div>
          </div>
          <div className="stat">
            <div className="stat-num">{toBn(CATEGORIES.length)}</div>
            <div className="stat-label">টি শ্রেণি</div>
          </div>
          <div className="stat">
            <div className="stat-num">{toBn(noEquip)}</div>
            <div className="stat-label">টি খেলায় সরঞ্জাম লাগে না</div>
          </div>
          <div className="stat">
            <div className="stat-num">{toBn(partial)}</div>
            <div className="stat-label">টি যাচাই-অসম্পূর্ণ এন্ট্রি</div>
          </div>
        </div>

        <section className="section">
          <h2>শ্রেণি অনুযায়ী খুঁজুন</h2>
          <p className="section-sub">যে ধরনের খেলা খুঁজছেন, সেই শ্রেণিতে ক্লিক করুন।</p>
          <div className="cat-grid">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/khela?cat=${c.id}`} className="cat-card">
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
                <span className="cat-count">{toBn(gamesByCategory(c.id).length)}টি খেলা →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>হারিয়ে যাওয়া খেলা</h2>
          <p className="section-sub">
            যেসব খেলা এখন প্রায় খেলা হয় না, অথচ একসময় গ্রামের উঠোন মাতিয়ে
            রাখত — সেগুলোকে মনে রাখার জন্যই এই তালিকা।
          </p>
          <div className="cards">
            {featured.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
          <p style={{ marginTop: 18 }}>
            <Link href="/khela" className="btn btn-ghost">
              সব {toBn(TOTAL_GAMES)}টি খেলা দেখুন →
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}
