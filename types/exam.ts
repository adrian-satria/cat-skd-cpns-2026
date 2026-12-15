export type Subtest = "TWK" | "TIU" | "TKP";

export type SourceType = "bank" | "procedural" | "regenerated";

export type ParticipantCategory =
  | "UMUM"
  | "CUMLAUDE_DIASPORA"
  | "DISABILITAS_PAPUA"
  | "OLAHRAGAWAN";

export type ExamMode = "QUICK_18" | "STANDARD_45" | "FULL_110";

export interface QuestionOption {
  id: string;
  label: string;
  scoreValue: number;
}

export interface ClientOption {
  id: string;
  displayLetter: "A" | "B" | "C" | "D" | "E";
  label: string;
}

export interface MatrixSvgPayload {
  grid: Array<{
    shape: "circle" | "triangle" | "square" | "empty";
    dots: number;
  }>;
}

export interface AngleSerialSvgPayload {
  angles: Array<number | null>;
}

export type SvgSpec =
  | { kind: "MATRIX_3X3"; payload: MatrixSvgPayload }
  | { kind: "ANGLE_SERIAL"; payload: AngleSerialSvgPayload };

export interface QuestionItem {
  id: string;
  subtest: Subtest;
  category: string;
  sourceType: SourceType;
  stem: string;
  svgSpec?: SvgSpec | null;
  options: QuestionOption[];
  explanation: string;
}

export interface ExamQuestionSnapshot {
  index: number;
  questionId: string;
  subtest: Subtest;
  category: string;
  sourceType: SourceType;
  stem: string;
  svgSpec?: SvgSpec | null;
  options: ClientOption[];
  scoreMap?: Record<string, number>; // Optional: only on server, not sent to client
  explanation?: string; // Optional: only on server, not sent to client
}

export interface ExamSessionData {
  sessionId: string;
  deviceId: string;
  mode: ExamMode;
  participantCategory: ParticipantCategory;
  startedAt: string;
  expiresAt: string;
  durationSeconds: number;
  questions: ExamQuestionSnapshot[];
}

export interface SubtestScoreDetail {
  subtest: Subtest;
  answeredCount: number;
  totalCount: number;
  correctCount?: number;
  score: number;
  maxScore: number;
  passingGrade: number | null;
  passed: boolean;
}

export interface ExamEvaluationResult {
  sessionId: string;
  participantCategory: ParticipantCategory;
  twk: SubtestScoreDetail;
  tiu: SubtestScoreDetail;
  tkp: SubtestScoreDetail;
  totalScore: number;
  maxTotalScore: number;
  cumulativeThreshold: number | null;
  passedAll: boolean;
  summaryNote: string;
}
