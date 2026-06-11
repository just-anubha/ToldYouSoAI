import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const last =
      messages?.[messages.length - 1]?.content?.toLowerCase() || "";

    const movies = [
      {
        title: "Iron Man",
        rating: 8.3,
        tag: "MCU",
        poster: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
      },
      {
        title: "Avengers: Endgame",
        rating: 8.4,
        tag: "MCU",
        poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      },
      {
        title: "Thor: Ragnarok",
        rating: 7.9,
        tag: "MCU",
        poster: "https://image.tmdb.org/t/p/w500/kaIfm5ryEOwYg8mLbq8HkPuM1Fo.jpg",
      },
      {
        title: "Captain America: Civil War",
        rating: 7.8,
        tag: "MCU",
        poster: "https://image.tmdb.org/t/p/w500/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg",
      },
      {
        title: "Guardians of the Galaxy",
        rating: 8.0,
        tag: "MCU",
        poster: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
      },
    ];

    return NextResponse.json({
      reply: JSON.stringify({
        movies,
        verdict: `Results for: ${last}`,
      }),
    });
  } catch (err) {
    return NextResponse.json({
      reply: JSON.stringify({
        movies: [],
        verdict: "Server error",
      }),
    });
  }
}