import Link from "next/link";
import { Game, categoryName } from "@/data/games";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/khela/${game.slug}`} className="card">
      <div className="card-top">
        <span className="badge badge-cat">{categoryName(game.category)}</span>
        {game.status === "partial" && (
          <span className="badge badge-partial">যাচাই-অসম্পূর্ণ</span>
        )}
      </div>
      <h3 className="card-title">{game.name}</h3>
      {game.altName && game.altName !== game.name && (
        <p className="card-alt">{game.altName}</p>
      )}
      <p className="card-trans">{game.transliteration}</p>
      <p className="card-desc">{game.description}</p>
      <div className="card-meta">
        <span>খেলোয়াড়: {game.playersShort}</span>
        <span>
          সরঞ্জাম: {game.needsEquipment ? "লাগে" : "লাগে না"}
        </span>
      </div>
    </Link>
  );
}
