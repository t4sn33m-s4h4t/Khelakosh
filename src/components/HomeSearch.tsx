"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomeSearch() {
  const [q, setQ] = useState("");
  const router = useRouter();
  return (
    <form
      className="hero-search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/khela${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
      }}
    >
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="খেলার নাম লিখুন — যেমন: কানামাছি, ডাংগুলি…"
        aria-label="খেলা খুঁজুন"
      />
      <button type="submit" className="btn">
        খুঁজুন
      </button>
    </form>
  );
}
