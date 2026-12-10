"use client";

import { useState } from "react";

const songs = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    genre: "Pop",
    youtube: "https://www.youtube.com/watch?v=4NRXx6U8ABQ",
    cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600",
  },
  {
    id: 2,
    title: "Starboy",
    artist: "The Weeknd",
    genre: "Pop",
    youtube: "https://www.youtube.com/watch?v=34Na4j8AVgA",
    cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
  },
  {
    id: 3,
    title: "Shape of You",
    artist: "Ed Sheeran",
    genre: "Pop",
    youtube: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600",
  },
];

export default function Home() {
  const [list, setList] = useState(songs);
  const [active, setActive] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [youtube, setYoutube] = useState("");

  const current = list.find((song) => song.id === active);

  function addSong() {
    if (!title.trim() || !artist.trim() || !youtube.trim()) return;

    setList([
      ...list,
      {
        id: Date.now(),
        title,
        artist,
        genre: "Other",
        youtube,
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600",
      },
    ]);

    setTitle("");
    setArtist("");
    setYoutube("");
    setShowAdmin(false);
  }

  function getVideoId(url: string) {
    try {
      const parsed = new URL(url);
      if (parsed.hostname === "youtu.be") return parsed.pathname.slice(1);
      return parsed.searchParams.get("v");
    } catch {
      return null;
    }
  }

  const filtered = list.filter((song) =>
    `${song.title} ${song.artist}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#09090f] text-white flex">
      <aside className="hidden md:flex w-64 border-r border-white/10 p-7 flex-col gap-10">
        <h1 className="text-2xl font-black text-purple-400">♫ MySound</h1>
        <nav className="flex flex-col gap-5 text-gray-400">
          <button onClick={() => setActive(null)} className="text-left hover:text-white">⌂ Home</button>
          <a href="#songs" className="hover:text-white">♫ All Songs</a>
          <a href="#favorites" className="hover:text-white">♡ Favorites</a>
          <button onClick={() => setShowAdmin(!showAdmin)} className="text-left hover:text-white">⚙ Admin Panel</button>
        </nav>
        <div className="mt-auto text-xs text-gray-600">YOUR MUSIC. YOUR WORLD.</div>
      </aside>

      <section className="flex-1 p-6 md:p-10 pb-32">
        <header className="flex justify-between items-center mb-12">
          <div>
            <p className="text-purple-400 text-sm">YOUR PERSONAL MUSIC SPACE</p>
            <h2 className="text-3xl md:text-5xl font-black mt-2">Discover your sound.</h2>
          </div>
          <button onClick={() => setShowAdmin(!showAdmin)} className="bg-purple-600 hover:bg-purple-500 rounded-xl px-5 py-3">
            + Add Song
          </button>
        </header>

        {showAdmin && (
          <div className="bg-[#171722] border border-purple-500/30 rounded-2xl p-6 mb-10 max-w-xl">
            <h3 className="text-xl font-bold mb-5">Add a new song</h3>
            <div className="grid gap-3">
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Song title" className="bg-black/40 p-3 rounded-xl outline-none" />
              <input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist name" className="bg-black/40 p-3 rounded-xl outline-none" />
              <input value={youtube} onChange={(e) => setYoutube(e.target.value)} placeholder="YouTube URL" className="bg-black/40 p-3 rounded-xl outline-none" />
              <button onClick={addSong} className="bg-purple-600 rounded-xl p-3 font-bold">Save Song</button>
            </div>
          </div>
        )}

        <div className="rounded-3xl p-8 md:p-12 bg-gradient-to-r from-purple-950 via-[#28204c] to-indigo-950 mb-12">
          <p className="text-purple-300 mb-3">YOUR FAVORITE MUSIC</p>
          <h3 className="text-4xl md:text-6xl font-black max-w-xl">Music is the soundtrack of your life.</h3>
          <p className="text-gray-300 mt-5">Keep every favorite song in one place.</p>
        </div>

        <div id="songs" className="flex justify-between items-center gap-4 mb-6">
          <h3 className="text-2xl font-bold">All Songs</h3>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search songs..." className="bg-[#171722] border border-white/10 rounded-xl px-4 py-3 w-48 md:w-64 outline-none" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((song) => (
            <article key={song.id} className="bg-[#15151f] p-3 rounded-2xl hover:bg-[#20202d] transition">
              <button onClick={() => setActive(song.id)} className="w-full text-left">
                <img src={song.cover} alt="" className="w-full aspect-square object-cover rounded-xl mb-4" />
                <h4 className="font-bold truncate">{song.title}</h4>
                <p className="text-sm text-gray-400">{song.artist}</p>
              </button>
              <div className="flex justify-between items-center mt-4">
                <button onClick={() => setActive(song.id)} className="bg-purple-600 rounded-full w-10 h-10">▶</button>
                <button onClick={() => setFavorites(favorites.includes(song.id) ? favorites.filter((id) => id !== song.id) : [...favorites, song.id])} className="text-xl text-pink-400">
                  {favorites.includes(song.id) ? "♥" : "♡"}
                </button>
                <button onClick={() => setList(list.filter((item) => item.id !== song.id))} className="text-gray-500 hover:text-red-400" aria-label="Delete song">×</button>
              </div>
            </article>
          ))}
        </div>

        <section id="favorites" className="mt-12">
          <h3 className="text-2xl font-bold mb-4">♡ Favorites ({favorites.length})</h3>
          <p className="text-gray-400">Your favorite tracks are marked with a heart.</p>
        </section>

        {current && (
          <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-[#171722] border-t border-white/10 p-4 z-20">
            <div className="max-w-5xl mx-auto">
              <div className="flex justify-between mb-3">
                <div>
                  <p className="font-bold">{current.title}</p>
                  <p className="text-sm text-gray-400">{current.artist}</p>
                </div>
                <button onClick={() => setActive(null)} className="text-gray-400">✕</button>
              </div>
              {getVideoId(current.youtube) ? (
                <iframe
                  className="w-full aspect-video rounded-xl max-h-64"
                  src={`https://www.youtube.com/embed/${getVideoId(current.youtube)}`}
                  title={current.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <p className="text-red-400">Invalid YouTube URL</p>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
