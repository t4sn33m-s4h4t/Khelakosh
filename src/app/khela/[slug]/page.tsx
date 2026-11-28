import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import {
  GAMES,
  REGION_VARIES_SLUGS,
  VARIANT_REDIRECTS,
  categoryName,
  gameBySlug,
} from "@/data/games";

export function generateStaticParams() {
  // ছি-বুড়ির রিডাইরেক্ট next.config.js-এ করা হয়েছে, তাই এখানে শুধু আসল খেলাগুলো।
  return GAMES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const game = gameBySlug(params.slug);
  if (!game) return { title: "খেলা পাওয়া যায়নি — খেলাকোষ" };
  return {
    title: `${game.name} — নিয়ম ও সরঞ্জাম | খেলাকোষ`,
    description: game.description,
  };
}

export default function GameDetail({ params }: { params: { slug: string } }) {
  if (VARIANT_REDIRECTS[params.slug]) {
    redirect(`/khela/${VARIANT_REDIRECTS[params.slug]}`);
  }
  const game = gameBySlug(params.slug);
  if (!game) notFound();

  const idx = GAMES.findIndex((g) => g.slug === game.slug);
  const prev = idx > 0 ? GAMES[idx - 1] : null;
  const next = idx < GAMES.length - 1 ? GAMES[idx + 1] : null;
  const related = GAMES.filter(
    (g) => g.category === game.category && g.slug !== game.slug
  ).slice(0, 3);
  const regionVaries = REGION_VARIES_SLUGS.includes(game.slug);

  return (
    <div className="wrap">
      <Link href="/khela" className="back-link">
        ← সব খেলা
      </Link>

      <article className="detail-head">
        <div className="card-top">
          <span className="badge badge-cat">{categoryName(game.category)}</span>
          {game.status === "partial" ? (
            <span className="badge badge-partial">যাচাই-অসম্পূর্ণ</span>
          ) : (
            <span className="badge badge-verified">যাচাইকৃত</span>
          )}
        </div>
        <h1>{game.name}</h1>
        <p className="detail-trans">{game.transliteration}</p>
        {game.meaning && <p className="detail-meaning">{game.meaning}</p>}
        <p className="detail-desc">{game.description}</p>

        {game.status === "partial" && (
          <div className="notice notice-partial">
            <strong>যাচাই-অসম্পূর্ণ:</strong> এই খেলার অস্তিত্ব/নাম যাচাইকৃত,
            কিন্তু পূর্ণ নিয়ম, খেলোয়াড় সংখ্যা বা স্কোরিংয়ের নির্ভরযোগ্য
            বিবরণ পাওয়া যায়নি। এখানে শুধু যাচাই করা তথ্যটুকুই দেওয়া হয়েছে —
            নিয়ম অনুমান করে লেখা হয়নি।
          </div>
        )}
        {regionVaries && (
          <div className="notice notice-region">
            <strong>অঞ্চলভেদে নিয়ম ভিন্ন হয়:</strong> এই খেলার নিয়ম
            সূত্রভেদে ভিন্ন পাওয়া গেছে — দল-আকার, মাঠের মাপ বা পয়েন্ট নিয়ে
            মতভেদ আছে। এখানে দেওয়া সংস্করণটিই একমাত্র সত্য নয়।
          </div>
        )}
        {game.variantNote && (
          <div className="notice notice-variant">
            <strong>রূপভেদ:</strong> {game.variantNote}
          </div>
        )}
      </article>

      <div className="info-grid">
        <div className="info-box">
          <h3>খেলোয়াড়</h3>
          <p>{game.players || "যাচাই হয়নি"}</p>
        </div>
        <div className="info-box">
          <h3>সময়কাল / মৌসুম</h3>
          <p>{game.duration || "যাচাই হয়নি"}</p>
        </div>
      </div>

      <section className="detail-section">
        <h2>সরঞ্জাম</h2>
        <ul className="equip-list">
          {game.equipment.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
        {!game.needsEquipment && (
          <p>এই খেলায় মূলত কোনো সরঞ্জাম লাগে না।</p>
        )}
      </section>

      {game.setup && (
        <section className="detail-section">
          <h2>মাঠ / সেটআপ</h2>
          <p>{game.setup}</p>
        </section>
      )}

      <section className="detail-section">
        <h2>নিয়ম</h2>
        {game.rules.length > 0 ? (
          <ol className="rules-list">
            {game.rules.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ol>
        ) : (
          <p>
            বিস্তারিত নিয়ম যাচাই হয়নি — নির্ভরযোগ্য সূত্রে পূর্ণ নিয়ম পাওয়া
            যায়নি বলে এখানে নিয়ম লেখা হয়নি।
          </p>
        )}
      </section>

      {game.win && (
        <section className="detail-section">
          <h2>জয় / স্কোরিং</h2>
          <p>{game.win}</p>
        </section>
      )}

      {game.variations && (
        <section className="detail-section">
          <h2>আঞ্চলিক ভিন্নতা</h2>
          <p>{game.variations}</p>
        </section>
      )}

      {game.history && (
        <section className="detail-section">
          <h2>ইতিহাস ও অঞ্চল</h2>
          <p>{game.history}</p>
        </section>
      )}

      {game.cultural && (
        <section className="detail-section">
          <h2>সাংস্কৃতিক গুরুত্ব ও বর্তমান অবস্থা</h2>
          <p>{game.cultural}</p>
        </section>
      )}

      <section className="detail-section">
        <h2>সূত্র</h2>
        {game.sources.length > 0 ? (
          <ul className="source-list">
            {game.sources.map((s) => (
              <li key={s}>
                <a href={s} target="_blank" rel="noreferrer">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p>এই খেলার কোনো প্রকাশিত সূত্র পাওয়া যায়নি।</p>
        )}
      </section>

      {related.length > 0 && (
        <section className="detail-section">
          <h2>একই শ্রেণির আরও খেলা</h2>
          <div className="chip-row">
            {related.map((g) => (
              <Link key={g.slug} href={`/khela/${g.slug}`} className="chip">
                {g.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="detail-nav">
        <span>
          {prev && <Link href={`/khela/${prev.slug}`}>← {prev.name}</Link>}
        </span>
        <span>
          {next && <Link href={`/khela/${next.slug}`}>{next.name} →</Link>}
        </span>
      </nav>
    </div>
  );
}
