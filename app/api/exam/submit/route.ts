import { NextRequest, NextResponse } from "next/server";
import { evaluateExamSession } from "@/lib/exam-engine";
import { ExamSessionData } from "@/types/exam";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const session = body.session as ExamSessionData | undefined;
    const answers = (body.answers ?? {}) as Record<string, string>;
    const sportsLowestTotalScore =
      typeof body.sportsLowestTotalScore === "number"
        ? body.sportsLowestTotalScore
        : undefined;

    if (!session || !Array.isArray(session.questions)) {
      return NextResponse.json(
        { error: "Data sesi ujian tidak valid." },
        { status: 400 }
      );
    }

    const evaluation = evaluateExamSession(session, answers, sportsLowestTotalScore);
    return NextResponse.json({ evaluation });
  } catch (err) {
    console.error("Error evaluating exam session:", err);
    return NextResponse.json(
      { error: "Gagal menghitung hasil ujian." },
      { status: 500 }
    );
  }
}
