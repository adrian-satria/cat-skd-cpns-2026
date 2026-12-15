import { ExamSessionData } from "@/types/exam";

// In-memory store for exam sessions (production: use Redis/database)
const sessionStore = new Map<string, ExamSessionData>();

/**
 * Store complete exam session server-side.
 * Client only receives sessionId + sanitized questions.
 */
export function storeExamSession(session: ExamSessionData): void {
  sessionStore.set(session.sessionId, JSON.parse(JSON.stringify(session)));
}

/**
 * Retrieve full session for evaluation (never expose to client).
 */
export function retrieveExamSession(sessionId: string): ExamSessionData | null {
  const session = sessionStore.get(sessionId);
  if (!session) return null;

  // Check expiry
  const expiresAt = new Date(session.expiresAt);
  if (new Date() > expiresAt) {
    sessionStore.delete(sessionId);
    return null;
  }

  return session;
}

/**
 * Remove session after evaluation.
 */
export function deleteExamSession(sessionId: string): void {
  sessionStore.delete(sessionId);
}

/**
 * Clear all sessions (debugging/testing only).
 */
export function clearAllSessions(): void {
  sessionStore.clear();
}
