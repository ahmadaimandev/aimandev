import { NextResponse } from "next/server";
import { getEnv } from "@/lib/env";

const SCOPE = "user-top-read";

export async function GET() {
  const env = getEnv();

  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_REDIRECT_URI) {
    return NextResponse.json(
      { error: "Spotify client ID or redirect URI is not configured." },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    client_id: env.SPOTIFY_CLIENT_ID,
    response_type: "code",
    redirect_uri: env.SPOTIFY_REDIRECT_URI,
    scope: SCOPE,
  });

  return NextResponse.redirect(
    `https://accounts.spotify.com/authorize?${params.toString()}`
  );
}
