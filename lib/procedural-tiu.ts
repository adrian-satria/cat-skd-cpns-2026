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
  const uniqueWrongs = Array.from(new Set(wrongLabels.filter((w) => w !== correctLabel && w.trim()))).slice(0, 4);
  while (uniqueWrongs.length < 4) {
    uniqueWrongs.push(`${String(randInt(100, 9999))}`);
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

// 1. DERET_ANGKA_ARITMETIKA (arithmetic series)
export function generateArithmeticSeries(seedIndex: number): QuestionItem {
  const uid = `proc-arith-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const start = randInt(5, 20);
  const diff = randInt(2, 10);
  const seq = [0, 1, 2, 3, 4].map((n) => start + n * diff);
  const answer = start + 5 * diff;

  return {
    id: uid,
    subtest: "TIU",
    category: "DERET_ANGKA",
    sourceType: "procedural",
    stem: `Lanjutkan deret bilangan: ${seq.join(", ")}, ?`,
    options: makeOptions(String(answer), [
      String(answer + diff),
      String(answer - diff),
      String(seq[4] + diff * 2),
      String(seq[4] + start),
    ], uid),
    explanation: `Deret aritmetika dengan beda ${diff}. Suku berikutnya: ${seq[4]} + ${diff} = ${answer}.`,
  };
}

// 2. DERET_ANGKA_GEOMETRI (geometric series)
export function generateGeometricSeries(seedIndex: number): QuestionItem {
  const uid = `proc-geom-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const start = randInt(2, 8);
  const ratio = randInt(2, 5);
  const seq = [0, 1, 2, 3, 4].map((n) => start * Math.pow(ratio, n));
  const answer = seq[4] * ratio;

  return {
    id: uid,
    subtest: "TIU",
    category: "DERET_ANGKA",
    sourceType: "procedural",
    stem: `Lanjutkan deret bilangan: ${seq.map(Math.round).join(", ")}, ?`,
    options: makeOptions(String(Math.round(answer)), [
      String(Math.round(answer / ratio)),
      String(Math.round(answer + seq[4])),
      String(Math.round(answer * 2)),
      String(Math.round(seq[4] * 2)),
    ], uid),
    explanation: `Deret geometri dengan rasio ${ratio}. Suku berikutnya: ${Math.round(seq[4])} × ${ratio} = ${Math.round(answer)}.`,
  };
}

// 3. DERET_ANGKA_KUADRATIK (quadratic series)
export function generateQuadraticSeries(seedIndex: number): QuestionItem {
  const uid = `proc-quad-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const a = randInt(1, 3);
  const b = randInt(1, 5);
  const seq = [0, 1, 2, 3, 4].map((n) => a * n * n + b * n + 1);
  const answer = a * 5 * 5 + b * 5 + 1;

  return {
    id: uid,
    subtest: "TIU",
    category: "DERET_ANGKA",
    sourceType: "procedural",
    stem: `Lanjutkan deret bilangan: ${seq.join(", ")}, ?`,
    options: makeOptions(String(answer), [
      String(answer - a),
      String(answer + a),
      String(seq[4] + (seq[4] - seq[3])),
      String(seq[4] * 2),
    ], uid),
    explanation: `Deret kuadratik dengan pola ${a}n² + ${b}n + 1. Suku berikutnya: ${answer}.`,
  };
}

// 4. DERET_HURUF (letter series)
export function generateLetterSeries(seedIndex: number): QuestionItem {
  const uid = `proc-letters-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const startChar = String.fromCharCode(65 + randInt(0, 20)); // A-U
  const step = randInt(1, 3);
  const seq = [0, 1, 2, 3, 4].map((n) => String.fromCharCode(startChar.charCodeAt(0) + n * step));
  const answer = String.fromCharCode(seq[4].charCodeAt(0) + step);

  return {
    id: uid,
    subtest: "TIU",
    category: "DERET_HURUF",
    sourceType: "procedural",
    stem: `Lanjutkan deret huruf: ${seq.join(", ")}, ?`,
    options: makeOptions(answer, [
      String.fromCharCode(answer.charCodeAt(0) + step),
      String.fromCharCode(answer.charCodeAt(0) - step),
      String.fromCharCode(answer.charCodeAt(0) + 1),
      startChar,
    ], uid),
    explanation: `Deret huruf dengan lompatan ${step}. Huruf berikutnya: ${answer}.`,
  };
}

// 5. ANALOGI_NUMERIK (numeric analogy)
export function generateNumericAnalogy(seedIndex: number): QuestionItem {
  const uid = `proc-analogy-num-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const a = randInt(2, 10);
  const b = randInt(2, 10);
  const c = randInt(2, 10);
  const op = randInt(0, 2);
  let answer: number;
  let opLabel = "";

  if (op === 0) {
    answer = a + b + c;
    opLabel = " + ";
  } else if (op === 1) {
    answer = a * b + c;
    opLabel = " × ... + ";
  } else {
    answer = (a * c) - b;
    opLabel = " × ... − ";
  }

  return {
    id: uid,
    subtest: "TIU",
    category: "ANALOGI_NUMERIK",
    sourceType: "procedural",
    stem: `${a}${opLabel}${b} = ${a + b}; ${c}${opLabel}${b} = ?`,
    options: makeOptions(String(answer), [
      String(answer + 1),
      String(answer - 1),
      String(a + b + c),
      String(Math.abs(answer - c)),
    ], uid),
    explanation: `Pola yang sama diterapkan: ${answer}.`,
  };
}

// 6. ANALOGI_VERBAL (word analogy)
export function generateVerbalAnalogy(seedIndex: number): QuestionItem {
  const uid = `proc-analogy-verb-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const analogies = [
    { a1: "Pena", a2: "Menulis", b1: "Pisau", b2: "Memotong", wrongs: ["Makan", "Dapur", "Tajam"] },
    { a1: "Guru", a2: "Mengajar", b1: "Dokter", b2: "Menyembuhkan", wrongs: ["Rumah Sakit", "Obat", "Pasien"] },
    { a1: "Pohon", a2: "Buah", b1: "Bunga", b2: "Madu", wrongs: ["Taman", "Warna", "Harum"] },
    { a1: "Panas", a2: "Api", b1: "Dingin", b2: "Es", wrongs: ["Terik", "Matahari", "Beku"] },
    { a1: "Buku", a2: "Perpustakaan", b1: "Lukisan", b2: "Museum", wrongs: ["Galeri", "Seni", "Koleksi"] },
    { a1: "Tangan", a2: "Lima", b1: "Kaki", b2: "Lima", wrongs: ["Sepatu", "Jalan", "Tubuh"] },
    { a1: "Kapten", a2: "Kapal", b1: "Pilot", b2: "Pesawat", wrongs: ["Kokpit", "Terbang", "Langit"] },
    { a1: "Suara", a2: "Telinga", b1: "Cahaya", b2: "Mata", wrongs: ["Mata Hari", "Terang", "Bersinar"] },
  ];

  const chosen = analogies[seedIndex % analogies.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "ANALOGI_VERBAL",
    sourceType: "procedural",
    stem: `${chosen.a1} : ${chosen.a2} = ${chosen.b1} : ?`,
    options: makeOptions(chosen.b2, chosen.wrongs, uid),
    explanation: `Hubungan: ${chosen.a1} adalah sesuatu yang ${chosen.a2}. Demikian halnya, ${chosen.b1} adalah sesuatu yang ${chosen.b2}.`,
  };
}

// 7. SILOGISME (syllogism)
export function generateSyllogism(seedIndex: number): QuestionItem {
  const uid = `proc-silo-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const syllogisms = [
    {
      prem1: "Semua manusia adalah makhluk hidup",
      prem2: "Semua makhluk hidup membutuhkan oksigen",
      correct: "Semua manusia membutuhkan oksigen",
      wrongs: ["Beberapa manusia membutuhkan oksigen", "Tidak semua manusia membutuhkan oksigen", "Oksigen adalah makhluk hidup", "Manusia adalah satu-satunya makhluk yang membutuhkan oksigen"],
    },
    {
      prem1: "Semua logam adalah konduktor listrik",
      prem2: "Tembaga adalah logam",
      correct: "Tembaga adalah konduktor listrik",
      wrongs: ["Semua konduktor adalah logam", "Tembaga adalah satu-satunya konduktor", "Tidak semua tembaga adalah konduktor", "Listrik adalah logam"],
    },
    {
      prem1: "Semua burung memiliki sayap",
      prem2: "Ayam adalah burung",
      correct: "Ayam memiliki sayap",
      wrongs: ["Semua yang memiliki sayap adalah burung", "Ayam bukan burung", "Hanya burung yang memiliki sayap", "Sayap hanya untuk terbang"],
    },
    {
      prem1: "Semua siswa rajin belajar",
      prem2: "Budi adalah siswa",
      correct: "Budi rajin belajar",
      wrongs: ["Hanya Budi yang rajin belajar", "Budi bukan siswa", "Tidak semua siswa rajin", "Rajin belajar adalah siswa"],
    },
  ];

  const chosen = syllogisms[seedIndex % syllogisms.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "SILOGISME",
    sourceType: "procedural",
    stem: `Premis 1: ${chosen.prem1}\nPremis 2: ${chosen.prem2}\nKesimpulan yang tepat adalah...`,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `Kesimpulan logis dari kedua premis adalah: ${chosen.correct}.`,
  };
}

// 8. PERBANDINGAN_TIGA_VARIABEL (three-variable comparison)
export function generateThreeVarComparison(seedIndex: number): QuestionItem {
  const uid = `proc-q3-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const pctX = [10, 15, 20, 25, 30][randInt(0, 4)];
  const baseX = [200, 300, 400, 500][randInt(0, 3)];
  const x = (pctX / 100) * baseX;

  const multY = randInt(3, 8);
  const addY = randInt(10, 40);
  const y = multY * 10 + addY;

  const multZ = randInt(4, 12);
  const subZ = randInt(0, 15);
  const z = multZ * 10 - subZ;

  let correctLabel = "X < Y < Z";
  if (x > y && y > z) correctLabel = "X > Y > Z";
  else if (z > x && x > y) correctLabel = "Z > X > Y";
  else if (y > x && x > z) correctLabel = "Y > X > Z";
  else if (z > y && y > x) correctLabel = "Z > Y > X";
  else if (x > z && z > y) correctLabel = "X > Z > Y";
  else if (y > z && z > x) correctLabel = "Y > Z > X";
  else if (x < y && y < z) correctLabel = "X < Y < Z";
  else if (Math.abs(x - y) < 0.1) correctLabel = "X = Y < Z";
  else if (Math.abs(y - z) < 0.1) correctLabel = "X < Y = Z";

  return {
    id: uid,
    subtest: "TIU",
    category: "PERBANDINGAN_KUANTITATIF",
    sourceType: "procedural",
    stem: `Diketahui: X = ${pctX}% dari ${baseX}; Y = (${multY} × 10) + ${addY}; Z = (${multZ} × 10) − ${subZ}. Hubungan yang tepat...`,
    options: makeOptions(correctLabel, [
      "X > Y > Z",
      "Z > X > Y",
      "Y > X > Z",
      "Z > Y > X",
      "X < Y < Z",
    ], uid),
    explanation: `X = ${x.toFixed(1)}, Y = ${y}, Z = ${z}. Urutan: ${correctLabel}.`,
  };
}

// 9. MATRIKS_3X3 (3x3 matrix reasoning)
export function generateMatrixQuestion(seedIndex: number): QuestionItem {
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
    stem: "Perhatikan pola matriks 3×3. Setiap baris memuat bentuk berbeda dan titik bertambah konsisten. Bentuk dan titik untuk melengkapi ? adalah...",
    svgSpec: {
      kind: "MATRIX_3X3",
      payload: { grid },
    },
    options: makeOptions(correctLabel, [
      `${shapeLabelMap[shapes[0]]} dengan ${targetDots} titik`,
      `${shapeLabelMap[shapes[1]]} dengan ${targetDots - 1} titik`,
      `${shapeLabelMap[targetShape]} dengan ${targetDots - 1} titik`,
      `${shapeLabelMap[shapes[2]]} dengan ${targetDots + 1} titik`,
    ], uid),
    explanation: `Pola setiap baris memuat ketiga bentuk; titik bertambah +1 ke kanan dan +1 ke bawah. Jawab: ${correctLabel}.`,
  };
}

