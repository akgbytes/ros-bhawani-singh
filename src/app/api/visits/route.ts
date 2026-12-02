import { randomUUID } from "node:crypto";
import Redis from "ioredis";
import { type NextRequest, NextResponse } from "next/server";

const visitorCookie = "ros_visitor";
const visitorIdPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const visitWindowSeconds = 24 * 60 * 60;
const storageKey = "{ros:visits}";
const headers = { "Cache-Control": "no-store" };

// Redis runs the check, increment and expiry together across concurrent requests.
const recordVisit = `
  if not redis.call('SET', KEYS[2], '1', 'EX', ARGV[1], 'NX') then
    return tonumber(redis.call('GET', KEYS[1])) or 0
  end

  local count = redis.pcall('INCR', KEYS[1])
  if type(count) == 'table' and count.err then
    redis.call('DEL', KEYS[2])
  end
  return count
`;

let redis: Redis | undefined;
let connecting: Promise<void> | undefined;

async function getRedis(url: string) {
  if (!redis || redis.status === "end") {
    redis = new Redis(url, {
      lazyConnect: true,
      enableOfflineQueue: false,
      retryStrategy: () => null,
      connectTimeout: 2500,
      commandTimeout: 2500,
    });
    connecting = redis.connect();
  }

  const client = redis;
  await connecting;
  return client;
}

function withVisitorCookie(response: NextResponse, visitorId: string) {
  response.cookies.set(visitorCookie, visitorId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 365 * visitWindowSeconds,
  });
  return response;
}

export async function POST(request: NextRequest) {
  if (request.headers.get("x-visit-counter") !== "1") {
    return new Response(null, { status: 403, headers });
  }

  const url =
    process.env.REDIS_URL ||
    (process.env.NODE_ENV === "development" ? "redis://127.0.0.1:6379" : undefined);
  if (!url) return new Response(null, { status: 503, headers });

  const visitorId = request.cookies.get(visitorCookie)?.value;
  if (!visitorId || !visitorIdPattern.test(visitorId)) {
    // Establish the ID before counting so a retry uses the same visitor ID.
    return withVisitorCookie(new NextResponse(null, { status: 202, headers }), randomUUID());
  }

  try {
    const client = await getRedis(url);
    const count = await client.eval(
      recordVisit,
      2,
      `${storageKey}:total`,
      `${storageKey}:visitor:${visitorId}`,
      visitWindowSeconds,
    );
    return withVisitorCookie(NextResponse.json({ count }, { headers }), visitorId);
  } catch {
    return new Response(null, { status: 503, headers });
  }
}
