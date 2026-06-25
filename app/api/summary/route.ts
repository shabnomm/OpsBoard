import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { weekData } = body;

  const prompt = `You are an executive operations analyst for Meridian Properties Group, a real estate agency in Dhaka, Bangladesh.

Write a concise, professional weekly executive summary (3-4 paragraphs) based on this Week 25 operational data:
- Weekly revenue: ${weekData.revenue}
- Month-to-date: ${weekData.mtd}
- Deals closed: ${weekData.deals}
- Active leads: ${weekData.leads}
- Conversion rate: ${weekData.conversionRate}
- Avg close time: ${weekData.avgCloseTime}
- Top performer: ${weekData.topAgent}
- Highlights: ${weekData.highlights}

Keep it sharp and action-oriented. Highlight wins, flag risks, end with 2-3 recommendations for next week. Write for a CEO who reads fast.`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1000,
    }),
  });

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || "Summary generation failed.";

  return NextResponse.json({ summary: text });
}