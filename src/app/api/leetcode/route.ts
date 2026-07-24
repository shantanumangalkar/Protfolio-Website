import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "mangalkarshantanu";

  try {
    // 1. Direct LeetCode GraphQL for calendar & problem solving stats
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({
        query: `
          query userProfile($username: String!) {
            matchedUser(username: $username) {
              submissionCalendar
              submitStats {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
              userCalendar {
                streak
                totalActiveDays
              }
            }
          }
        `,
        variables: { username },
      }),
      cache: "no-store",
    });

    if (res.ok) {
      const gqlData = await res.json();
      const user = gqlData?.data?.matchedUser;
      if (user && user.submissionCalendar) {
        const stats: Record<string, number> = {};
        user.submitStats?.acSubmissionNum?.forEach((item: { difficulty: string; count: number }) => {
          stats[item.difficulty] = item.count;
        });

        return NextResponse.json(
          {
            submissionCalendar: user.submissionCalendar,
            streak: user.userCalendar?.streak ?? 0,
            totalActiveDays: user.userCalendar?.totalActiveDays ?? 0,
            totalSolved: stats["All"] ?? 0,
            easySolved: stats["Easy"] ?? 0,
            mediumSolved: stats["Medium"] ?? 0,
            hardSolved: stats["Hard"] ?? 0,
          },
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
            },
          }
        );
      }
    }

    // 2. Backup: Alfa LeetCode API (User Profile + Calendar)
    const resAlfa = await fetch(`https://alfa-leetcode-api.onrender.com/userProfile/${username}`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    if (resAlfa.ok) {
      const data = await resAlfa.json();
      if (data && data.submissionCalendar) {
        return NextResponse.json(
          {
            submissionCalendar: typeof data.submissionCalendar === "string" ? data.submissionCalendar : JSON.stringify(data.submissionCalendar),
            streak: data.streak ?? 0,
            totalActiveDays: data.totalActiveDays ?? 0,
            totalSolved: data.totalSolved ?? 0,
            easySolved: data.easySolved ?? 0,
            mediumSolved: data.mediumSolved ?? 0,
            hardSolved: data.hardSolved ?? 0,
          },
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
            },
          }
        );
      }
    }

    // 3. Fallback: Alfa LeetCode API Calendar endpoint
    const resAlfaCal = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/calendar`, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    if (resAlfaCal.ok) {
      const data = await resAlfaCal.json();
      if (data && data.submissionCalendar) {
        return NextResponse.json(data, {
          headers: {
            "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
          },
        });
      }
    }
  } catch (err) {
    console.error("Error in /api/leetcode handler:", err);
  }

  return NextResponse.json({ error: "Could not fetch LeetCode data" }, { status: 500 });
}

