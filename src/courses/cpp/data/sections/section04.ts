import type { LessonContent, SectionModule } from '../../../types'

/** Section 4: loops (repetition). */
const content: Record<string, LessonContent> = {
  '4.1': {
    summary:
      'for mengulang perintah sebanyak jumlah yang sudah pasti. Isinya tiga bagian: mulai dari berapa, ulang selama apa, dan naik berapa.',
    keywords: ['for', 'loop', 'pengulangan', 'i++'],
    parts: [
      {
        part: 'int i = 1',
        role: 'Nilai awal penghitung; dijalankan sekali sebelum loop mulai.',
      },
      {
        part: 'i <= 5',
        role: 'Syarat lanjut; selama benar, blok diulang. Begitu salah, loop berhenti.',
      },
      {
        part: 'i++',
        role: 'Dijalankan di akhir tiap putaran; menaikkan i satu supaya loop tidak jalan selamanya.',
      },
    ],
    examples: [
      {
        title: 'Mencetak angka 1 sampai 5, lalu mencetak Halo tiga kali.',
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
            code: '    for (int i = 1; i <= 5; i++) {',
            note: 'Mulai i = 1, ulang selama i <= 5, dan i++ menaikkan i satu tiap putaran.',
          },
          {
            code: '        std::cout << i << "\\n";',
            note: 'Cetak angka putaran sekarang, hasilnya 1 sampai 5.',
          },
          {
            code: '    }',
            note: 'Penutup blok for; setelah i jadi 6 syaratnya salah dan loop berhenti.',
          },
          {
            code: '    for (int i = 0; i < 3; i++) {',
            note: 'Versi mulai dari 0; ulang selama i < 3.',
          },
          {
            code: '        std::cout << "Halo\\n";',
            note: 'Karena ulang 3 kali, Halo tampil 3 baris.',
          },
          {
            code: '    }',
            note: 'Penutup blok for kedua.',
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
        output: '1\n2\n3\n4\n5\nHalo\nHalo\nHalo',
      },
    ],
    walkthrough: {
      paragraphs: [
        'for dipakai kalau jumlah pengulangannya sudah diketahui, misalnya "cetak angka 1 sampai 5". Semua yang dibutuhkan ada dalam satu baris: nilai awal, syarat lanjut, dan perubahan tiap putaran.',
        'Urutan jalannya selalu sama. Pertama int i = 1 dijalankan sekali. Lalu syarat i <= 5 dicek: kalau benar, isi blok dijalankan, lalu i++ menaikkan i, lalu syarat dicek lagi. Begitu syaratnya salah, loop berhenti dan program lanjut ke baris setelah kurung tutup.',
        'Karena itu perhatikan tanda pembandingnya. i <= 5 berhenti setelah i = 5 dicetak (lima putaran), sedangkan i < 5 berhenti sebelum 5 (empat putaran). Beda satu karakter, beda satu baris keluaran.',
        'Loop kedua pada contoh mulai dari 0 karena kebiasaan penting di C++: indeks array dan penghitung biasanya mulai dari 0. Dengan i < 3, nilainya 0, 1, 2 sehingga Halo tercetak tiga kali.',
      ],
      trace: [
        {
          line: 'int i = 1',
          detail: 'Dijalankan sekali di awal; sekarang i berisi 1.',
        },
        {
          line: 'i <= 5 → benar',
          detail: 'Isi blok jalan: 1 tercetak, lalu i++ membuat i = 2.',
        },
        {
          line: 'i = 3 → 4 → 5',
          detail: 'Pola yang sama berulang; 3, 4, 5 tercetak satu per baris.',
        },
        {
          line: 'i = 6, syarat salah',
          detail:
            '6 <= 5 salah, jadi blok dilewati dan loop selesai. Total 5 baris angka.',
        },
        {
          line: 'for (int i = 0; i < 3; i++)',
          detail: 'Nilai i: 0, 1, 2. Tiga putaran, jadi Halo tampil 3 baris.',
        },
      ],
    },
    practice: [
      {
        title: 'Hitung mundur lalu meledak',
        goal: 'Bikin program yang mencetak angka 5 sampai 1, lalu kata "Meledak!".',
        steps: [
          'Buat file bernama hitung_mundur.cpp.',
          'Tulis for (int i = 5; i >= 1; i--) untuk mencetak i tiap baris.',
          'Setelah loop selesai, cetak "Meledak!" di luar blok for.',
          'Compile dan jalankan, cek urutannya benar.',
        ],
        expect: '5\n4\n3\n2\n1\nMeledak!',
        extra:
          'cetak juga total semua angka (15) dengan variabel total yang ditambah di dalam loop.',
      },
    ],
    cautions: [
      'Lupa i++ bikin loop jalan tanpa henti; variabel i harus berubah di tiap putaran.',
      'Syarat pakai < atau <= harus konsisten: i <= 5 menghasilkan 5 putaran, i < 5 hanya 4.',
    ],
  },

  '4.2': {
    summary:
      'while mengulang selama syaratnya masih benar, dan syarat dicek sebelum tiap putaran. do-while menjalankan blok dulu sekali, baru mengecek syaratnya.',
    keywords: ['while', 'do-while', 'pengulangan', 'penghitung'],
    parts: [
      {
        part: 'while (syarat)',
        role: 'Cek syarat dulu; kalau benar, blok diulang, kalau salah, tidak jalan sama sekali.',
      },
      {
        part: 'hitung++',
        role: 'Wajib ada di dalam while supaya suatu saat syaratnya jadi salah dan loop berhenti.',
      },
      {
        part: 'do { ... } while (syarat);',
        role: 'Blok dijalankan dulu minimal sekali, baru syarat dicek di akhir.',
      },
    ],
    examples: [
      {
        title: 'while mencetak 1 sampai 3, lalu do-while yang tetap jalan sekali.',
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
            code: '    int hitung = 1;',
            note: 'Nilai awal penghitung.',
          },
          {
            code: '    while (hitung <= 3) {',
            note: 'Cek syarat dulu; selama benar, blok diulang.',
          },
          {
            code: '        std::cout << hitung << "\\n";',
            note: 'Cetak angka sekarang, hasilnya 1, 2, 3.',
          },
          {
            code: '        hitung++;',
            note: 'Wajib naik supaya suatu saat syarat jadi salah.',
          },
          {
            code: '    }',
            note: 'Setelah loop selesai, hitung bernilai 4.',
          },
          {
            code: '    do {',
            note: 'Blok di do dijalankan dulu sebelum syarat dicek.',
          },
          {
            code: '        std::cout << "Sekali\\n";',
            note: 'Tetap tampil sekali walau syaratnya sudah salah.',
          },
          {
            code: '    } while (hitung < 3);',
            note: 'Syarat dicek di akhir dan wajib diakhiri titik koma.',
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
        output: '1\n2\n3\nSekali',
      },
    ],
    walkthrough: {
      paragraphs: [
        'while dipakai kalau jumlah pengulangannya belum pasti, dan bergantung pada kondisi yang berubah. Bedanya dengan for: tidak ada nilai awal dan kenaikan yang otomatis; kamu menyiapkannya sendiri di sekitar blok.',
        'Syarat dicek sebelum blok dijalankan. Kalau syaratnya sudah salah sejak awal, blok while tidak pernah jalan sama sekali, sehingga hitung di dalamnya tidak pernah naik dan loop tidak berhenti.',
        'do-while membalik urutannya: blok dijalankan dulu, syarat dicek di akhir. Artinya isi blok pasti jalan minimal satu kali, walaupun syaratnya sudah salah. Cocok untuk menu yang harus tampil dulu sebelum pengguna memilih keluar.',
        'Penulisan do-while wajib diakhiri titik koma setelah while (syarat);. Titik koma ini sering terlupa karena bentuk while biasa tidak memakainya, dan akibatnya compiler mengeluh dengan pesan yang membingungkan.',
      ],
      trace: [
        {
          line: 'hitung = 1',
          detail:
            'Nilai awal disiapkan sebelum while, karena while tidak membuatnya sendiri.',
        },
        {
          line: 'while (hitung <= 3)',
          detail: '1 <= 3 benar → cetak 1, lalu hitung++ jadi 2.',
        },
        {
          line: 'hitung = 4',
          detail:
            '4 <= 3 salah, jadi blok while berhenti. hitung tetap 4 saat keluar dari loop.',
        },
        {
          line: 'do { ... } while (hitung < 3);',
          detail:
            'Blok dijalankan dulu, jadi Sekali tercetak meskipun 4 < 3 salah.',
        },
      ],
    },
    practice: [
      {
        title: 'Tebak angka dengan while',
        goal: 'Bikin program yang menaikkan angka sampai mencapai 100, lalu menampilkan berapa putaran yang dibutuhkan.',
        steps: [
          'Buat file bernama naik_terus.cpp.',
          'Buat int angka = 1; dan int putaran = 0;',
          'Tulis while (angka < 100) yang mengisi angka = angka + 5; dan putaran++;',
          'Setelah loop, tampilkan angka dan putaran.',
        ],
        expect: 'Angka: 101\nPutaran: 20',
        extra:
          'ganti do-while dengan syarat yang sudah salah sejak awal, lalu buktikan bloknya tetap jalan sekali.',
      },
    ],
    cautions: [
      'while tanpa perubahan variabel di dalamnya jadi loop tanpa akhir; pastikan ada hitung++.',
      'do-while wajib diakhiri titik koma setelah while (syarat);',
    ],
  },

  '4.3': {
    summary:
      'break langsung menghentikan loop, sedangkan continue melompati sisa blok dan lanjut ke putaran berikutnya. Keduanya berguna untuk melewati data yang tidak perlu.',
    keywords: ['break', 'continue', 'lompat', 'lewati'],
    parts: [
      {
        part: 'break;',
        role: 'Menghentikan seluruh loop saat itu juga; sisa putaran tidak dijalankan.',
      },
      {
        part: 'continue;',
        role: 'Melewati sisa blok di putaran ini, lalu langsung lanjut ke putaran berikutnya.',
      },
    ],
    examples: [
      {
        title: 'Loop pertama berhenti di angka 3, loop kedua melewati angka 3.',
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
            code: '    for (int i = 1; i <= 5; i++) {',
            note: 'Loop pertama untuk contoh break.',
          },
          {
            code: '        if (i == 3) break;',
            note: 'Saat i bernilai 3, break langsung menghentikan seluruh loop.',
          },
          {
            code: '        std::cout << i << "\\n";',
            note: 'Yang tampil hanya 1 dan 2 karena loop berhenti di i = 3.',
          },
          {
            code: '    }',
            note: 'Penutup loop pertama.',
          },
          {
            code: '    for (int i = 1; i <= 5; i++) {',
            note: 'Loop kedua untuk contoh continue.',
          },
          {
            code: '        if (i == 3) continue;',
            note: 'continue melompati sisa blok dan lanjut ke putaran berikutnya.',
          },
          {
            code: '        std::cout << i << "\\n";',
            note: 'Angka 3 dilewati, jadi yang tampil 1, 2, 4, 5.',
          },
          {
            code: '    }',
            note: 'Penutup loop kedua.',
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
        output: '1\n2\n1\n2\n4\n5',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Kadang pengulangan tidak perlu diselesaikan penuh. break menghentikan loop saat itu juga, sedangkan continue melompati sisa blok pada putaran ini lalu lanjut ke putaran berikutnya.',
        'Perbedaan itu terlihat jelas kalau dibandingkan. Dengan break, angka setelah titik berhenti tidak akan pernah tercetak. Dengan continue, hanya angka itu yang dilewati; angka sesudahnya tetap diproses.',
        'Di dalam for, continue langsung menuju i++. Di dalam while, continue melompat ke pengecekan syarat tanpa menaikkan penghitung, sehingga kalau tidak hati-hati loop bisa berputar selamanya.',
        'break hanya menghentikan loop terdekat. Kalau ada loop di dalam loop, break di loop dalam tidak menyentuh loop luar, jadi loop luar tetap berjalan seperti biasa.',
      ],
      trace: [
        { line: 'i = 1 → if (i == 3) tidak cocok', detail: '1 dicetak.' },
        { line: 'i = 2 → dicetak', detail: 'Putaran kedua selesai normal.' },
        {
          line: 'i = 3 → break',
          detail:
            'break menghentikan seluruh loop, jadi 3, 4, dan 5 tidak pernah dicetak.',
        },
        {
          line: 'loop kedua: i = 3 → continue',
          detail:
            'Sisa blok (cout) dilewati, jadi 3 tidak tercetak; i++ tetap jalan sehingga loop lanjut ke 4.',
        },
        {
          line: 'i = 4, 5',
          detail: 'Dua angka terakhir dicetak, sehingga hasilnya 1 2 4 5.',
        },
      ],
    },
    practice: [
      {
        title: 'Cetak angka ganjil saja',
        goal: 'Bikin program yang mencetak angka 1 sampai 10 tapi melewati semua angka genap.',
        steps: [
          'Buat file bernama ganjil.cpp.',
          'Tulis for dari 1 sampai 10.',
          'Di dalam loop, kalau i % 2 == 0 pakai continue.',
          'Cetak i setelah syarat itu, lalu jalankan.',
        ],
        expect: '1\n3\n5\n7\n9',
        extra:
          'tambah loop kedua yang berhenti (break) begitu i lebih dari 7, lalu bandingkan hasilnya.',
      },
    ],
    cautions: [
      'continue di dalam while tanpa menaikkan penghitung bisa bikin loop tanpa akhir.',
      'break hanya menghentikan loop terdekat; kalau ada loop di dalam loop, loop luar tetap jalan.',
    ],
  },

  '4.4': {
    summary:
      'Loop bisa ditaruh di dalam loop lain (nested). Loop luar mengatur baris dan loop dalam mengatur isi tiap baris.',
    keywords: ['nested', 'loop bersarang', 'pola', 'baris kolom'],
    parts: [
      {
        part: 'for (int baris = 1; ...)',
        role: 'Loop luar; satu putaran berarti satu baris baru.',
      },
      {
        part: 'for (int kolom = 1; ...)',
        role: 'Loop dalam; dijalankan penuh untuk setiap putaran loop luar.',
      },
      {
        part: 'std::cout << "\\n";',
        role: 'Ditaruh setelah loop dalam selesai, untuk pindah ke baris berikutnya.',
      },
    ],
    examples: [
      {
        title: 'Menggambar kotak bintang 3 baris x 4 kolom.',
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
            code: '    for (int baris = 1; baris <= 3; baris++) {',
            note: 'Loop luar jalan 3 kali; satu putaran berarti satu baris.',
          },
          {
            code: '        for (int kolom = 1; kolom <= 4; kolom++) {',
            note: 'Loop dalam jalan 4 kali untuk setiap baris.',
          },
          {
            code: '            std::cout << "*";',
            note: 'Cetak satu bintang tanpa pindah baris.',
          },
          {
            code: '        }',
            note: 'Penutup loop dalam.',
          },
          {
            code: '        std::cout << "\\n";',
            note: 'Setelah 4 bintang, pindah baris untuk baris berikutnya.',
          },
          {
            code: '    }',
            note: 'Penutup loop luar.',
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
        output: '****\n****\n****',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Loop bersarang berarti loop di dalam loop. Yang di luar mengatur baris, yang di dalam mengatur isi tiap baris. Untuk setiap satu putaran loop luar, loop dalam dijalankan penuh dari awal sampai akhir.',
        'Hitungannya berlipat, bukan bertambah: 3 putaran luar dikali 4 putaran dalam menghasilkan 12 kali pencetakan bintang. Ini alasan loop bersarang cepat membebani komputer kalau jumlahnya besar.',
        'Pindah baris (std::cout << "\\n";) harus ditaruh setelah loop dalam selesai, tapi masih di dalam loop luar. Kalau ditaruh di dalam loop dalam, setiap bintang akan berada di barisnya sendiri.',
        'Pakai nama variabel berbeda untuk tiap loop, misalnya baris dan kolom. Memakai i di keduanya membuat loop dalam mengubah penghitung loop luar dan hasilnya jadi tidak sesuai harapan.',
      ],
      trace: [
        {
          line: 'baris = 1',
          detail:
            'Loop luar mulai. i baris bernilai 1, artinya kita mengerjakan baris pertama.',
        },
        {
          line: 'kolom = 1..4',
          detail: 'Loop dalam mencetak empat bintang tanpa pindah baris: ****.',
        },
        {
          line: 'std::cout << "\\n";',
          detail:
            'Setelah loop dalam selesai, kursor pindah ke baris berikutnya.',
        },
        {
          line: 'baris = 2, lalu 3',
          detail:
            'Langkah yang sama diulang, menghasilkan tiga baris berisi empat bintang.',
        },
      ],
    },
    practice: [
      {
        title: 'Segitiga bintang',
        goal: 'Bikin program yang mencetak segitiga bintang: baris 1 satu bintang, baris 2 dua bintang, sampai baris 5.',
        steps: [
          'Buat file bernama segitiga.cpp.',
          'Loop luar dari 1 sampai 5 untuk jumlah baris.',
          'Loop dalam dari 1 sampai baris (bukan angka tetap) untuk mencetak bintang.',
          'Cetak "\\n" setelah loop dalam selesai, lalu jalankan.',
        ],
        expect: '*\n**\n***\n****\n*****',
        extra:
          'balik jadi segitiga terbalik dengan membuat loop dalam mulai dari 5 turun sampai baris.',
      },
    ],
    cautions: [
      'Jangan pakai nama variabel sama (keduanya i) di loop luar dan dalam; program jadi bingung.',
      'Pindah baris (\\n) ditulis di luar loop dalam, bukan di dalam; kalau di dalam, tiap bintang jadi baris sendiri.',
    ],
  },
}

export const section: SectionModule = {
  id: 4,
  title: 'Loop (Pengulangan)',
  summary: 'Mengulang perintah berkali-kali dengan for, while, dan do-while.',
  lessons: [
    {
      id: '4.1',
      slug: '4-1-for',
      title: 'Loop for',
      keywords: ['for', 'loop', 'pengulangan'],
    },
    {
      id: '4.2',
      slug: '4-2-while-do-while',
      title: 'Loop while & do-while',
      keywords: ['while', 'do-while'],
    },
    {
      id: '4.3',
      slug: '4-3-break-continue',
      title: 'break & continue',
      keywords: ['break', 'continue'],
    },
    {
      id: '4.4',
      slug: '4-4-loop-bersarang',
      title: 'Loop Bersarang (Nested)',
      keywords: ['nested', 'loop bersarang', 'pola'],
    },
  ],
  content,
}