// 10. HUBUNGAN_KATA (word relationships)
export function generateWordRelationship(seedIndex: number): QuestionItem {
  const uid = `proc-word-rel-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const relations = [
    {
      question: "Meja adalah furniture; Meja makan adalah ?",
      correct: "Jenis furniture",
      wrongs: ["Makanan", "Ruang makan", "Peralatan dapur"],
    },
    {
      question: "Kucing adalah hewan; Siamese adalah ?",
      correct: "Jenis kucing",
      wrongs: ["Negara", "Warna", "Hewan buas"],
    },
    {
      question: "Olahraga adalah aktivitas; Sepak bola adalah ?",
      correct: "Jenis olahraga",
      wrongs: ["Bola", "Lapangan", "Pemain"],
    },
    {
      question: "Musik adalah seni; Lagu adalah ?",
      correct: "Karya musik",
      wrongs: ["Alat musik", "Penyanyi", "Suara"],
    },
    {
      question: "Pakaian adalah produk tekstil; Jaket adalah ?",
      correct: "Jenis pakaian",
      wrongs: ["Bahan", "Jahitan", "Kantong"],
    },
  ];

  const chosen = relations[seedIndex % relations.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "HUBUNGAN_KATA",
    sourceType: "procedural",
    stem: chosen.question,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `${chosen.correct}.`,
  };
}

// 11. ARITMATIKA_CERITA (arithmetic word problem)
export function generateArithmeticProblem(seedIndex: number): QuestionItem {
  const uid = `proc-arith-prob-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const problems = [
    {
      stem: "Harga satu pensil Rp2.000. Jika Andi membeli 5 pensil dan membayar dengan Rp20.000, berapa kembalian yang diterima?",
      correct: "10000",
      wrongs: ["8000", "12000", "15000"],
    },
    {
      stem: "Sebuah toko menjual barang A seharga Rp50.000 dengan diskon 20%. Harga setelah diskon adalah?",
      correct: "40000",
      wrongs: ["30000", "45000", "55000"],
    },
    {
      stem: "Jarak rumah ke sekolah 2 km. Perjalanan yang ditempuh 5 hari per minggu. Jarak total perjalanan dalam sebulan (4 minggu) adalah?",
      correct: "80",
      wrongs: ["40", "120", "10"],
    },
    {
      stem: "Rata-rata nilai tiga siswa adalah 75. Jika dua siswa memiliki nilai 70 dan 80, nilai siswa ketiga adalah?",
      correct: "75",
      wrongs: ["70", "80", "85"],
    },
  ];

  const chosen = problems[seedIndex % problems.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "ARITMATIKA_CERITA",
    sourceType: "procedural",
    stem: chosen.stem,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `Jawaban yang benar adalah ${chosen.correct}.`,
  };
}

