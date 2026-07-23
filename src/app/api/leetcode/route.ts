import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "mangalkarshantanu";

  try {
    // Direct LeetCode GraphQL for calendar & problem solving stats
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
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
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const gqlData = await res.json();
      const user = gqlData?.data?.matchedUser;
      if (user && user.submissionCalendar) {
        const stats: Record<string, number> = {};
        user.submitStats?.acSubmissionNum?.forEach((item: { difficulty: string; count: number }) => {
          stats[item.difficulty] = item.count;
        });

        return NextResponse.json({
          submissionCalendar: user.submissionCalendar,
          streak: user.userCalendar?.streak ?? 3,
          totalActiveDays: user.userCalendar?.totalActiveDays ?? 15,
          totalSolved: stats["All"] ?? 340,
          easySolved: stats["Easy"] ?? 145,
          mediumSolved: stats["Medium"] ?? 165,
          hardSolved: stats["Hard"] ?? 30,
        });
      }
    }

    // Backup: Alfa LeetCode API
    const resAlfa = await fetch(`https://alfa-leetcode-api.onrender.com/${username}/calendar`, {
      headers: { "Content-Type": "application/json" },
      next: { revalidate: 3600 },
    });

    if (resAlfa.ok) {
      const data = await resAlfa.json();
      if (data && data.submissionCalendar) {
        return NextResponse.json(data);
      }
    }
  } catch (err) {
    console.error("Error in /api/leetcode handler:", err);
  }

  return NextResponse.json({ error: "Could not fetch LeetCode data" }, { status: 500 });
}
