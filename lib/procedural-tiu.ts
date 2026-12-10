import { QuestionItem, QuestionOption } from "@/types/exam";

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeOptions(correctLabel: string, wrongLabels: string[], idPrefix: string): QuestionOption[] {
  const uniqueWrongs = Array.from(new Set(wrongLabels.filter((w) => w !== correctLabel))).slice(0, 4);
  while (uniqueWrongs.length < 4) {
    uniqueWrongs.push(`${correctLabel} (variasi ${uniqueWrongs.length + 1})`);
  }
  const all: QuestionOption[] = [
    { id: `${idPrefix}-correct`, label: correctLabel, scoreValue: 5 },
    ...uniqueWrongs.map((w, idx) => ({
      id: `${idPrefix}-wrong-${idx + 1}`,
      label: w,
      scoreValue: 0,
    })),
  ];
  return shuffle(all);
}

export function generateProceduralSeriesQuestion(seedIndex: number): QuestionItem {
  const mode = seedIndex % 2;
  const uid = `proc-series-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;

  if (mode === 0) {
    const start = randInt(2, 9);
    const factor = randInt(2, 3);
    const seq = [
      start,
      start * factor,
      start * factor * factor,
      start * factor * factor * factor,
      start * factor * factor * factor * factor,
    ];
    const answer = seq[4] * factor;
    return {
      id: uid,
      subtest: "TIU",
      category: "DERET_ANGKA",
      sourceType: "procedural",
      stem: `Perhatikan barisan bilangan berikut: ${seq.join(", ")}, ... Bilangan yang tepat untuk melanjutkan barisan tersebut adalah...`,
      options: makeOptions(
        String(answer),
        [
          String(answer + factor * 4),
          String(answer - factor * 3),
          String(seq[4] + start),
          String(Math.round(answer * 1.25)),
        ],
        uid
      ),
      explanation: `Setiap suku dikalikan ${factor} secara berurutan. Suku terakhir (${seq[4]}) × ${factor} = ${answer}.`,
    };
  }

  const base = randInt(4, 15);
  const step = randInt(3, 8);
  const seq = [0, 1, 2, 3, 4].map((n) => base + n * step * (n + 1) * 0.5);
  const nextN = 5;
  const answer = Math.round(base + nextN * step * (nextN + 1) * 0.5);
  const roundedSeq = seq.map((v) => Math.round(v));

  return {
    id: uid,
    subtest: "TIU",
    category: "DERET_ANGKA",
    sourceType: "procedural",
    stem: `Perhatikan barisan bilangan berikut: ${roundedSeq.join(", ")}, ... Bilangan yang tepat untuk melanjutkan barisan tersebut adalah...`,
    options: makeOptions(
      String(answer),
      [
        String(answer + step),
        String(answer - step),
        String(roundedSeq[4] + step * 2),
        String(answer + step * 2),
      ],
      uid
    ),
    explanation: `Selisih antar-suku bertambah secara teratur sebesar +${step} setiap langkah.`,
  };
}

export function generateProceduralThreeVarComparison(seedIndex: number): QuestionItem {
  const uid = `proc-q3-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const pctX = [10, 15, 20, 25][randInt(0, 3)];
  const baseX = [200, 300, 400, 500][randInt(0, 3)];
  const x = (pctX / 100) * baseX;

  const multY = randInt(3, 8);
  const addY = randInt(10, 40);
  const y = multY * 10 + addY;

  const multZ = randInt(4, 12);
  const subZ = randInt(0, 15);
  const z = multZ * 10 - subZ;

  let correctLabel = "X = Y = Z";
  if (x > y && y > z) correctLabel = "X > Y > Z";
  else if (z > x && x > y) correctLabel = "Z > X > Y";
  else if (y > x && x > z) correctLabel = "Y > X > Z";
  else if (z > y && y > x) correctLabel = "Z > Y > X";
  else if (x > z && z > y) correctLabel = "X > Z > Y";
  else if (y > z && z > x) correctLabel = "Y > Z > X";

  return {
    id: uid,
    subtest: "TIU",
    category: "PERBANDINGAN_KUANTITATIF",
    sourceType: "procedural",
    stem: `Diketahui tiga besaran berikut: X = ${pctX}% dari ${baseX}; Y = (${multY} × 10) + ${addY}; dan Z = (${multZ} × 10) - ${subZ}. Hubungan yang tepat antara X, Y, dan Z adalah...`,
    options: makeOptions(
      correctLabel,
      [
        "X > Y > Z",
        "Z > X > Y",
        "Y > X > Z",
        "Z > Y > X",
        "X = Y = Z",
      ],
      uid
    ),
    explanation: `Nilai X = ${x}, nilai Y = ${y}, dan nilai Z = ${z}. Urutan perbandingan yang tepat adalah ${correctLabel}.`,
  };
}

