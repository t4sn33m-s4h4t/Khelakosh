"use client";
import { useRouter } from "next/navigation";
import { GAMES } from "@/data/games";

export default function RandomGameButton() {
  const router = useRouter();
  return (
    <button
      className="btn btn-random"
      onClick={() => {
        const g = GAMES[Math.floor(Math.random() * GAMES.length)];
        router.push(`/khela/${g.slug}`);
      }}
    >
      এলোমেলো খেলা দেখুন
    </button>
  );
}
