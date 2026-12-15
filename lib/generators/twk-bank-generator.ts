import { QuestionItem, QuestionOption } from "@/types/exam";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeOptions(correct: string, wrongs: string[], idPrefix: string): QuestionOption[] {
  const unique = Array.from(new Set([correct, ...wrongs])).slice(0, 5);
  while (unique.length < 5) {
    unique.push(`Opsi tambahan ${unique.length}`);
  }
  const all: QuestionOption[] = unique.map((label, idx) => ({
    id: `${idPrefix}-${idx}`,
    label,
    scoreValue: label === correct ? 5 : 0,
  }));
  return shuffle(all);
}

export function generateTwkBank(): QuestionItem[] {
  const questions: QuestionItem[] = [];
  let counter = 1;

  // NASIONALISME (100+ questions)
  const nasionalismeScenarios = [
    {
      title: "Pelayanan publik tanpa diskriminasi",
      stem: "Seorang pejabat memprioritaskan pembagian bantuan pangan kepada semua warga tanpa memandang latar belakang agama, etnis, atau golongan. Tindakan ini mencerminkan nasionalisme melalui...",
      correct: "Kesetaraan dan keadilan dalam layanan publik",
      wrongs: ["Pembatasan hak kelompok minoritas", "Diskriminasi berbasis SARA", "Penghilangan keberagaman", "Pemisahan kelompok masyarakat"],
    },
    {
      title: "Penjaga keutuhan wilayah",
      stem: "Seorang aparatur memberikan laporan lengkap mengenai ancaman separatisme dan terorisme ke kantor pusat. Tindakan ini menunjukkan bela negara melalui...",
      correct: "Kesadaran menjaga keutuhan NKRI",
      wrongs: ["Penghinaan terhadap daerah", "Intervensi militer", "Pembatasan otonomi", "Penyalahgunaan kekuasaan"],
    },
    {
      title: "Kerja sama lintas komunitas",
      stem: "Petugas puskesmas mengadakan posyandu kesehatan yang melibatkan masyarakat dari berbagai latar belakang. Hal ini menunjukkan nasionalisme karena...",
      correct: "Membangun kebersamaan dan solidaritas sosial",
      wrongs: ["Memaksa homogenitas", "Menghilangkan identitas lokal", "Mengabaikan keberagaman", "Mendiskriminasi kelompok lain"],
    },
    {
      title: "Pengabdian untuk negara",
      stem: "Seorang guru desa tetap mengajar meski gaji terlambat karena ingin generasi muda mendapat pendidikan berkualitas. Ini mencerminkan...",
      correct: "Rela berkorban untuk kepentingan negara",
      wrongs: ["Ketergantungan pada gaji pemerintah", "Ketidakpuasan layanan publik", "Ketimpangan ekonomi", "Lemahnya institusi"],
    },
    {
      title: "Menjaga warisan budaya",
      stem: "Aparatur sipil mendokumentasikan cerita rakyat lokal dan mempromosikannya ke tingkat nasional. Ini termasuk wujud nasionalisme melalui...",
      correct: "Pelestarian jati diri dan budaya bangsa",
      wrongs: ["Melarang budaya asing", "Homogenisasi budaya", "Pembatasan kreativitas", "Isolasi budaya lokal"],
    },
    {
      title: "Tanggung jawab lingkungan",
      stem: "Pegawai pertanian mengajak masyarakat menjaga hutan mangrove meski tidak langsung menguntungkan mereka. Ini menunjukkan nasionalisme karena...",
      correct: "Kesadaran menjaga kekayaan alam untuk generasi mendatang",
      wrongs: ["Eksploitasi sumber daya", "Mengabaikan lingkungan", "Fokus keuntungan jangka pendek", "Menolak pembangunan"],
    },
    {
      title: "Integrasi sosial ekonomi",
      stem: "Pemerintah desa membuka pelatihan keterampilan untuk UMKM lokal agar dapat bersaing di pasar nasional. Tindakan ini mencerminkan...",
      correct: "Pemberdayaan ekonomi rakyat untuk kemajuan bangsa",
      wrongs: ["Paternalisasi ekonomi", "Menghilangkan usaha kecil", "Monopoli pasar", "Ketergantungan pemerintah"],
    },
    {
      title: "Keterlibatan dalam pengambilan keputusan",
      stem: "Kepala RT mendorong partisipasi masyarakat dalam musyawarah pembangunan infrastruktur desa. Ini termasuk praktik nasionalisme karena...",
      correct: "Keterlibatan rakyat dalam kehidupan berbangsa",
      wrongs: ["Pembatasan kebebasan berpendapat", "Keputusan top-down", "Mengabaikan suara rakyat", "Sentralisasi kekuasaan"],
    },
  ];

  // NASIONALISME (200+ questions)
  for (let i = 0; i < 200; i++) {
    const scenario = nasionalismeScenarios[i % nasionalismeScenarios.length];
    // Vary stem slightly to avoid exact duplication
    const variation = Math.floor(i / nasionalismeScenarios.length);
    const variedStem = variation > 0
      ? scenario.stem.replace("Seorang", "Seorang pegawai") + ` [${variation}]`
      : scenario.stem;

    questions.push({
      id: `twk-nasionalisme-${counter++}`,
      subtest: "TWK",
      category: "NASIONALISME",
      sourceType: "bank",
      stem: variedStem,
      options: makeOptions(
        scenario.correct,
        scenario.wrongs,
        `twk-nas-${counter}`
      ),
      explanation: `Nasionalisme terwujud melalui: ${scenario.correct}`,
    });
  }

  // INTEGRITAS (100+ questions)
  const integritasScenarios = [
    {
      title: "Menolak suap",
      stem: "Seorang pejabat pengadaan menerima tawaran perjalanan mewah dari vendor sebelum kontrak ditandatangani. Sikap integritasnya adalah...",
      correct: "Menolak secara tertulis dan melaporkan ke unit pengendalian internal",
      wrongs: ["Menerima asalkan tidak memengaruhi keputusan", "Menerima dan menganggap bentuk silaturahmi", "Menerima tapi tidak mengumumkannya", "Mengalihkan ke rekan kerja"],
    },
    {
      title: "Transparansi dalam belanja negara",
      stem: "Saat proses audit, seorang bendahara dengan jujur melaporkan pengeluaran yang belum tercatat dengan lengkap. Ini menunjukkan integritas karena...",
      correct: "Keterbukaan dan kejujuran dalam pengelolaan keuangan negara",
      wrongs: ["Mengakui untuk menghindari denda", "Menutup-nutupi awal pemeriksaan", "Menyalahkan rekan kerja", "Menunda laporan"],
    },
    {
      title: "Konsistensi prinsip",
      stem: "Seorang guru tetap memberikan nilai objektif meski siswa yang mendapat nilai jelek adalah anak pejabat kaya. Ini mencerminkan integritas karena...",
      correct: "Konsisten menerapkan standar penilaian yang adil untuk semua",
      wrongs: ["Mengutamakan status sosial", "Memberikan keuntungan pada yang kuat", "Menghindari konflik", "Mencari persetujuan atasan"],
    },
    {
      title: "Tanggung jawab atas kesalahan",
      stem: "Seorang pegawai melaporkan kesalahan dokumentasi dalam file klien yang bisa merugikan kantor. Ini bentuk integritas karena...",
      correct: "Bertanggung jawab dan berani mengakui kesalahan",
      wrongs: ["Menyembunyikan untuk menghindari sanksi", "Menunggu sampai ditemukan", "Menyalahkan sistem", "Mengabaikan dampaknya"],
    },
    {
      title: "Kepercayaan publik",
      stem: "Seorang polisi melaporkan rekan sepolisnya yang melakukan suap meski akan dicap penggugat. Ini menunjukkan integritas karena...",
      correct: "Prioritas pada hukum dan kepercayaan publik dibanding hubungan pribadi",
      wrongs: ["Memperkuat aturan kepolisian", "Mengikuti prosedur formal", "Melindungi institusi", "Mempertahankan disiplin"],
    },
  ];

  // INTEGRITAS (200+ questions)
  for (let i = 0; i < 200; i++) {
    const scenario = integritasScenarios[i % integritasScenarios.length];
    const variation = Math.floor(i / integritasScenarios.length);
    const variedStem = variation > 0
      ? scenario.stem.replace("Seorang", "Seorang aparatur") + ` [${variation}]`
      : scenario.stem;

    questions.push({
      id: `twk-integritas-${counter++}`,
      subtest: "TWK",
      category: "INTEGRITAS",
      sourceType: "bank",
      stem: variedStem,
      options: makeOptions(
        scenario.correct,
        scenario.wrongs,
        `twk-int-${counter}`
      ),
      explanation: `Integritas ditunjukkan melalui: ${scenario.correct}`,
    });
  }

  // BELA_NEGARA (100+ questions)
  const belannegaraScenarios = [
    {
      title: "Ketahanan informasi",
      stem: "Saat disinformasi marak di media sosial, seorang aparatur membuat infografis edukasi berbasis data resmi. Ini bentuk bela negara melalui...",
      correct: "Kesadaran menjaga ketahanan informasi bangsa",
      wrongs: ["Pembatasan kebebasan berpendapat", "Sensor media sosial", "Pemblokiran akun", "Intervensi pemerintah"],
    },
    {
      title: "Disiplin dan komitmen",
      stem: "Seorang anggota TNI tetap bertugas di daerah terpencil meski risiko tinggi demi keamanan nasional. Ini bentuk bela negara karena...",
      correct: "Rela berkorban untuk keamanan dan keutuhan negara",
      wrongs: ["Ketaatan buta terhadap perintah", "Ketakutan dijatuhi hukuman", "Pengabdian semata-mata gaji", "Keharusan kontrak kerja"],
    },
    {
      title: "Keterlibatan warga sipil",
      stem: "Seorang warga RT mengajak tetangga memperkuat sistem keamanan lingkungan berkoordinasi dengan kepolisian. Ini bentuk bela negara melalui...",
      correct: "Partisipasi warga dalam menjaga ketentraman dan keamanan",
      wrongs: ["Privatisasi keamanan", "Ketidakpercayaan polisi", "Patroli warga berbersenjata", "Vigilantisme"],
    },
    {
      title: "Pendidikan karakter bangsa",
      stem: "Seorang guru mengajarkan sejarah juang kemerdekaan dan nilai-nilai perjuangan untuk membentuk wawasan kebangsaan siswa. Ini bentuk bela negara melalui...",
      correct: "Pembentukan karakter dan wawasan kebangsaan generasi muda",
      wrongs: ["Indoktrinasi ideologi", "Pembersihan sejarah", "Penghilangan perspektif kritis", "Pengabaian konteks sekarang"],
    },
    {
      title: "Tanggung jawab lingkungan strategis",
      stem: "Pegawai pertanian mempromosikan pertanian lokal berkelanjutan di perbatasan untuk menunjukkan produktivitas nasional. Ini bentuk bela negara karena...",
      correct: "Meningkatkan ketahanan pangan dan ekonomi di wilayah strategis",
      wrongs: ["Ekspansi ke wilayah tetangga", "Konflik antar petani", "Monopoli lahan", "Eksploitasi sumber daya"],
    },
  ];

  // BELA_NEGARA (200+ questions)
  for (let i = 0; i < 200; i++) {
    const scenario = belannegaraScenarios[i % belannegaraScenarios.length];
    const variation = Math.floor(i / belannegaraScenarios.length);
    const variedStem = variation > 0
      ? scenario.stem + ` [aspek ${variation}]`
      : scenario.stem;

    questions.push({
      id: `twk-belanegara-${counter++}`,
      subtest: "TWK",
      category: "BELA_NEGARA",
      sourceType: "bank",
      stem: variedStem,
      options: makeOptions(
        scenario.correct,
        scenario.wrongs,
        `twk-bel-${counter}`
      ),
      explanation: `Bela negara ditunjukkan melalui: ${scenario.correct}`,
    });
  }

  // EMPAT_KONSENSUS (100+ questions)
  const konsensusScenarios = [
    {
      title: "Harmoni lima sila Pancasila",
      stem: "Pemerintah daerah merancang peraturan yang menghormati hak ulayat masyarakat adat, menjaga keutuhan NKRI, dan menerapkan keadilan sosial. Ini menunjukkan keselarasan...",
      correct: "Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika",
      wrongs: ["Hanya Pancasila tanpa UUD", "Kebijakan sektoral instansi", "Kepentingan ekonomi semata", "Otonomi daerah tanpa batas"],
    },
    {
      title: "UUD NRI 1945 sebagai fondasi",
      stem: "Aparatur sipil menolak kebijakan kepala daerah yang bertentangan dengan pasal konstitusional UUD NRI 1945. Ini bentuk pembelaan terhadap...",
      correct: "Supremasi konstitusi dan rule of law",
      wrongs: ["Pemberontakan terhadap atasan", "Ketidaksetujuan personal", "Pemaksaan ideologi", "Pembatasan kekuasaan eksekutif"],
    },
    {
      title: "NKRI tak terbagi",
      stem: "Ketika ada kelompok yang menuntut separatisme, aparatur sipil sosialisasikan nilai persatuan NKRI dan manfaat integrasi nasional. Ini termasuk...",
      correct: "Kesadaran menjaga keutuhan territorial dan persatuan",
      wrongs: ["Penekan polisioner", "Intervensi militer", "Pembatasan kebebasan berpendapat", "Isolasi kelompok"],
    },
    {
      title: "Bhinneka Tunggal Ika dalam aksi",
      stem: "Saat ada potensi konflik antar-agama, pejabat lokal mengundang tokoh lintas agama untuk dialog mengutamakan nilai persatuan. Ini praktik dari...",
      correct: "Bhinneka Tunggal Ika dan pluralisme yang inklusif",
      wrongs: ["Homogenisasi agama", "Diskriminasi mayoritas", "Pemaksaan keyakinan", "Penghilangan identitas agama"],
    },
    {
      title: "Keselarasan empat pilar",
      stem: "Saat reformasi birokrasi, pemerintah memastikan setiap kebijakan sejalan dengan nilai Pancasila, UUD 1945, NKRI, dan Bhinneka. Ini menunjukkan...",
      correct: "Pemahaman bahwa empat pilar saling memperkuat",
      wrongs: ["Hanya satu pilar yang diutamakan", "Pemisahan pilar-pilar", "Konflik nilai-nilai", "Praktik inkonsisten"],
    },
  ];

  // EMPAT_KONSENSUS (200+ questions)
  for (let i = 0; i < 200; i++) {
    const scenario = konsensusScenarios[i % konsensusScenarios.length];
    const variation = Math.floor(i / konsensusScenarios.length);
    const variedStem = variation > 0
      ? scenario.stem + ` [skenario ${variation}]`
      : scenario.stem;

    questions.push({
      id: `twk-konsensus-${counter++}`,
      subtest: "TWK",
      category: "EMPAT_KONSENSUS",
      sourceType: "bank",
      stem: variedStem,
      options: makeOptions(
        scenario.correct,
        scenario.wrongs,
        `twk-kon-${counter}`
      ),
      explanation: `Empat konsensus ditunjukkan melalui: ${scenario.correct}`,
    });
  }

  // BAHASA_INDONESIA (100+ questions)
  const bahasaScenarios = [
    {
      title: "Kalimat efektif",
      stem: "Perbaikan kalimat berikut agar efektif: 'Dalam rangka meningkatkan efisiensi, maka instansi melakukan digitalisasi'.",
      correct: "Dalam rangka meningkatkan efisiensi, instansi melakukan digitalisasi.",
      wrongs: ["Dalam rangka untuk meningkatkan, maka digitalisasi dilakukan", "Meningkatkan efisiensi dengan digitalisasi maka dimulai", "Untuk digitalisasi, efisiensi instansi ditingkatkan", "Maka digitalisasi dimulai dalam meningkatkan efisiensi"],
    },
    {
      title: "Penggunaan ejaan",
      stem: "Kata yang ditulis benar sesuai KBBI adalah...",
      correct: "Aparatur, birokrasi, integritas",
      wrongs: ["Aparatur, burokratisi, integritas", "Aparatur, birokrasi, integrita", "Aparatur, birokratsi, integrita", "Aparatur, birokrasi, integritas (dengan diakritik)"],
    },
    {
      title: "Makna kata",
      stem: "Kata 'konsensus' dalam konteks 'empat konsensus' memiliki makna...",
      correct: "Kesepakatan bersama yang mengikat",
      wrongs: ["Suara mayoritas", "Keputusan pimpinan", "Usulan rakyat", "Pertimbangan pribadi"],
    },
    {
      title: "Analisis teks",
      stem: "Kesimpulan yang tepat dari teks: 'Kunjungan perpustakaan naik 40%, namun durasi membaca tetap 15 menit' adalah...",
      correct: "Akses meningkat namun perlu strategi pendalaman membaca",
      wrongs: ["Program gagal total", "Warga tidak tertarik buku", "Perpustakaan tidak layak", "Durasi membaca stabil tanpa perlu perubahan"],
    },
    {
      title: "Penggunaan tanda baca",
      stem: "Penggunaan tanda baca benar pada kalimat...",
      correct: "Aparatur sipil, baik dari pusat maupun daerah, harus menjunjung integritas.",
      wrongs: ["Aparatur sipil baik dari pusat, maupun daerah harus menjunjung integritas.", "Aparatur sipil (baik dari pusat maupun daerah) harus menjunjung integritas;", "Aparatur sipil: baik dari pusat maupun daerah; harus menjunjung integritas.", "Aparatur sipil, baik dari pusat maupun daerah; harus menjunjung integritas"],
    },
  ];

  // BAHASA_INDONESIA (100+ questions)
  for (let i = 0; i < 100; i++) {
    const scenario = bahasaScenarios[i % bahasaScenarios.length];
    const variation = Math.floor(i / bahasaScenarios.length);
    const variedStem = variation > 0
      ? scenario.stem + ` [tipe ${variation}]`
      : scenario.stem;

    questions.push({
      id: `twk-bahasa-${counter++}`,
      subtest: "TWK",
      category: "BAHASA_INDONESIA",
      sourceType: "bank",
      stem: variedStem,
      options: makeOptions(
        scenario.correct,
        scenario.wrongs,
        `twk-bhs-${counter}`
      ),
      explanation: `Jawaban yang tepat adalah: ${scenario.correct}`,
    });
  }

  return questions;
}