export function generateProceduralMatrixQuestion(seedIndex: number): QuestionItem {
  const uid = `proc-matrix-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const shapes: Array<"circle" | "triangle" | "square"> = ["circle", "triangle", "square"];
  const startDots = randInt(1, 3);

  const row0Shapes = [shapes[0], shapes[1], shapes[2]];
  const row1Shapes = [shapes[1], shapes[2], shapes[0]];
  const row2Shapes = [shapes[2], shapes[0], shapes[1]];

  const grid: Array<{ shape: "circle" | "triangle" | "square" | "empty"; dots: number }> = [
    ...row0Shapes.map((shape, c) => ({ shape, dots: startDots + c })),
    ...row1Shapes.map((shape, c) => ({ shape, dots: startDots + 1 + c })),
    ...row2Shapes.map((shape, c) => ({ shape, dots: startDots + 2 + c })),
  ];

  const targetShape = row2Shapes[2];
  const targetDots = startDots + 4;
  grid[8] = { shape: "empty", dots: 0 };

  const shapeLabelMap: Record<"circle" | "triangle" | "square", string> = {
    circle: "Lingkaran",
    triangle: "Segitiga",
    square: "Persegi",
  };

  const correctLabel = `${shapeLabelMap[targetShape]} dengan ${targetDots} titik`;

  return {
    id: uid,
    subtest: "TIU",
    category: "PENALARAN_MATRIKS",
    sourceType: "procedural",
    stem: "Perhatikan pola matriks 3×3 berikut. Setiap baris memuat bentuk berbeda dan jumlah titik bertambah secara konsisten dari kiri ke kanan serta dari atas ke bawah. Bentuk dan jumlah titik yang tepat untuk melengkapi kotak bertanda tanya (?) pada pojok kanan bawah adalah...",
    svgSpec: {
      kind: "MATRIX_3X3",
      payload: { grid },
    },
    options: makeOptions(
      correctLabel,
      [
        `${shapeLabelMap[shapes[0]]} dengan ${targetDots} titik`,
        `${shapeLabelMap[shapes[1]]} dengan ${targetDots - 1} titik`,
        `${shapeLabelMap[targetShape]} dengan ${targetDots - 1} titik`,
        `${shapeLabelMap[shapes[2]]} dengan ${targetDots + 1} titik`,
      ],
      uid
    ),
    explanation: `Setiap baris memuat ketiga bentuk (lingkaran, segitiga, persegi) dan jumlah titik bertambah +1 tiap kolom ke kanan serta +1 tiap baris ke bawah. Kotak pojok kanan bawah adalah ${correctLabel}.`,
  };
}

export function generateProceduralTiuBatch(count: number): QuestionItem[] {
  const items: QuestionItem[] = [];
  for (let i = 0; i < count; i++) {
    const mod = i % 3;
    if (mod === 0) items.push(generateProceduralSeriesQuestion(i));
    else if (mod === 1) items.push(generateProceduralThreeVarComparison(i));
    else items.push(generateProceduralMatrixQuestion(i));
  }
  return items;
}
