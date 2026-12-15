import { NextRequest, NextResponse } from "next/server";
import { buildExamSession } from "@/lib/exam-engine";
import { getBankBySubtest } from "@/lib/question-service";
import { storeExamSession } from "@/lib/session-store";
import { ExamMode, ParticipantCategory } from "@/types/exam";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const mode: ExamMode = body.mode ?? "QUICK_18";
    const participantCategory: ParticipantCategory = body.participantCategory ?? "UMUM";
    const deviceId: string =
      typeof body.deviceId === "string" && body.deviceId.length > 0
        ? body.deviceId
        : crypto.randomUUID();
    const seenCounts: Record<string, number> =
      typeof body.seenCounts === "object" && body.seenCounts !== null
        ? body.seenCounts
        : {};
    const isBlindVisual = Boolean(body.isBlindVisual);

    const bankBySubtest = getBankBySubtest(true);
    const session = buildExamSession({
      sessionId: crypto.randomUUID(),
      deviceId,
      mode,
      participantCategory,
      bankBySubtest,
      seenCounts,
      isBlindVisual,
    });

    // Store complete session server-side (includes scoreMap and explanation)
    storeExamSession(session);

    // Send sanitized session to client (without scoreMap and explanation)
    const sanitizedSession = {
      ...session,
      questions: session.questions.map((q) => ({
        index: q.index,
        questionId: q.questionId,
        subtest: q.subtest,
        category: q.category,
        sourceType: q.sourceType,
        stem: q.stem,
        svgSpec: q.svgSpec,
        options: q.options,
        // scoreMap and explanation NOT sent to client
      })),
    };

    return NextResponse.json({ session: sanitizedSession });
  } catch (err) {
    console.error("Error starting exam session:", err);
    return NextResponse.json(
      { error: "Gagal memulai sesi simulasi CAT." },
      { status: 500 }
    );
  }
}
