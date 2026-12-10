import seedData from "@/data/seed-questions.json";
import { generateProceduralTiuBatch } from "@/lib/procedural-tiu";
import { QuestionItem, Subtest } from "@/types/exam";

const typedSeed = seedData as QuestionItem[];

export function getBankBySubtest(includeProceduralTiu = true): Record<Subtest, QuestionItem[]> {
  const twk = typedSeed.filter((q) => q.subtest === "TWK");
  const tkp = typedSeed.filter((q) => q.subtest === "TKP");
  const staticTiu = typedSeed.filter((q) => q.subtest === "TIU");

  const proceduralTiu = includeProceduralTiu ? generateProceduralTiuBatch(24) : [];

  return {
    TWK: twk,
    TIU: [...staticTiu, ...proceduralTiu],
    TKP: tkp,
  };
}
