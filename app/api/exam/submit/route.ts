import { NextRequest, NextResponse } from "next/server";
import { evaluateExamSession } from "@/lib/exam-engine";
import { retrieveExamSession, deleteExamSession } from "@/lib/session-store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const sessionId = body.sessionId as string | undefined;
    const answers = (body.answers ?? {}) as Record<string, string>;
    const sportsLowestTotalScore =
      typeof body.sportsLowestTotalScore === "number"
        ? body.sportsLowestTotalScore
        : undefined;

    if (!sessionId || typeof sessionId !== "string") {
      return NextResponse.json(
        { error: "Session ID tidak valid." },
        { status: 400 }
      );
    }

    // Retrieve session from server storage (not from client)
    const session = retrieveExamSession(sessionId);
    if (!session) {
      return NextResponse.json(
        { error: "Sesi ujian tidak ditemukan atau telah expired." },
        { status: 404 }
      );
    }

    // Evaluate using complete server-side session (with correct answers)
    const evaluation = evaluateExamSession(session, answers, sportsLowestTotalScore);

    // Build per-question review from server-side data
    const reviews = session.questions.map((q) => {
      const chosenId = answers[q.questionId];
      const chosenScore = chosenId ? q.scoreMap?.[chosenId] ?? 0 : 0;
      const bestScore = q.scoreMap ? Math.max(...Object.values(q.scoreMap)) : 0;
      return {
        index: q.index,
        questionId: q.questionId,
        subtest: q.subtest,
        stem: q.stem,
        chosenScore,
        bestScore,
        explanation: q.explanation,
      };
    });

    // Clean up session after evaluation
    deleteExamSession(sessionId);

    return NextResponse.json({ evaluation, reviews });
  } catch (err) {
    console.error("Error evaluating exam session:", err);
    return NextResponse.json(
      { error: "Gagal menghitung hasil ujian." },
      { status: 500 }
    );
  }
}
