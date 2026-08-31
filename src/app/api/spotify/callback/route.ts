import { NextRequest, NextResponse } from "next/server";
import { getEnv } from "@/lib/env";

function htmlResponse(body: string, status = 200) {
  return new NextResponse(
    `<!DOCTYPE html><html><body style="font-family: monospace; padding: 2rem; max-width: 640px; margin: 0 auto;">${body}</body></html>`,
    { status, headers: { "Content-Type": "text/html" } }
  );
}

export async function GET(request: NextRequest) {
  const env = getEnv();
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");

  if (error) {
    return htmlResponse(`<p>Spotify authorization failed: ${error}</p>`, 400);
  }

  if (!code) {
    return htmlResponse("<p>Missing authorization code.</p>", 400);
  }

  if (
    !env.SPOTIFY_CLIENT_ID ||
    !env.SPOTIFY_CLIENT_SECRET ||
    !env.SPOTIFY_REDIRECT_URI
  ) {
    return htmlResponse(
      "<p>Spotify credentials are not configured.</p>",
      500
    );
  }

  const basicAuth = Buffer.from(
    `${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`
  ).toString("base64");

  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basicAuth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: env.SPOTIFY_REDIRECT_URI,
    }),
  });

  const data = await tokenRes.json();

  if (!tokenRes.ok) {
    return htmlResponse(
      `<p>Token exchange failed:</p><pre>${JSON.stringify(data, null, 2)}</pre>`,
      500
    );
  }

  return htmlResponse(`
    <h2>Done — copy this into .env.local</h2>
    <pre style="background:#f4f4f4;padding:1rem;border-radius:8px;white-space:pre-wrap;word-break:break-all;">SPOTIFY_REFRESH_TOKEN=${data.refresh_token}</pre>
    <p>This token doesn't expire unless you revoke access. You can close this tab after copying it.</p>
  `);
}
