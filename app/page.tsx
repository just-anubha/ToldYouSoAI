"use client";

import { useEffect, useRef, useState } from "react";

type Movie = {
  title: string;
  rating: number;
  tag: string;
  poster?: string;
};

type Msg = { role: "user" | "assistant"; content: string };

type Row = {
  title: string;
  movies: Movie[];
};

export default function Page() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);

  const [rows, setRows] = useState<Row[]>([]);
  const [hero, setHero] = useState<Movie | null>(null);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  function parseMovies(text: string) {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }

  async function send(text?: string) {
    const val = (text ?? q).trim();
    if (!val || busy) return;

    setQ("");
    const next = [...msgs, { role: "user", content: val }];
    setMsgs(next);
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      const data = await res.json();

      setMsgs([...next, { role: "assistant", content: data.reply }]);

      const parsed = parseMovies(data.reply);

      if (parsed?.movies?.length) {
        const newRow: Row = {
          title: `Results: ${val}`,
          movies: parsed.movies,
        };

        setRows((prev) => [newRow, ...prev]);
        setHero(parsed.movies[0]);
      }
    } catch {
      setMsgs([
        ...next,
        { role: "assistant", content: "Server error" },
      ]);
    }

    setBusy(false);
  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <div className="relative h-[420px] overflow-hidden border-b border-zinc-900">
        {hero && (
          <>
            <img
              src={hero.poster}
              className="absolute w-full h-full object-cover opacity-60 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

            <div className="absolute bottom-10 left-10 max-w-xl">
              <p className="text-red-500 text-xs tracking-widest">
                FEATURED
              </p>
              <h1 className="text-4xl font-bold">{hero.title}</h1>
              <p className="text-sm text-zinc-300 mt-1">
                ⭐ {hero.rating} • {hero.tag}
              </p>

              <button className="mt-4 bg-red-600 px-5 py-2 rounded hover:bg-red-500">
                ▶ Play
              </button>
            </div>
          </>
        )}
      </div>

      {/* HEADER */}
      <header className="text-center py-5 border-b border-zinc-900">
        <h1 className="text-4xl font-black">🎬 CINEBOT</h1>
        <p className="text-red-500 text-xs tracking-[0.4em]">
          REAL NETFLIX MODE
        </p>
      </header>

      {/* ROWS */}
      <div className="px-6 space-y-10 mt-6">

        {rows.map((row, i) => (
          <div key={i}>
            <h2 className="text-red-500 text-xs tracking-widest mb-3">
              {row.title}
            </h2>

            <div className="flex gap-4 overflow-x-auto pb-2">
              {row.movies.map((m, j) => (
                <div
                  key={j}
                  className="min-w-[170px] hover:scale-105 transition cursor-pointer"
                  onMouseEnter={() => setHero(m)}
                >
                  <div className="h-56 rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800">
                    {m.poster ? (
                      <img
                        src={m.poster}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-xs text-zinc-500">
                        {m.title}
                      </div>
                    )}
                  </div>

                  <p className="text-sm mt-2 font-semibold truncate">
                    {m.title}
                  </p>
                  <p className="text-xs text-zinc-400">
                    ⭐ {m.rating}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CHAT INPUT */}
      <div className="fixed bottom-0 w-full bg-black border-t border-zinc-900 p-4 flex gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask movies..."
          className="flex-1 bg-zinc-900 px-4 py-2 rounded-full"
        />

        <button
          onClick={() => send()}
          disabled={!q.trim() || busy}
          className="bg-red-600 px-5 rounded-full disabled:opacity-40"
        >
          Send
        </button>
      </div>

      <div ref={endRef} />
    </div>
  );
}