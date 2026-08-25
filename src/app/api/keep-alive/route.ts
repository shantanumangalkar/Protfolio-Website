import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const backendEnv =
    process.env.RENDER_BACKEND_URL ||
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_RENDER_BACKEND_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL;

  if (!backendEnv) {
    return NextResponse.json(
      {
        status: "idle",
        message:
          "No backend URL configured. Set RENDER_BACKEND_URL in your environment variables.",
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  }

  // Support single or comma-separated list of backend URLs
  const urls = backendEnv
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean);

  const results = await Promise.allSettled(
    urls.map(async (rawUrl) => {
      const cleanBase = rawUrl.replace(/\/+$/, "");
      const targetUrl = cleanBase.includes("/", 8)
        ? cleanBase
        : `${cleanBase}/health`;

      const startTime = Date.now();
      let res = await fetch(targetUrl, {
        method: "GET",
        headers: {
          "User-Agent": "Portfolio-KeepAlive/1.0",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(45000), // 45s for Render cold start
      });

      // If /health returns 404 and user didn't specify an explicit subpath, try root /
      let finalUrl = targetUrl;
      if (res.status === 404 && targetUrl.endsWith("/health")) {
        const rootRes = await fetch(cleanBase, {
          method: "GET",
          headers: {
            "User-Agent": "Portfolio-KeepAlive/1.0",
          },
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        }).catch(() => null);

        if (rootRes && (rootRes.ok || rootRes.status < 500)) {
          res = rootRes;
          finalUrl = cleanBase;
        }
      }

      const responseTimeMs = Date.now() - startTime;
      const isAlive = res.status < 500; // Any response from Render server confirms it is awake

      return {
        url: finalUrl,
        status: res.status,
        ok: res.ok || isAlive,
        isAlive,
        responseTimeMs,
      };
    })
  );

  const pings = results.map((result, idx) => {
    const rawUrl = urls[idx];
    if (result.status === "fulfilled") {
      return {
        target: result.value.url,
        status: result.value.status,
        ok: result.value.ok,
        responseTimeMs: result.value.responseTimeMs,
      };
    } else {
      return {
        target: rawUrl,
        status: "error",
        ok: false,
        error:
          result.reason instanceof Error
            ? result.reason.message
            : String(result.reason),
      };
    }
  });

  const allOk = pings.every((p) => p.ok);

  return NextResponse.json(
    {
      status: allOk ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      pings,
    },
    {
      status: 200,
      headers: {
        "Cache-Control":
          "no-store, no-cache, must-revalidate, proxy-revalidate",
      },
    }
  );
}

export async function HEAD() {
  return GET();
}
