import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    movies: [
      {
        title: "Iron Man",
        rating: 8.3,
        tag: "MCU",
      },
      {
        title: "The Dark Knight",
        rating: 9.0,
        tag: "DC",
      },
    ],
    verdict: "Trending test works 🔥",
  });
}