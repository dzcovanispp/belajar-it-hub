import type { LessonContent, SectionModule } from '../../../types'

/** Section 4: loops (repetition). */
const content: Record<string, LessonContent> = {
  '4.1': {
    summary:
      'for mengulang perintah sebanyak jumlah yang sudah pasti. Tiga bagiannya mengatur nilai awal, syarat lanjut, dan perubahan tiap putaran.',
    keywords: ['for', 'loop', 'pengulangan', 'i++'],
    parts: [
      {
        part: 'int i = 1',
        role: 'Nilai awal penghitung yang dijalankan sekali sebelum loop mulai. Seperti memilih angka pertama saat mulai berhitung.',
      },
      {
        part: 'i <= 5',
        role: 'Syarat lanjut, selama benar blok diulang dan berhenti begitu salah. Seperti berhenti berhitung setelah angka 5.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Kalau syarat langsung salah, blok tidak pernah jalan.',
          },
        ],
      },
      {
        part: 'i++',
        role: 'Dijalankan di akhir tiap putaran untuk menaikkan i satu. Tanpa ini loop bisa jalan tanpa henti.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Bisa ditulis i++ atau i = i + 1.',
          },
        ],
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
      'while mengulang selama syaratnya masih benar dan mengecek syarat sebelum tiap putaran. do-while menjalankan blok dulu sekali, baru mengecek syaratnya.',
    keywords: ['while', 'do-while', 'pengulangan', 'penghitung'],
    parts: [
      {
        part: 'while (syarat)',
        role: 'Cek syarat dulu sebelum masuk blok, mirip memeriksa tiket sebelum masuk wahana. Kalau syaratnya salah, blok tidak jalan sama sekali.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pastikan ada perintah yang mengubah syarat.',
          },
        ],
      },
      {
        part: 'hitung++',
        role: 'Wajib ada di dalam while supaya suatu saat syaratnya jadi salah. Seperti menghitung mundur supaya pertandingan berakhir.',
      },
      {
        part: 'do { ... } while (syarat);',
        role: 'Blok dijalankan dulu minimal sekali, baru syarat dicek di akhir. Seperti mencoba satu suapan dulu, baru memutuskan mau lanjut atau tidak.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Blok do-while pasti jalan sekali walau syaratnya salah.',
          },
        ],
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
        role: 'Menghentikan seluruh loop saat itu juga, sisa putaran tidak dijalankan. Seperti keluar dari antrean karena ada urusan mendesak.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Setelah break, program lanjut ke baris setelah loop.',
          },
        ],
      },
      {
        part: 'continue;',
        role: 'Melewati sisa blok di putaran ini lalu langsung lanjut ke putaran berikutnya. Seperti melewati satu soal lalu lanjut ke soal berikutnya.',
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
        role: 'Loop luar, satu putaran berarti satu baris baru. Seperti mengganti baris saat menulis di buku.',
      },
      {
        part: 'for (int kolom = 1; ...)',
        role: 'Loop dalam, dijalankan penuh untuk setiap putaran loop luar. Seperti mengisi semua kolom di satu baris sebelum pindah baris.',
      },
      {
        part: 'std::cout << "\\n";',
        role: 'Ditaruh setelah loop dalam selesai untuk pindah ke baris berikutnya. Seperti menekan Enter setelah satu baris selesai.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Baris ini harus di luar loop dalam.',
          },
        ],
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
