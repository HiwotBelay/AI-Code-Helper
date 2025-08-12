import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";
import { connectToDatabase } from "../../../lib/db";
import { Query } from "../../../models/Query";
import { requireOpenAIClient } from "../../../lib/openai";

const AskSchema = z.object({ prompt: z.string().min(1).max(4000) });

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!session || !session.user?.email || !userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { prompt } = AskSchema.parse(body);

    await connectToDatabase();

    const since = new Date(Date.now() - 60 * 1000);
    const count = await Query.countDocuments({ userId, createdAt: { $gt: since } });
    if (count >= 5) {
      return NextResponse.json({ error: "Rate limit exceeded. Please try again in a moment." }, { status: 429 });
    }

    const openai = requireOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a helpful coding assistant. Provide concise, accurate code or explanations. Include code blocks when appropriate." },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
    });

    const answer = completion.choices[0]?.message?.content || "";

    const record = await Query.create({ userId, prompt, response: answer });

    return NextResponse.json({ id: String(record._id), response: answer });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Request failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}