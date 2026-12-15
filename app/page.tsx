"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Play,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { QuestionVisual } from "@/components/QuestionVisual";
import {
  ExamEvaluationResult,
  ExamMode,
  ExamSessionData,
  ParticipantCategory,
} from "@/types/exam";

const DEVICE_STORAGE_KEY = "cat_skd_2026_device_id";
const SEEN_STORAGE_KEY = "cat_skd_2026_seen_counts";

function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "server-device";
  const existing = window.localStorage.getItem(DEVICE_STORAGE_KEY);
  if (existing) return existing;
  const created =
    typeof window.crypto !== "undefined" && window.crypto.randomUUID
      ? window.crypto.randomUUID()
      : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  window.localStorage.setItem(DEVICE_STORAGE_KEY, created);
  return created;
}

function loadSeenCounts(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(SEEN_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

function saveSeenCounts(counts: Record<string, number>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // Abaikan jika storage penuh
  }
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function HomePage() {
  const [mode, setMode] = useState<ExamMode>("QUICK_18");
  const [category, setCategory] = useState<ParticipantCategory>("UMUM");
  const [isBlindVisual, setIsBlindVisual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [session, setSession] = useState<ExamSessionData | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [evaluation, setEvaluation] = useState<ExamEvaluationResult | null>(null);

  const startSession = async () => {
    setLoading(true);
    setErrorMsg(null);
    setEvaluation(null);
    try {
      const deviceId = getOrCreateDeviceId();
      const seenCounts = loadSeenCounts();

      const res = await fetch("/api/exam/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          participantCategory: category,
          deviceId,
          seenCounts,
          isBlindVisual,
        }),
      });

      if (!res.ok) {
        throw new Error("Respon server tidak berhasil saat membuat sesi.");
      }

      const data = (await res.json()) as { session: ExamSessionData };
      const nextSeen = { ...seenCounts };
      for (const q of data.session.questions) {
        nextSeen[q.questionId] = (nextSeen[q.questionId] ?? 0) + 1;
      }
      saveSeenCounts(nextSeen);

      setSession(data.session);
      setAnswers({});
      setCurrentIndex(0);
      const diff = Math.max(
        1,
        Math.floor((new Date(data.session.expiresAt).getTime() - Date.now()) / 1000)
      );
      setRemainingSeconds(diff);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Terjadi kesalahan memulai ujian.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitExam = async () => {
    if (!session) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/exam/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session, answers }),
      });
      if (!res.ok) throw new Error("Gagal memproses evaluasi hasil ujian.");
      const data = (await res.json()) as { evaluation: ExamEvaluationResult };
      setEvaluation(data.evaluation);
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : "Terjadi kesalahan saat submit.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!session || evaluation) return;
    const interval = window.setInterval(() => {
      const secsLeft = Math.max(
        0,
        Math.floor((new Date(session.expiresAt).getTime() - Date.now()) / 1000)
      );
      setRemainingSeconds(secsLeft);
      if (secsLeft <= 0) {
        window.clearInterval(interval);
        void handleSubmitExam();
      }
    }, 1000);
    return () => window.clearInterval(interval);
  });

  const activeQuestion = useMemo(() => {
    if (!session) return null;
    return session.questions[currentIndex] ?? null;
  }, [session, currentIndex]);

  const answeredCount = Object.keys(answers).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 rounded-xl bg-catNavy p-6 text-white shadow">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              KepmenPANRB Nomor 674 Tahun 2026
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
              Simulasi CAT SKD CPNS 2026
            </h1>
            <p className="mt-1 text-sm text-slate-200">
              Latihan TWK, TIU, dan TKP dengan pengacakan soal &amp; opsi per sesi, generator prosedural TIU, serta evaluasi ambang batas kelulusan.
            </p>
          </div>
          {session && !evaluation && (
            <div className="flex items-center gap-2 rounded-lg bg-slate-900/70 px-4 py-3 text-right">
              <Clock className="h-5 w-5 text-amber-300" />
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-300">
                  Sisa Waktu
                </div>
                <div className="font-mono text-xl font-bold text-amber-300">
                  {formatTimer(remainingSeconds)}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {errorMsg && (
        <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMsg}
        </div>
      )}

      {!session && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Pengaturan Sesi Simulasi
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Setiap perangkat dan sesi akan menerima susunan soal serta urutan opsi jawaban yang diacak.
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Paket / Mode Simulasi
              </label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as ExamMode)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                <option value="QUICK_18">Latihan Cepat (18 Soal: 6 TWK, 6 TIU, 6 TKP)</option>
                <option value="STANDARD_45">Latihan Menengah (45 Soal: 12 TWK, 15 TIU, 18 TKP)</option>
                <option value="FULL_110">Simulasi Penuh CAT (110 Soal: 30 TWK, 35 TIU, 45 TKP)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Kategori Kebutuhan Peserta
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ParticipantCategory)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                <option value="UMUM">Kebutuhan Umum (TWK 65, TIU 80, TKP 166)</option>
                <option value="CUMLAUDE_DIASPORA">Cum Laude &amp; Diaspora (Kumulatif 311, TIU 85)</option>
                <option value="DISABILITAS_PAPUA">Penyandang Disabilitas &amp; Putra/Putri Papua (Kumulatif 286, TIU 60)</option>
                <option value="OLAHRAGAWAN">Olahragawan Berprestasi Internasional</option>
              </select>
            </div>
          </div>

          <label className="mt-4 flex items-center gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={isBlindVisual}
              onChange={(e) => setIsBlindVisual(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            <span>Durasi 130 menit untuk kebutuhan khusus disabilitas sensorik netra (paket 110 soal)</span>
          </label>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => void startSession()}
              className="inline-flex items-center gap-2 rounded-lg bg-catBlue px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
            >
              <Play className="h-4 w-4" />
              {loading ? "Menyiapkan Sesi..." : "Mulai Simulasi CAT"}
            </button>
          </div>
        </section>
      )}

      {session && !evaluation && activeQuestion && (
        <div className="grid gap-6 lg:grid-cols-4">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="rounded bg-catNavy px-2.5 py-1 text-xs font-bold text-white">
                  Soal #{currentIndex + 1} / {session.questions.length}
                </span>
                <span className="rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                  {activeQuestion.subtest}
                </span>
                <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {activeQuestion.category}
                </span>
              </div>
              <span className="text-xs text-slate-500">
                Terjawab: {answeredCount} dari {session.questions.length}
              </span>
            </div>

            <p className="whitespace-pre-line text-base leading-relaxed text-slate-800">
              {activeQuestion.stem}
            </p>

            <QuestionVisual spec={activeQuestion.svgSpec} />

            <div className="mt-5 space-y-2.5">
              {activeQuestion.options.map((opt) => {
                const isSelected = answers[activeQuestion.questionId] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [activeQuestion.questionId]: opt.id,
                      }))
                    }
                    className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition ${
                      isSelected
                        ? "border-catBlue bg-blue-50/80 font-medium text-slate-900"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isSelected
                          ? "bg-catBlue text-white"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {opt.displayLetter}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Sebelumnya
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(session.questions.length - 1, i + 1))
                  }
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Lewatkan
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(session.questions.length - 1, i + 1))
                  }
                  className="rounded-lg bg-catTeal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                >
                  Simpan &amp; Lanjutkan
                </button>
              </div>
            </div>
          </section>

          <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">Navigasi Nomor Soal</h3>
            <div className="mt-2 flex items-center gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-emerald-600" /> Terjawab
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-3 w-3 rounded bg-rose-500" /> Belum
              </span>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {session.questions.map((q, idx) => {
                const isDone = Boolean(answers[q.questionId]);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.questionId}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded text-xs font-bold transition ${
                      isCurrent ? "ring-2 ring-catBlue ring-offset-1 " : ""
                    }${
                      isDone
                        ? "bg-emerald-600 text-white"
                        : "bg-rose-500 text-white hover:bg-rose-600"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={() => void handleSubmitExam()}
              className="mt-5 w-full rounded-lg bg-catNavy px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-60"
            >
              {loading ? "Menghitung..." : "Selesai & Lihat Nilai"}
            </button>
          </aside>
        </div>
      )}

      {session && evaluation && (
        <section className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold">
                  {evaluation.passedAll ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="h-5 w-5" /> Memenuhi Ambang Batas
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-rose-700">
                      <XCircle className="h-5 w-5" /> Belum Memenuhi Seluruh Ambang Batas
                    </span>
                  )}
                </div>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Skor Total: {evaluation.totalScore} / {evaluation.maxTotalScore}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{evaluation.summaryNote}</p>
              </div>

              <button
                type="button"
                onClick={() => void startSession()}
                className="inline-flex items-center gap-2 rounded-lg bg-catBlue px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                <RefreshCw className="h-4 w-4" /> Ulangi Simulasi Baru
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[evaluation.twk, evaluation.tiu, evaluation.tkp].map((detail) => (
                <div
                  key={detail.subtest}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">{detail.subtest}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        detail.passed
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {detail.passed ? "Lulus PG" : "Di Bawah PG"}
                    </span>
                  </div>
                  <div className="mt-2 text-2xl font-bold text-slate-900">
                    {detail.score}{" "}
                    <span className="text-sm font-normal text-slate-500">
                      / {detail.maxScore}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Terjawab: {detail.answeredCount}/{detail.totalCount}
                    {detail.passingGrade !== null ? ` • PG: ${detail.passingGrade}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Pembahasan Soal</h3>
            <div className="mt-4 space-y-4">
              {session?.questions.map((q, idx) => {
                const chosenId = answers[q.questionId];
                const chosenScore = chosenId && q.scoreMap ? q.scoreMap[chosenId] ?? 0 : 0;
                const bestScore = q.scoreMap ? Math.max(...Object.values(q.scoreMap)) : 0;
                return (
                  <div
                    key={q.questionId}
                    className="rounded-lg border border-slate-200 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-800">
                        #{idx + 1} • {q.subtest} ({q.category})
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                        Skor Anda: {chosenScore} / {bestScore}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-800">{q.stem}</p>
                    {q.explanation && (
                      <p className="mt-2 rounded bg-blue-50/70 p-3 text-xs leading-relaxed text-slate-700">
                        <strong className="text-slate-900">Pembahasan:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
