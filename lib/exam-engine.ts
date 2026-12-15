import {
  ClientOption,
  ExamEvaluationResult,
  ExamMode,
  ExamQuestionSnapshot,
  ExamSessionData,
  ParticipantCategory,
  QuestionItem,
  Subtest,
  SubtestScoreDetail,
} from "@/types/exam";

const LETTERS: Array<"A" | "B" | "C" | "D" | "E"> = ["A", "B", "C", "D", "E"];

export function getQuotaByMode(mode: ExamMode): Record<Subtest, number> {
  switch (mode) {
    case "QUICK_18":
      return { TWK: 6, TIU: 6, TKP: 6 };
    case "STANDARD_45":
      return { TWK: 12, TIU: 15, TKP: 18 };
    case "FULL_110":
    default:
      return { TWK: 30, TIU: 35, TKP: 45 };
  }
}

export function getDurationSeconds(
  mode: ExamMode,
  category: ParticipantCategory,
  isBlindVisual = false
): number {
  const fullMinutes = isBlindVisual || category === "DISABILITAS_PAPUA" ? 130 : 100;
  if (mode === "FULL_110") return fullMinutes * 60;
  if (mode === "STANDARD_45") return 45 * 60;
  return 20 * 60;
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    let r = Math.random();
    if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      globalThis.crypto.getRandomValues(arr);
      r = arr[0] / 0xffffffff;
    }
    const j = Math.floor(r * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectQuestionsForSubtest(
  pool: QuestionItem[],
  quota: number,
  seenCounts: Record<string, number> = {}
): QuestionItem[] {
  if (pool.length === 0 || quota <= 0) return [];

  // Log warning if pool is smaller than quota
  if (pool.length < quota) {
    console.warn(
      `⚠️ Question bank insufficient: ${pool.length} available, ${quota} needed. ` +
      `Some questions will be repeated or skipped.`
    );
  }

  // Prioritize questions never or least frequently seen
  const prioritized = shuffleArray(pool).sort((a, b) => {
    const sa = seenCounts[a.id] ?? 0;
    const sb = seenCounts[b.id] ?? 0;
    return sa - sb;
  });

  // Select unique questions only, up to pool size
  const selected = prioritized.slice(0, Math.min(pool.length, quota));

  // If pool is smaller than quota, warn but return what we have
  if (selected.length < quota) {
    console.warn(
      `Only ${selected.length} unique questions selected instead of ${quota}`
    );
  }

  return shuffleArray(selected);
}

export function buildExamSession(params: {
  sessionId: string;
  deviceId: string;
  mode: ExamMode;
  participantCategory: ParticipantCategory;
  bankBySubtest: Record<Subtest, QuestionItem[]>;
  seenCounts?: Record<string, number>;
  isBlindVisual?: boolean;
}): ExamSessionData {
  const {
    sessionId,
    deviceId,
    mode,
    participantCategory,
    bankBySubtest,
    seenCounts = {},
    isBlindVisual = false,
  } = params;

  const quotas = getQuotaByMode(mode);
  const selected = [
    ...selectQuestionsForSubtest(bankBySubtest.TWK, quotas.TWK, seenCounts),
    ...selectQuestionsForSubtest(bankBySubtest.TIU, quotas.TIU, seenCounts),
    ...selectQuestionsForSubtest(bankBySubtest.TKP, quotas.TKP, seenCounts),
  ];

  const now = new Date();
  const durationSeconds = getDurationSeconds(mode, participantCategory, isBlindVisual);
  const expiresAt = new Date(now.getTime() + durationSeconds * 1000);

  const questions: ExamQuestionSnapshot[] = selected.map((q, idx) => {
    const shuffledOpts = shuffleArray(q.options).slice(0, 5);
    const scoreMap: Record<string, number> = {};
    const clientOptions: ClientOption[] = shuffledOpts.map((opt, oIdx) => {
      scoreMap[opt.id] = opt.scoreValue;
      return {
        id: opt.id,
        displayLetter: LETTERS[oIdx] ?? "A",
        label: opt.label,
      };
    });

    // Store scoreMap and explanation for server-side evaluation (not sent to client)
    return {
      index: idx,
      questionId: q.id,
      subtest: q.subtest,
      category: q.category,
      sourceType: q.sourceType,
      stem: q.stem,
      svgSpec: q.svgSpec ?? null,
      options: clientOptions,
      scoreMap, // Kept for server-side evaluation
      explanation: q.explanation, // Kept for server-side evaluation
    };
  });

  return {
    sessionId,
    deviceId,
    mode,
    participantCategory,
    startedAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    durationSeconds,
    questions,
  };
}

export function evaluateExamSession(
  session: ExamSessionData,
  answers: Record<string, string>,
  sportsLowestTotalScore?: number
): ExamEvaluationResult {
  const acc: Record<Subtest, { answered: number; total: number; correct: number; score: number }> = {
    TWK: { answered: 0, total: 0, correct: 0, score: 0 },
    TIU: { answered: 0, total: 0, correct: 0, score: 0 },
    TKP: { answered: 0, total: 0, correct: 0, score: 0 },
  };

  for (const q of session.questions) {
    acc[q.subtest].total += 1;
    const chosenId = answers[q.questionId];
    if (!chosenId) continue;
    acc[q.subtest].answered += 1;
    const val = q.scoreMap?.[chosenId] ?? 0;
    acc[q.subtest].score += val;
    if (q.subtest !== "TKP" && val === 5) {
      acc[q.subtest].correct += 1;
    }
  }

  const totalScore = acc.TWK.score + acc.TIU.score + acc.TKP.score;
  const maxTotalScore = acc.TWK.total * 5 + acc.TIU.total * 5 + acc.TKP.total * 5;

  const cat = session.participantCategory;
  let twkPg: number | null = null;
  let tiuPg: number | null = null;
  let tkpPg: number | null = null;
  let cumPg: number | null = null;

  if (cat === "UMUM") {
    twkPg = 65;
    tiuPg = 80;
    tkpPg = 166;
  } else if (cat === "CUMLAUDE_DIASPORA") {
    tiuPg = 85;
    cumPg = 311;
  } else if (cat === "DISABILITAS_PAPUA") {
    tiuPg = 60;
    cumPg = 286;
  } else if (cat === "OLAHRAGAWAN") {
    cumPg = sportsLowestTotalScore ?? null;
  }

  const twkPassed = twkPg === null ? true : acc.TWK.score >= twkPg;
  const tiuPassed = tiuPg === null ? true : acc.TIU.score >= tiuPg;
  const tkpPassed = tkpPg === null ? true : acc.TKP.score >= tkpPg;
  const cumPassed = cumPg === null ? true : totalScore >= cumPg;
  const passedAll = twkPassed && tiuPassed && tkpPassed && cumPassed;

  const toDetail = (subtest: Subtest, pg: number | null, passed: boolean): SubtestScoreDetail => ({
    subtest,
    answeredCount: acc[subtest].answered,
    totalCount: acc[subtest].total,
    correctCount: subtest === "TKP" ? undefined : acc[subtest].correct,
    score: acc[subtest].score,
    maxScore: acc[subtest].total * 5,
    passingGrade: pg,
    passed,
  });

  const summaryNote =
    session.mode !== "FULL_110"
      ? `Mode latihan (${session.questions.length} soal): ambang batas penuh KepmenPANRB No. 674 Tahun 2026 berlaku pada paket penuh 110 soal.`
      : passedAll
      ? "Memenuhi ambang batas nilai SKD sesuai ketentuan kategori peserta (KepmenPANRB No. 674 Tahun 2026)."
      : "Belum memenuhi seluruh ambang batas nilai SKD pada kategori peserta yang dipilih.";

  return {
    sessionId: session.sessionId,
    participantCategory: cat,
    twk: toDetail("TWK", twkPg, twkPassed),
    tiu: toDetail("TIU", tiuPg, tiuPassed),
    tkp: toDetail("TKP", tkpPg, tkpPassed),
    totalScore,
    maxTotalScore,
    cumulativeThreshold: cumPg,
    passedAll,
    summaryNote,
  };
}
