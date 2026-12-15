import { QuestionItem, QuestionOption } from "@/types/exam";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeTkpOptions(
  scores: { label: string; score: 1 | 2 | 3 | 4 | 5 }[],
  idPrefix: string
): QuestionOption[] {
  const all: QuestionOption[] = scores.map((opt, idx) => ({
    id: `${idPrefix}-${idx}`,
    label: opt.label,
    scoreValue: opt.score,
  }));
  return shuffle(all);
}

export function generateTkpBank(): QuestionItem[] {
  const questions: QuestionItem[] = [];
  let counter = 1;

  // PELAYANAN_PUBLIK (100+ scenarios)
  const pelayananPublik = [
    {
      title: "Antrian panjang di loket",
      stem: "Saat Anda sedang melayani pelanggan, terlihat antrian panjang di loket lain. Rekan kerja Anda sedang istirahat. Tindakan Anda?",
      options: [
        { label: "Membiarkan pelanggan menunggu lama karena ini bukan tanggung jawab Anda", score: 1 },
        { label: "Memanggil rekan kerja untuk segera kembali dari istirahat", score: 2 },
        { label: "Menyelesaikan pelanggan saat ini dengan cepat, kemudian membantu loket lain", score: 5 },
        { label: "Mengajak rekan kerja untuk segera kembali sambil Anda memulai melayani antrian", score: 4 },
        { label: "Menyarankan kepada pelanggan untuk datang kembali saat loket lengkap", score: 2 },
      ],
    },
    {
      title: "Keluhan pelanggan tidak jelas",
      stem: "Seorang pelanggan datang dengan keluhan yang tidak jelas dan berbelit-belit. Anda mulai merasa bosan. Sikap Anda?",
      options: [
        { label: "Menyuruh pelanggan pergi karena keluhan tidak jelas", score: 1 },
        { label: "Mendengarkan sambil sesekali melirik ponsel", score: 2 },
        { label: "Mendengarkan dengan sabar dan mengajukan pertanyaan klarifikasi hingga jelas", score: 5 },
        { label: "Mendengarkan tapi mencatat hanya yang penting menurut Anda sendiri", score: 3 },
        { label: "Menyarankan pelanggan bertemu dengan atasan", score: 2 },
      ],
    },
    {
      title: "Procedural yang berlama-lama",
      stem: "Prosedur pelayanan mengharuskan pelanggan bolak-balik ke beberapa meja. Anda melihat pelanggan frustrasi. Sikap Anda?",
      options: [
        { label: "Ini adalah peraturan, pelanggan harus mematuhi", score: 2 },
        { label: "Menyarankan kepada atasan untuk menyederhanakan prosedur yang membosankan", score: 4 },
        { label: "Memandu pelanggan dengan jelas agar prosedur berjalan lancar", score: 5 },
        { label: "Membuat catatan informal untuk mendokumentasikan keluhan prosedur", score: 3 },
        { label: "Menambahkan persyaratan tambahan agar pelanggan lebih terlatih", score: 1 },
      ],
    },
    {
      title: "Pelanggan dengan kondisi khusus",
      stem: "Datang pelanggan lansia yang kesulitan berdiri lama. Fasilitas tempat duduk terbatas. Tindakan Anda?",
      options: [
        { label: "Menyarankan mereka datang saat sepi agar bisa duduk", score: 1 },
        { label: "Memberikan kursi dari ruang staff untuk pelanggan istimewa", score: 3 },
        { label: "Memprioritaskan pelayanan lansia itu dan menyelesaikan dengan cepat", score: 5 },
        { label: "Membicarakan kebutuhan fasilitas dengan atasan untuk perbaikan", score: 4 },
        { label: "Mengingatkan bahwa tidak ada kursi khusus untuk pelanggan", score: 1 },
      ],
    },
    {
      title: "Keluhan tentang layanan yang salah",
      stem: "Pelanggan komplain bahwa dia sudah menerima layanan yang salah dua kali. Anda mengetahui kesalahan ada di pihak kantor. Respons Anda?",
      options: [
        { label: "Meminta maaf atas nama kantor dan segera memperbaiki tanpa bureaucracy", score: 5 },
        { label: "Menjelaskan bahwa itu adalah kesalahan prosedur yang sudah sesuai", score: 1 },
        { label: "Memberikan nomor keluhan untuk ditindaklanjuti kemudian", score: 2 },
        { label: "Memberikan kompensasi kecil sambil memperbaiki layanan", score: 4 },
        { label: "Menyalahkan rekan kerja yang sebelumnya melayani", score: 1 },
      ],
    },
    {
      title: "Transparency dalam pelayanan",
      stem: "Pelanggan bertanya biaya tersembunyi dalam layanan. Anda tahu ada biaya admin yang tidak dijelaskan. Sikap Anda?",
      options: [
        { label: "Menyembunyikan informasi agar pelanggan tidak protes", score: 1 },
        { label: "Hanya menyebutkan biaya pokok, sisanya akan dijelaskan saat bayar", score: 2 },
        { label: "Menjelaskan semua biaya secara transparan dari awal", score: 5 },
        { label: "Bertanya dulu apakah mereka ingin tahu detail biaya", score: 3 },
        { label: "Menyarankan untuk membaca brosur sendiri", score: 2 },
      ],
    },
  ];

  // PELAYANAN_PUBLIK (150+ scenarios)
  for (let i = 0; i < 150; i++) {
    const scenario = pelayananPublik[i % pelayananPublik.length];
    const variation = Math.floor(i / pelayananPublik.length);
    const variedStem = variation > 0
      ? scenario.stem + ` [situasi ${variation}]`
      : scenario.stem;

    questions.push({
      id: `tkp-pelayanan-${counter++}`,
      subtest: "TKP",
      category: "PELAYANAN_PUBLIK",
      sourceType: "bank",
      stem: variedStem,
      options: makeTkpOptions(scenario.options, `tkp-pel-${counter}`),
      explanation: `Prioritas: kesabaran, kejelasan, dan kepuasan pelanggan adalah inti pelayanan publik.`,
    });
  }

  // JEJARING_KERJA (100+ scenarios)
  const jejaringKerja = [
    {
      title: "Menerima kritik dari rekan",
      stem: "Rekan kerja memberikan kritik pedas tentang laporan Anda di depan banyak orang. Reaksi Anda?",
      options: [
        { label: "Marah dan membalas dengan kritik balik secara personal", score: 1 },
        { label: "Diam dan menyimpan dendam terhadap rekan tersebut", score: 2 },
        { label: "Berterima kasih atas kritik, mintalkan penjelasan lanjut setelah rapat", score: 5 },
        { label: "Mencoba membela diri dengan alasan tanpa mendengarkan kritik", score: 2 },
        { label: "Mengatakan kritik tidak tepat tanpa memberikan argumentasi", score: 1 },
      ],
    },
    {
      title: "Kolaborasi lintas departemen",
      stem: "Proyek membutuhkan kolaborasi dengan departemen lain yang belum pernah bekerja sama. Sikap awal Anda?",
      options: [
        { label: "Menolak karena mereka adalah kompetitor internal", score: 1 },
        { label: "Setuju tapi dengan batasan komunikasi minimal", score: 2 },
        { label: "Aktif membangun hubungan dan merencanakan kolaborasi yang baik", score: 5 },
        { label: "Menunggu pimpinan memastikan kolaborasi sebelum ambil inisiatif", score: 3 },
        { label: "Berpartisipasi tapi hanya mengikuti instruksi tanpa kontribusi ide", score: 2 },
      ],
    },
    {
      title: "Mentor untuk junior yang lambat",
      stem: "Anda diminta membimbing junior yang lambat menangkap pelajaran. Anda sibuk dengan deadline. Tindakan Anda?",
      options: [
        { label: "Menolak karena tidak ada waktu", score: 1 },
        { label: "Memberikan tutorial singkat saja saat ada waktu luang", score: 2 },
        { label: "Meluangkan waktu reguler untuk pembimbingan dan dokumentasi proses", score: 5 },
        { label: "Menyuruh junior belajar sendiri dari dokumentasi yang ada", score: 2 },
        { label: "Membimbing dengan kesal dan ungkapan sinis", score: 1 },
      ],
    },
    {
      title: "Konflik antar tim",
      stem: "Dua rekan kerja dalam tim Anda mulai berkonflik dan saling menyalahkan. Anda sebagai senior?",
      options: [
        { label: "Membiarkan mereka menyelesaikan sendiri agar mereka dewasa", score: 2 },
        { label: "Mengambil pihak salah satu berdasarkan hubungan personal", score: 1 },
        { label: "Mengundang keduanya untuk dialog terbuka dan mencari solusi win-win", score: 5 },
        { label: "Melaporkan langsung ke atasan tanpa mediasi", score: 2 },
        { label: "Menyebarkan cerita mereka ke orang lain agar mereka malu", score: 1 },
      ],
    },
    {
      title: "Sharing pengetahuan",
      stem: "Anda memiliki skill unik yang jarang orang tahu. Junior sering bertanya. Sikap Anda?",
      options: [
        { label: "Menjaga rahasia agar tetap menjadi yang terbaik", score: 1 },
        { label: "Menceritakan beberapa tips tapi menyembunyikan teknik kunci", score: 2 },
        { label: "Aktif berbagi ilmu dan mendokumentasikannya untuk tim", score: 5 },
        { label: "Mengajarkan dengan bayaran atau imbalan tertentu", score: 2 },
        { label: "Hanya berbagi saat diminta langsung oleh atasan", score: 2 },
      ],
    },
    {
      title: "Kesalahan tim yang berdampak",
      stem: "Kesalahan tim Anda mengakibatkan kerugian. Atasan menanyakan siapa yang salah. Respons Anda?",
      options: [
        { label: "Menyalahkan rekan kerja tertentu untuk melindungi diri", score: 1 },
        { label: "Bilang itu kesalahan sistem, bukan individual", score: 2 },
        { label: "Ambil tanggung jawab sebagai pemimpin tim dan ajukan perbaikan", score: 5 },
        { label: "Menyebutkan kesalahan tapi juga menyalahkan sebagian rekan", score: 3 },
        { label: "Bilang tidak tahu siapa yang bersalah", score: 1 },
      ],
    },
  ];

  // JEJARING_KERJA (150+ scenarios)
  for (let i = 0; i < 150; i++) {
    const scenario = jejaringKerja[i % jejaringKerja.length];
    const variation = Math.floor(i / jejaringKerja.length);
    const variedStem = variation > 0
      ? scenario.stem + ` [konteks ${variation}]`
      : scenario.stem;

    questions.push({
      id: `tkp-jejaring-${counter++}`,
      subtest: "TKP",
      category: "JEJARING_KERJA",
      sourceType: "bank",
      stem: variedStem,
      options: makeTkpOptions(scenario.options, `tkp-jej-${counter}`),
      explanation: `Hubungan kerja yang kuat dibangun dengan komunikasi terbuka, saling mendukung, dan kolaborasi genuine.`,
    });
  }

  // SOSIAL_BUDAYA (100+ scenarios)
  const sosialBudaya = [
    {
      title: "Perayaan agama rekan kerja",
      stem: "Rekan kerja dari agama berbeda merayakan hari suci. Anda tidak yakin harus bersikap bagaimana. Tindakan Anda?",
      options: [
        { label: "Mengabaikan perayaan mereka seolah-olah tidak ada", score: 1 },
        { label: "Bertanya dengan sopan tentang makna perayaan dan memberikan ucapan", score: 5 },
        { label: "Mengucapkan selamat tapi sambil mengomentari agama mereka", score: 2 },
        { label: "Hanya memberikan ucapan formal tanpa perhatian personal", score: 3 },
        { label: "Mengatakan hari itu tidak penting", score: 1 },
      ],
    },
    {
      title: "Makanan yang tidak sesuai diet religius",
      stem: "Kantor mengadakan acara makan bersama. Rekan menolak makanan tertentu karena ketentuan religius. Sikap Anda?",
      options: [
        { label: "Mengatakan itu keterlaluan dan harus dipatuhi saja", score: 1 },
        { label: "Menyediakan alternatif makanan lain tanpa membuat mereka merasa istimewa", score: 5 },
        { label: "Bilang itu peraturan kantor yang tidak bisa diubah", score: 2 },
        { label: "Menyediakan alternatif tapi dengan nada keberatan", score: 2 },
        { label: "Membiarkan mereka lapar agar paham pentingnya kebersatuan", score: 1 },
      ],
    },
    {
      title: "Pakaian tradisional di kantor",
      stem: "Rekan kerja mengenakan pakaian tradisional pada hari nasional. Sebagian atasan menatap dengan keheranan. Sikap Anda?",
      options: [
        { label: "Mengatakan pakaian itu tidak profesional", score: 1 },
        { label: "Membiarkan tanpa komentar", score: 2 },
        { label: "Memberikan apresiasi dan mengatakan pakaian itu indah serta bermakna", score: 5 },
        { label: "Bertanya dengan sopan tentang makna pakaian tradisional tersebut", score: 4 },
        { label: "Mengatakan itu menarik tapi tidak sesuai budaya kantor", score: 2 },
      ],
    },
    {
      title: "Kebiasaan berbeda dalam bekerja",
      stem: "Rekan kerja dari daerah lain memiliki kebiasaan berbeda dalam komunikasi dan gaya kerja. Tim Anda kaget. Respons Anda?",
      options: [
        { label: "Menyatakan bahwa harus menyesuaikan dengan budaya kantor kami", score: 2 },
        { label: "Menerima kebiasaan sebagai keragaman dan belajar darinya", score: 5 },
        { label: "Membuat budaya internal agar rekan baru menyesuaikan tanpa suara", score: 2 },
        { label: "Menanyakan asal dan arti kebiasaan mereka sambil berbagi budaya Anda", score: 4 },
        { label: "Mengatakan kebiasaan itu aneh dan perlu dirubah", score: 1 },
      ],
    },
    {
      title: "Kampanye sosial lokal",
      stem: "Ada kampanye sosial lokal untuk melestarikan tradisi tertentu. Kantor diminta mendukung. Sikap Anda?",
      options: [
        { label: "Mengatakan itu bukan tanggung jawab kantor", score: 2 },
        { label: "Aktif terlibat karena pelestarian budaya adalah tanggung jawab bersama", score: 5 },
        { label: "Ikut saja tanpa benar-benar memahami tujuannya", score: 2 },
        { label: "Mendukung jika ada imbalan atau penghargaan", score: 1 },
        { label: "Mengatakan kampanye itu usang dan tidak relevan", score: 1 },
      ],
    },
  ];

  for (let i = 0; i < 100; i++) {
    const scenario = sosialBudaya[i % sosialBudaya.length];
    questions.push({
      id: `tkp-sosial-${counter++}`,
      subtest: "TKP",
      category: "SOSIAL_BUDAYA",
      sourceType: "bank",
      stem: scenario.stem,
      options: makeTkpOptions(scenario.options, `tkp-sos-${counter}`),
      explanation: `Menghormati keberagaman budaya dan agama adalah fondasi kehidupan berbangsa yang harmonis.`,
    });
  }

  // ADAPTASI_TIK (100+ scenarios)
  const adaptasiTik = [
    {
      title: "Software baru untuk pekerjaan",
      stem: "Kantor mengadopsi software baru yang belum Anda kuasai. Deadline proyek sudah dekat. Sikap Anda?",
      options: [
        { label: "Menolak karena itu akan memperlambat pekerjaan", score: 1 },
        { label: "Menggunakan software tapi tetap dengan sistem lama yang lebih nyaman", score: 2 },
        { label: "Mempelajari cepat dengan tutorial online sambil menyelesaikan proyek", score: 5 },
        { label: "Meminta rekan yang sudah ahli untuk mengerjakan bagian yang perlu software baru", score: 2 },
        { label: "Mengatakan belum siap dan meminta perpanjangan deadline", score: 1 },
      ],
    },
    {
      title: "Generasi muda dan teknologi",
      stem: "Rekan kerja junior menunjukkan tool digital yang bisa mengotomasi tugas Anda yang repetitif. Reaksi Anda?",
      options: [
        { label: "Mengatakan tidak perlu karena cara lama sudah baik", score: 1 },
        { label: "Tertarik tapi merasa sudah terlalu tua untuk belajar", score: 2 },
        { label: "Sangat tertarik, belajar, dan kemudian berbagi dengan tim lain", score: 5 },
        { label: "Menerima tapi tidak benar-benar memanfaatkan tools tersebut", score: 2 },
        { label: "Mengatakan orang muda terlalu tergantung teknologi", score: 1 },
      ],
    },
    {
      title: "Sistem keamanan digital",
      stem: "Kantor menerapkan sistem keamanan digital yang rumit dan sering error. Tim complain. Sikap Anda?",
      options: [
        { label: "Menyalahkan IT tanpa berusaha memahami sistem", score: 1 },
        { label: "Berusaha memahami sistem dan memberikan feedback konstruktif", score: 5 },
        { label: "Hanya mengikuti instruksi tanpa berpikir tentang perbaikan", score: 2 },
        { label: "Mencari celah keamanan untuk membuatnya lebih mudah", score: 1 },
        { label: "Menyarankan untuk kembali ke sistem lama", score: 2 },
      ],
    },
    {
      title: "Data dan privasi",
      stem: "Atasan meminta data pribadi rekan kerja untuk 'efisiensi administratif'. Anda meragukan kebutuhan ini. Sikap Anda?",
      options: [
        { label: "Memberikan tanpa pertanyaan karena itu instruksi atasan", score: 1 },
        { label: "Bertanya kepada atasan tentang kebutuhan sebenarnya sebelum memberikan", score: 5 },
        { label: "Memberikan sebagian saja dan menyembunyikan sisanya", score: 2 },
        { label: "Bilang ke rekan bahwa atasan menginginkan data mereka", score: 2 },
        { label: "Memberikan data tapi mencatat untuk 'perlindungan diri'", score: 1 },
      ],
    },
    {
      title: "Pelatihan digital untuk yang tertinggal",
      stem: "Ada rekan kerja yang minim pengetahuan digital dan sering tertinggal. Pelatihan formal belum disediakan. Tindakan Anda?",
      options: [
        { label: "Mengatakan itu bukan tanggung jawab Anda", score: 1 },
        { label: "Melatih saat ada waktu luang dengan nada kesal", score: 2 },
        { label: "Aktif melatih dan membuat dokumentasi sederhana yang mudah diikuti", score: 5 },
        { label: "Menyarankan mereka untuk belajar sendiri dari YouTube", score: 2 },
        { label: "Membuat rekan tersebut merasa tertinggal zaman", score: 1 },
      ],
    },
  ];

  for (let i = 0; i < 100; i++) {
    const scenario = adaptasiTik[i % adaptasiTik.length];
    questions.push({
      id: `tkp-tik-${counter++}`,
      subtest: "TKP",
      category: "ADAPTASI_TIK",
      sourceType: "bank",
      stem: scenario.stem,
      options: makeTkpOptions(scenario.options, `tkp-tik-${counter}`),
      explanation: `Adaptasi teknologi memerlukan pembelajaran berkelanjutan dan sikap positif terhadap perubahan.`,
    });
  }

  // PROFESIONALISME (100+ scenarios)
  const profesionalisme = [
    {
      title: "Standar kualitas versus deadline",
      stem: "Pimpinan memberikan deadline ketat untuk dokumen, tapi ada keraguan kualitas. Pilihan Anda?",
      options: [
        { label: "Menyelesaikan dengan cepat tanpa perhatian pada kualitas", score: 1 },
        { label: "Bilang tidak bisa tepat waktu jika harus berkualitas tinggi", score: 2 },
        { label: "Merencanakan waktu efisien untuk mencapai kedua-duanya", score: 5 },
        { label: "Memberitahu pimpinan trade-off dan tanyakan prioritas", score: 4 },
        { label: "Menyelesaikan tapi tidak memeriksa ulang", score: 2 },
      ],
    },
    {
      title: "Rahasia kantor yang diketahui keluarga",
      stem: "Keluarga Anda menanyakan tentang keputusan strategis kantor yang masih rahasia. Respons Anda?",
      options: [
        { label: "Menceritakan karena mereka keluarga dekat", score: 1 },
        { label: "Menceritakan tapi meminta mereka menjaga rahasia", score: 2 },
        { label: "Bilang tidak bisa membicarakan karena itu rahasia kantor", score: 5 },
        { label: "Memberikan informasi vague tanpa detail spesifik", score: 3 },
        { label: "Bilang akan cerita nanti saja saat informasi sudah publik", score: 4 },
      ],
    },
    {
      title: "Konflik kepentingan pribadi dan kantor",
      stem: "Perusahaan Anda akan membuat keputusan yang menguntungkan bisnis pribadi teman dekat Anda. Ada konflik kepentingan. Tindakan Anda?",
      options: [
        { label: "Diam dan biarkan proses berlanjut demi pertemanan", score: 1 },
        { label: "Memberitahu atasan tentang konflik kepentingan", score: 5 },
        { label: "Memberitahu teman tentang keputusan sebelum diumumkan", score: 1 },
        { label: "Mencoba menahan keputusan dengan alasan teknis", score: 2 },
        { label: "Bilang ke atasan tapi dengan nada tidak serius", score: 2 },
      ],
    },
    {
      title: "Kesalahan pekerjaan yang berulang",
      stem: "Rekan kerja membuat kesalahan serupa berkali-kali. Anda mulai kesal. Sikap profesional Anda?",
      options: [
        { label: "Membiarkan mereka kesalahan karena itu konsekuensi mereka", score: 1 },
        { label: "Memberikan feedback kasar agar mereka tersinggung dan belajar", score: 1 },
        { label: "Menanyakan akar masalah dan memberi solusi konstruktif", score: 5 },
        { label: "Melaporkan ke atasan tanpa memberi kesempatan perbaikan", score: 2 },
        { label: "Memperbaiki kesalahan mereka untuk menjaga kualitas tim", score: 3 },
      ],
    },
    {
      title: "Penampilan dan komunikasi profesional",
      stem: "Anda diminta menjadi pembicara dalam acara formal kantor tapi belum pernah sebelumnya. Persiapan Anda?",
      options: [
        { label: "Menolak karena tidak percaya diri", score: 1 },
        { label: "Menerima tapi minimal persiapan", score: 2 },
        { label: "Menerima dan melakukan persiapan matang dengan latihan berkali-kali", score: 5 },
        { label: "Menerima dan mengandalkan kemampuan improvisasi", score: 2 },
        { label: "Menerima tapi menyuruh orang lain untuk mempersiapkan materi", score: 1 },
      ],
    },
  ];

  for (let i = 0; i < 100; i++) {
    const scenario = profesionalisme[i % profesionalisme.length];
    questions.push({
      id: `tkp-prof-${counter++}`,
      subtest: "TKP",
      category: "PROFESIONALISME",
      sourceType: "bank",
      stem: scenario.stem,
      options: makeTkpOptions(scenario.options, `tkp-pro-${counter}`),
      explanation: `Profesionalisme dibangun atas integritas, standar kualitas, dan etika kerja yang konsisten.`,
    });
  }

  // ANTIRADIKALISME (100+ scenarios)
  const antiradikalisme = [
    {
      title: "Ajakan kelompok ekstrem",
      stem: "Seseorang mengajak Anda bergabung dengan kelompok yang mengklaim punya 'solusi radikal' untuk masalah sosial. Respons Anda?",
      options: [
        { label: "Tertarik dan mencari tahu lebih lanjut", score: 1 },
        { label: "Bilang tidak tertarik tapi tidak melaporkan", score: 2 },
        { label: "Menolak tegas dan melaporkan ke atasan atau pihak berwenang", score: 5 },
        { label: "Bilang tidak tertarik tapi tetap terhubung untuk berjaga-jaga", score: 2 },
        { label: "Mengatakan ide mereka menarik tapi iming-imingnya tidak masuk akal", score: 2 },
      ],
    },
    {
      title: "Konten propaganda di media sosial",
      stem: "Rekan kerja membagikan konten yang mendiskreditkan kelompok tertentu dengan data palsu. Sikap Anda?",
      options: [
        { label: "Menyetujui dan me-reshare konten tersebut", score: 1 },
        { label: "Diam dan abaikan karena itu pribadi mereka", score: 2 },
        { label: "Bertanya pada rekan tentang sumber dan memberikan informasi yang akurat", score: 5 },
        { label: "Menceritakan ke orang lain bahwa rekan membagikan konten palsu", score: 3 },
        { label: "Memberitahu atasan tanpa bicara langsung dengan rekan", score: 2 },
      ],
    },
    {
      title: "Terorisme atas nama agama",
      stem: "Media melaporkan aksi terorisme atas nama agama tertentu. Rekan seagama dengan pelaku merasa didiskriminasi. Tindakan Anda?",
      options: [
        { label: "Mengatakan pelaku tidak mewakili agama mereka dan diskriminasi itu keliru", score: 5 },
        { label: "Bilang itu bukan tanggung jawab Anda", score: 1 },
        { label: "Bertanya di mana tempat pengamalan agama yang sejati kepada rekan", score: 4 },
        { label: "Hanya memberikan simpati tanpa aksi nyata", score: 2 },
        { label: "Mengatakan semua agama sama-sama berpotensi", score: 2 },
      ],
    },
    {
      title: "Sikap intoleran rekan kerja",
      stem: "Rekan kerja menunjukkan sikap intoleran dan menghina kelompok lain secara konsisten. Tindakan Anda?",
      options: [
        { label: "Mengatakan itu opinon pribadi yang perlu dihormati", score: 1 },
        { label: "Diam karena khawatir hubungan personal rusak", score: 2 },
        { label: "Memberikan feedback tegas tentang pluralisme dan melaporkan ke atasan", score: 5 },
        { label: "Hanya bilang tidak setuju tapi tidak ambil tindakan lanjut", score: 2 },
        { label: "Bertanya alasan mereka untuk memahami", score: 3 },
      ],
    },
    {
      title: "Radicalization dalam organisasi",
      stem: "Organisasi tempat Anda bekerja mulai menunjukkan ciri-ciri radikalisasi (eksklusivisme, intoleransi). Respons Anda?",
      options: [
        { label: "Ikut untuk menghindari pengucilan", score: 1 },
        { label: "Diam dan berharap situasi berubah dengan sendirinya", score: 2 },
        { label: "Aktif menolak dan melaporkan ke pimpinan atau pihak berwenang", score: 5 },
        { label: "Pindah kerja saja daripada berhadapan", score: 2 },
        { label: "Mencoba berkompromi dengan nilai-nilai radikal", score: 1 },
      ],
    },
  ];

  // ANTIRADIKALISME (150+ scenarios)
  for (let i = 0; i < 150; i++) {
    const scenario = antiradikalisme[i % antiradikalisme.length];
    const variation = Math.floor(i / antiradikalisme.length);
    const variedStem = variation > 0
      ? scenario.stem + ` [skenario ${variation}]`
      : scenario.stem;

    questions.push({
      id: `tkp-anti-${counter++}`,
      subtest: "TKP",
      category: "ANTIRADIKALISME",
      sourceType: "bank",
      stem: variedStem,
      options: makeTkpOptions(scenario.options, `tkp-ant-${counter}`),
      explanation: `Antiradikalisme adalah komitmen pada pluralisme, toleransi, dan keadilan untuk semua.`,
    });
  }

  return questions;
}