// 12. LOGIKA_PERNYATAAN (logical statements)
export function generateLogicalStatement(seedIndex: number): QuestionItem {
  const uid = `proc-logic-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const statements = [
    {
      stem: "Jika tidak hujan, maka saya bermain bola. Saat ini, saya tidak bermain bola. Kesimpulannya?",
      correct: "Pasti sedang hujan",
      wrongs: ["Pasti tidak hujan", "Mungkin sedang hujan", "Saya sedang di rumah"],
    },
    {
      stem: "Semua A adalah B. Semua B adalah C. Maka?",
      correct: "Semua A adalah C",
      wrongs: ["Semua C adalah A", "Beberapa A bukan C", "Semua B bukan A"],
    },
    {
      stem: "Jika P maka Q. P tidak terjadi. Kesimpulannya?",
      correct: "Q pasti tidak terjadi atau mungkin terjadi",
      wrongs: ["Q pasti terjadi", "Q tidak terjadi", "P adalah Q"],
    },
  ];

  const chosen = statements[seedIndex % statements.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "LOGIKA_PERNYATAAN",
    sourceType: "procedural",
    stem: chosen.stem,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `Kesimpulan logis: ${chosen.correct}.`,
  };
}

// 13. PENALARAN_SPASIAL (spatial reasoning)
export function generateSpatialReasoning(seedIndex: number): QuestionItem {
  const uid = `proc-spatial-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const problems = [
    {
      stem: "Jika sebuah dadu diletakkan dengan sisi 1 menghadap ke atas, sisi yang menghadap ke bawah adalah?",
      correct: "6",
      wrongs: ["5", "2", "3"],
    },
    {
      stem: "Sebuah kertas dilipat 2 kali. Berapa lapisan kertas paling tebal setelah dilipat?",
      correct: "4",
      wrongs: ["2", "3", "5"],
    },
    {
      stem: "Jika sebuah segitiga diputar 90°, bentuknya?",
      correct: "Tetap segitiga",
      wrongs: ["Berubah menjadi persegi", "Berubah menjadi lingkaran", "Hilang"],
    },
  ];

  const chosen = problems[seedIndex % problems.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "PENALARAN_SPASIAL",
    sourceType: "procedural",
    stem: chosen.stem,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `Jawaban: ${chosen.correct}.`,
  };
}

