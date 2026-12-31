import type { LessonContent, SectionModule } from '../../../types'

/** Section 3: branching. */
const content: Record<string, LessonContent> = {
  '3.1': {
    summary:
      'Perbandingan menghasilkan nilai benar (true) atau salah (false). Hasil inilah yang dipakai program untuk memilih jalur.',
    keywords: ['perbandingan', 'operator', 'boolean', 'sama dengan'],
    parts: [
      {
        part: '==',
        role: 'Cek apakah dua nilai sama persis. Jangan tertukar dengan = yang artinya mengisi.',
      },
      {
        part: '!=',
        role: 'Cek apakah dua nilai berbeda.',
      },
      {
        part: '> < >= <=',
        role: 'Bandingkan besar-kecil: lebih dari, kurang dari, minimal, maksimal.',
      },
    ],
    examples: [
      {
        title: 'Mencetak hasil empat perbandingan: 1 artinya benar, 0 artinya salah.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int umur = 20;',
            note: 'Simpan angka 20 di variabel umur.',
          },
          {
            code: '    std::cout << (umur == 20) << "\\n";',
            note: 'Cek apakah umur sama dengan 20; karena benar, hasilnya 1.',
          },
          {
            code: '    std::cout << (umur != 20) << "\\n";',
            note: 'Cek apakah umur tidak sama dengan 20; karena salah, hasilnya 0.',
          },
          {
            code: '    std::cout << (umur > 18) << "\\n";',
            note: 'Cek apakah umur lebih dari 18; hasilnya 1.',
          },
          {
            code: '    std::cout << (umur <= 20) << "\\n";',
            note: 'Cek apakah umur kurang dari atau sama dengan 20; hasilnya 1.',
          },
          {
            code: '    return 0;',
            note: 'Program selesai dengan aman.',
          },
          {
            code: '}',
            note: 'Penutup blok main.',
          },
        ],
        output: '1\n0\n1\n1',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Perbandingan adalah pertanyaan yang jawabannya hanya dua: benar atau salah. C++ menyimpan jawaban itu sebagai tipe bool, dan saat dicetak dengan std::cout tampil sebagai 1 (benar) atau 0 (salah).',
        'Operator = untuk mengisi, sedangkan == untuk membandingkan. Karena keduanya mirip, salah tulis sering lolos dari mata: umur = 20 akan mengisi 20, bukan memeriksa. Compiler biasanya memberi peringatan, tapi program tetap bisa jalan dengan hasil yang salah.',
        'Tanda kurung di sekitar perbandingan bukan wajib, tapi sangat membantu. std::cout << umur > 18 dibaca compiler sebagai (std::cout << umur) > 18, sehingga yang tercetak angkanya lalu dibandingkan, bukan hasil perbandingannya.',
        'Hasil perbandingan bisa disimpan di variabel bool lalu dipakai belakangan. Ini berguna kalau syarat yang sama dipakai di beberapa tempat, supaya tidak menulis ulang perbandingannya.',
      ],
      trace: [
        { line: 'int umur = 20;', detail: 'umur berisi 20.' },
        {
          line: 'umur == 20',
          detail: '20 sama dengan 20 → benar → tercetak 1.',
        },
        {
          line: 'umur != 20',
          detail: '20 tidak sama dengan 20 → salah → tercetak 0.',
        },
        {
          line: 'umur > 18',
          detail: '20 lebih besar dari 18 → benar → tercetak 1.',
        },
        {
          line: 'umur <= 20',
          detail: '20 kurang dari atau sama dengan 20 → benar → tercetak 1.',
        },
      ],
    },
    practice: [
      {
        title: 'Uji bilangan genap',
        goal: 'Bikin program yang mengecek apakah sebuah angka habis dibagi 2.',
        steps: [
          'Buat file bernama cek_genap.cpp.',
          'Buat int angka = 14;',
          'Cetak (angka % 2 == 0) dengan std::cout.',
          'Ganti angka jadi 15, compile ulang, dan lihat hasilnya berubah.',
        ],
        expect: '1',
        extra:
          'coba juga cetak (angka > 10), (angka != 0), dan (angka <= 100) di baris terpisah.',
      },
    ],
    cautions: [
      'Menulis = (satu sama dengan) berarti mengisi, bukan membandingkan; salah ini bikin logika kacau.',
      'Tanda kurung di sekitar perbandingan penting: std::cout << (umur > 18) lebih aman dibaca.',
    ],
  },

  '3.2': {
    summary:
      'Dua kondisi bisa digabung dengan && (DAN) dan || (ATAU). Operator BUKAN (!) membalik hasilnya jadi true atau false.',
    keywords: ['and', 'or', 'not', 'logika', 'kondisi ganda'],
    parts: [
      {
        part: '&&',
        role: 'DAN: hasilnya benar hanya kalau kedua sisi sama-sama benar.',
      },
      {
        part: '||',
        role: 'ATAU: hasilnya benar kalau cukup salah satu sisi benar.',
      },
      {
        part: '!',
        role: 'BUKAN: membalik nilai; true jadi false, false jadi true.',
      },
    ],
    examples: [
      {
        title: 'Menggabungkan dua kondisi: umur cukup dan punya tiket.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int umur = 20;',
            note: 'Simpan umur 20 di variabel umur.',
          },
          {
            code: '    bool punya_tiket = true;',
            note: 'Variabel bool bernilai benar (punya tiket).',
          },
          {
            code: '    std::cout << (umur >= 18 && punya_tiket) << "\\n";',
            note: '&& butuh dua-duanya benar; di sini keduanya benar, jadi hasilnya 1.',
          },
          {
            code: '    std::cout << (umur < 18 || punya_tiket) << "\\n";',
            note: '|| cukup salah satu benar; punya_tiket benar, jadi hasilnya 1.',
          },
          {
            code: '    std::cout << (!punya_tiket) << "\\n";',
            note: '! membalik nilai; punya_tiket true jadi hasilnya 0.',
          },
          {
            code: '    return 0;',
            note: 'Program selesai dengan aman.',
          },
          {
            code: '}',
            note: 'Penutup blok main.',
          },
        ],
        output: '1\n1\n0',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Satu kondisi saja sering tidak cukup. "Boleh masuk kalau umur minimal 18 dan punya tiket" butuh dua syarat sekaligus. Untuk itu ada && (DAN), || (ATAU), dan ! (BUKAN).',
        '&& hanya benar kalau kedua sisinya benar. Kalau satu saja salah, hasilnya salah. || cukup salah satu benar untuk menghasilkan benar. ! hanya membalik satu nilai: benar jadi salah, salah jadi benar.',
        'Urutan pemeriksaannya dari kiri ke kanan dan berhenti lebih awal. Pada a && b, kalau a salah, b tidak perlu diperiksa karena hasilnya sudah pasti salah. Pada a || b, kalau a benar, b dilewati. Ini disebut short-circuit, dan berguna untuk mencegah error seperti pembagian nol di sisi kanan.',
        'Jangan tertukar dengan & dan | tunggal. Keduanya operator lain (operasi bit), bukan penggabung kondisi, dan hasilnya tidak seperti yang kamu harapkan untuk true/false.',
      ],
      trace: [
        {
          line: 'umur = 20 ; punya_tiket = true',
          detail: 'Dua data yang akan diuji.',
        },
        {
          line: 'umur >= 18 && punya_tiket',
          detail: 'Kiri benar (20 >= 18), kanan benar → hasilnya 1.',
        },
        {
          line: 'umur < 18 || punya_tiket',
          detail:
            'Kiri salah, kanan benar → karena || cukup satu benar, hasilnya 1.',
        },
        {
          line: '!punya_tiket',
          detail: 'true dibalik jadi false → tercetak 0.',
        },
      ],
    },
    practice: [
      {
        title: 'Syarat masuk klub',
        goal: 'Bikin program yang mengecek syarat masuk: umur minimal 16 DAN punya kartu anggota.',
        steps: [
          'Buat file bernama syarat_klub.cpp.',
          'Buat int umur = 17; dan bool kartu = true;',
          'Cetak hasil (umur >= 16 && kartu).',
          'Ganti kartu jadi false, compile ulang, lalu lihat hasilnya.',
        ],
        expect: '1',
        extra:
          'tambah satu baris yang mengecek (umur < 16 || !kartu), lalu tebak dulu hasilnya sebelum dijalankan.',
      },
    ],
    cautions: [
      'Tanda & tunggal dan | tunggal adalah operasi lain; untuk kondisi selalu pakai && dan ||.',
      'Kondisi di kiri dan kanan harus berupa perbandingan utuh: umur >= 18 && kartu, bukan 18 <= umur && kartu.',
    ],
  },

  '3.3': {
    summary:
      'if menjalankan blok kode hanya kalau kondisinya benar. Kalau salah, program memeriksa else if berikutnya lalu berhenti di else.',
    keywords: ['if', 'else', 'percabangan', 'kondisi'],
    parts: [
      {
        part: 'if (syarat) { ... }',
        role: 'Blok ini jalan hanya kalau syaratnya benar.',
      },
      {
        part: 'else if (syarat) { ... }',
        role: 'Dicek hanya kalau syarat di atasnya salah; bisa ditulis berkali-kali.',
      },
      {
        part: 'else { ... }',
        role: 'Jalan kalau semua syarat di atasnya salah; jadi tidak perlu syarat lagi.',
      },
    ],
    examples: [
      {
        title: 'Menentukan nilai huruf dari angka: bagus, lulus, atau belum lulus.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int nilai = 75;',
            note: 'Simpan angka 75 untuk diuji.',
          },
          {
            code: '    if (nilai >= 80) {',
            note: 'Kalau nilai 80 ke atas, jalankan blok ini.',
          },
          {
            code: '        std::cout << "Bagus\\n";',
            note: 'Tampil hanya kalau syarat pertama benar.',
          },
          {
            code: '    } else if (nilai >= 60) {',
            note: 'Kalau syarat pertama salah, program mengecek syarat kedua ini.',
          },
          {
            code: '        std::cout << "Lulus\\n";',
            note: 'Untuk nilai 75, baris inilah yang tampil.',
          },
          {
            code: '    } else {',
            note: 'Kalau semua syarat di atas salah, blok ini yang jalan.',
          },
          {
            code: '        std::cout << "Belum lulus\\n";',
            note: 'Tampil untuk nilai di bawah 60.',
          },
          {
            code: '    }',
            note: 'Penutup blok if.',
          },
          {
            code: '    return 0;',
            note: 'Program selesai dengan aman.',
          },
          {
            code: '}',
            note: 'Penutup blok main.',
          },
        ],
        output: 'Lulus',
      },
    ],
    walkthrough: {
      paragraphs: [
        'if membuat program bisa memilih. Blok di dalam if hanya dijalankan kalau syaratnya benar; kalau salah, seluruh blok dilewati dan program lanjut ke baris setelahnya.',
        'Rantai else if dipakai untuk banyak kemungkinan yang saling meniadakan. Program memeriksa dari atas ke bawah dan berhenti di cabang pertama yang benar; sisanya tidak diperiksa lagi. else di ujung menangkap semua kemungkinan yang tidak cocok dengan syarat mana pun.',
        'Karena berhenti di yang pertama benar, urutan syarat menentukan hasil. Kalau nilai >= 60 ditaruh sebelum nilai >= 80, nilai 90 akan langsung masuk ke cabang 60 dan mencetak Lulus, padahal seharusnya Bagus.',
        'Jangan menaruh titik koma setelah if (syarat). Titik koma itu menutup pernyataan if dengan blok kosong, sehingga blok kurawal di bawahnya selalu dijalankan tanpa syarat.',
      ],
      trace: [
        { line: 'int nilai = 75;', detail: 'Nilai yang diuji adalah 75.' },
        {
          line: 'if (nilai >= 80)',
          detail: '75 >= 80 salah, jadi blok Bagus dilewati seluruhnya.',
        },
        {
          line: 'else if (nilai >= 60)',
          detail: '75 >= 60 benar, jadi blok ini dijalankan: Lulus tercetak.',
        },
        {
          line: 'else',
          detail:
            'Karena sudah ada cabang yang cocok, else tidak diperiksa sama sekali.',
        },
      ],
    },
    practice: [
      {
        title: 'Penentu harga tiket',
        goal: 'Bikin program yang menentukan harga tiket berdasarkan umur: di bawah 5 gratis, 5 sampai 17 sepuluh ribu, di atas 17 dua puluh ribu.',
        steps: [
          'Buat file bernama tiket.cpp.',
          'Buat int umur = 12;',
          'Tulis if / else if / else untuk tiga kelompok umur, isi tiap blok dengan std::cout harga.',
          'Jalankan, lalu coba ganti umur ke 4 dan 25 untuk memastikan tiap cabang jalan.',
        ],
        expect: 'Harga: 10000',
        extra:
          'tambah kelompok baru untuk umur di atas 60 dengan harga lima ribu.',
      },
    ],
    cautions: [
      'Urutan syarat penting: if (nilai >= 60) dulu lalu else if (nilai >= 80) bikin nilai 90 kena "lulus" duluan.',
      'Jangan tulis titik koma setelah if (syarat); itu langsung menutup if dan blok di bawahnya selalu jalan.',
    ],
  },

  '3.4': {
    summary:
      'switch memilih satu blok berdasarkan nilai yang cocok dengan case. Cocok untuk banyak pilihan dari satu variabel, misal menu angka 1 sampai 4.',
    keywords: ['switch', 'case', 'break', 'default', 'menu'],
    parts: [
      {
        part: 'switch (pilihan)',
        role: 'Program mencocokkan isi pilihan dengan tiap case di bawahnya.',
      },
      {
        part: 'case 1:',
        role: 'Blok yang jalan kalau isi pilihan sama dengan 1.',
      },
      {
        part: 'break;',
        role: 'Menghentikan switch; tanpa ini program lanjut ke case berikutnya.',
      },
      {
        part: 'default:',
        role: 'Blok cadangan kalau tidak ada case yang cocok.',
      },
    ],
    examples: [
      {
        title: 'Menu sederhana: mencetak nama pilihan dari nomor yang disimpan.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int pilihan = 2;',
            note: 'Pilihan yang mau diuji, misal nomor menu 2.',
          },
          {
            code: '    switch (pilihan) {',
            note: 'Program mencocokkan isi pilihan dengan tiap case di bawahnya.',
          },
          {
            code: '    case 1: std::cout << "Tambah\\n"; break;',
            note: 'Kalau pilihan 1: cetak Tambah, lalu break menghentikan switch.',
          },
          {
            code: '    case 2: std::cout << "Hapus\\n"; break;',
            note: 'Kalau pilihan 2: cetak Hapus, lalu break menghentikan switch.',
          },
          {
            code: '    default: std::cout << "Salah\\n"; break;',
            note: 'Blok cadangan kalau tidak ada case yang cocok.',
          },
          {
            code: '    }',
            note: 'Penutup blok switch.',
          },
          {
            code: '    return 0;',
            note: 'Program selesai dengan aman.',
          },
          {
            code: '}',
            note: 'Penutup blok main.',
          },
        ],
        output: 'Hapus',
      },
    ],
    walkthrough: {
      paragraphs: [
        'switch dipakai kalau yang dibandingkan adalah satu nilai dengan banyak kemungkinan pasti, misalnya nomor menu 1 sampai 4. Bentuknya lebih rapi daripada rantai else if yang panjang.',
        'Program mencocokkan nilai di dalam switch dengan tiap case dari atas ke bawah. Begitu ada yang cocok, semua perintah dari titik itu sampai break dijalankan, lalu switch selesai.',
        'break itu penting. Tanpa break, program tidak berhenti dan ikut menjalankan case berikutnya, lalu berikutnya lagi. Perilaku ini disebut fallthrough, dan biasanya jadi bug karena dua keluaran muncul sekaligus.',
        'default adalah cadangan untuk nilai yang tidak cocok dengan case mana pun. switch hanya bisa membandingkan nilai pasti (angka atau huruf), tidak bisa memakai rentang seperti nilai >= 60; untuk itu tetap pakai if.',
      ],
      trace: [
        { line: 'int pilihan = 2;', detail: 'Nilai yang akan dicocokkan.' },
        {
          line: 'switch (pilihan)',
          detail: 'Program mulai mencocokkan pilihan dengan case di bawahnya.',
        },
        {
          line: 'case 1: ...',
          detail: '2 tidak sama dengan 1, jadi blok ini dilewati.',
        },
        {
          line: 'case 2: std::cout << "Hapus\\n"; break;',
          detail:
            'Cocok, jadi Hapus dicetak. break menghentikan switch, jadi default tidak ikut dijalankan.',
        },
      ],
    },
    practice: [
      {
        title: 'Nama hari dari nomor',
        goal: 'Bikin program yang mengubah angka 1 sampai 3 jadi nama hari memakai switch.',
        steps: [
          'Buat file bernama hari.cpp.',
          'Buat int hari = 2;',
          'Tulis switch (hari) dengan case 1 Senin, case 2 Selasa, case 3 Rabu, dan default untuk angka lain.',
          'Jangan lupa break di tiap case, lalu jalankan.',
        ],
        expect: 'Selasa',
        extra:
          'coba hapus break di case 1 lalu jalankan lagi dengan hari = 1, lihat hasilnya jadi aneh.',
      },
    ],
    cautions: [
      'Lupa break bikin program tetap jalan ke case berikutnya (disebut fallthrough) dan mencetak dua hal.',
      'switch hanya bisa mencocokkan angka atau huruf, bukan rentang seperti nilai >= 60.',
    ],
  },
}

export const section: SectionModule = {
  id: 3,
  title: 'Percabangan',
  summary: 'Program bisa memilih jalan berbeda memakai if, else, dan switch.',
  lessons: [
    {
      id: '3.1',
      slug: '3-1-perbandingan',
      title: 'Perbandingan',
      keywords: ['perbandingan', 'operator', 'boolean'],
    },
    {
      id: '3.2',
      slug: '3-2-logika',
      title: 'Operasi Logika (&&, ||, !)',
      keywords: ['and', 'or', 'not', 'logika'],
    },
    {
      id: '3.3',
      slug: '3-3-if-else',
      title: 'if, else if, else',
      keywords: ['if', 'else', 'percabangan'],
    },
    {
      id: '3.4',
      slug: '3-4-switch',
      title: 'switch',
      keywords: ['switch', 'case', 'break', 'default'],
    },
  ],
  content,
}
