import { NextRequest, NextResponse } from "next/server";
import { buildExamSession } from "@/lib/exam-engine";
import { getBankBySubtest } from "@/lib/question-service";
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

    return NextResponse.json({ session });
  } catch (err) {
    console.error("Error starting exam session:", err);
    return NextResponse.json(
      { error: "Gagal memulai sesi simulasi CAT." },
      { status: 500 }
    );
  }
}