// 14. POLA_VISUAL (visual pattern)
export function generateVisualPattern(seedIndex: number): QuestionItem {
  const uid = `proc-visual-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const patterns = [
    {
      stem: "Pola: ■ ◆ ▲ ■ ◆ ▲ ? Bentuk yang seharusnya?",
      correct: "■",
      wrongs: ["◆", "▲", "●"],
    },
    {
      stem: "Pola ukuran: Kecil, Besar, Sedang, Kecil, Besar, ? Ukuran berikutnya?",
      correct: "Sedang",
      wrongs: ["Besar", "Kecil", "Raksasa"],
    },
    {
      stem: "Pola warna: Merah, Biru, Hijau, Merah, Biru, ? Warna berikutnya?",
      correct: "Hijau",
      wrongs: ["Merah", "Kuning", "Ungu"],
    },
  ];

  const chosen = patterns[seedIndex % patterns.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "POLA_VISUAL",
    sourceType: "procedural",
    stem: chosen.stem,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `Pola berulang. Jawaban: ${chosen.correct}.`,
  };
}

// 15. PENGURUTAN_LOGIS (logical sequencing)
export function generateLogicalSequence(seedIndex: number): QuestionItem {
  const uid = `proc-seq-${seedIndex}-${Date.now()}-${randInt(100, 999)}`;
  const sequences = [
    {
      stem: "Urutan proses membuat teh: (A) Merebus air (B) Minum teh (C) Memasukkan teh ke cangkir (D) Menuangkan air panas. Urutan yang benar?",
      correct: "A - D - C - B",
      wrongs: ["A - C - D - B", "D - A - C - B", "B - A - D - C"],
    },
    {
      stem: "Urutan proses perekrutan: (A) Wawancara (B) Lowongan dibuka (C) Lamaran masuk (D) Keputusan hire. Urutan yang benar?",
      correct: "B - C - A - D",
      wrongs: ["C - B - A - D", "A - B - C - D", "B - A - C - D"],
    },
  ];

  const chosen = sequences[seedIndex % sequences.length];
  return {
    id: uid,
    subtest: "TIU",
    category: "PENGURUTAN_LOGIS",
    sourceType: "procedural",
    stem: chosen.stem,
    options: makeOptions(chosen.correct, chosen.wrongs, uid),
    explanation: `Urutan logis: ${chosen.correct}.`,
  };
}

export function generateProceduralTiuBatch(count: number): QuestionItem[] {
  const generators = [
    generateArithmeticSeries,
    generateGeometricSeries,
    generateQuadraticSeries,
    generateLetterSeries,
    generateNumericAnalogy,
    generateVerbalAnalogy,
    generateSyllogism,
    generateThreeVarComparison,
    generateMatrixQuestion,
    generateWordRelationship,
    generateArithmeticProblem,
    generateLogicalStatement,
    generateSpatialReasoning,
    generateVisualPattern,
    generateLogicalSequence,
  ];

  const items: QuestionItem[] = [];
  for (let i = 0; i < count; i++) {
    const genIndex = i % generators.length;
    items.push(generators[genIndex](i));
  }
  return items;
}
