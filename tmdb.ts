const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

export function poster(path?: string) {
  return path ? IMG + path : "";
}

export async function searchMovies(query: string) {
  const res = await fetch(
    `${BASE}/search/movie?query=${encodeURIComponent(query)}&api_key=${process.env.TMDB_KEY}`
  );

  const data = await res.json();
  return data.results || [];
}