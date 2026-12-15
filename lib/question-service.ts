import seedData from "@/data/seed-questions.json";
import { generateProceduralTiuBatch } from "@/lib/procedural-tiu";
import { generateTwkBank } from "@/lib/generators/twk-bank-generator";
import { generateTkpBank } from "@/lib/generators/tkp-bank-generator";
import { QuestionItem, Subtest } from "@/types/exam";

const typedSeed = seedData as QuestionItem[];

export function getBankBySubtest(includeProceduralTiu = true): Record<Subtest, QuestionItem[]> {
  // Static seed data (kept for backward compatibility)
  const seedTwk = typedSeed.filter((q) => q.subtest === "TWK");
  const seedTkp = typedSeed.filter((q) => q.subtest === "TKP");
  const seedTiu = typedSeed.filter((q) => q.subtest === "TIU");

  // Generated banks (500-800 TWK, 400-600 TKP, 300+ TIU)
  const generatedTwk = generateTwkBank();
  const generatedTkp = generateTkpBank();
  const generatedTiu = includeProceduralTiu ? generateProceduralTiuBatch(300) : [];

  return {
    TWK: [...seedTwk, ...generatedTwk],
    TIU: [...seedTiu, ...generatedTiu],
    TKP: [...seedTkp, ...generatedTkp],
  };
}
