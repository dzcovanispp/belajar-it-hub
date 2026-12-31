import type { LessonContent, SectionModule } from '../../../types'

/** Section 4: repeating commands automatically (loops). */
const content: Record<string, LessonContent> = {
  '4.1': {
    summary:
      'for mengulang satu blok perintah untuk setiap nilai yang dihasilkan range(). range(3) memberi angka 0, 1, 2.',
    keywords: ['for', 'range', 'loop', 'perulangan'],
    parts: [
      {
        part: 'for i in range(3):',
        role: 'Ulangi blok di bawahnya; i berisi angka putaran sekarang.',
      },
      {
        part: 'range(3)',
        role: 'Menghasilkan 0, 1, 2; hitungan mulai dari 0 dan berhenti sebelum 3.',
      },
      {
        part: 'range(1, 4)',
        role: 'Menghasilkan 1, 2, 3: mulai dari angka pertama, berhenti sebelum angka kedua.',
      },
      {
        part: 'range(0, 10, 2)',
        role: 'Angka ketiga adalah langkah; ini menghasilkan 0, 2, 4, 6, 8.',
      },
      {
        part: 'range(3, 0, -1)',
        role: 'Langkah negatif membuat hitungan mundur: 3, 2, 1.',
      },
    ],
    examples: [
      {
        title: 'Mengulang print dengan for dan range(), termasuk langkah dan hitungan mundur.',
        codeLines: [
          {
            code: 'for i in range(3):',
            note: 'Ulangi blok di bawahnya untuk i = 0, 1, dan 2.',
          },
          {
            code: '    print(i)',
            note: 'Digeser 4 spasi supaya ikut diulang; mencetak nilai i.',
          },
          {
            code: 'for i in range(1, 4):',
            note: 'Ulangi lagi untuk i = 1, 2, 3.',
          },
          {
            code: '    print("Halo", i)',
            note: 'Cetak Halo diikuti angka i di tiap putaran.',
          },
          {
            code: 'for i in range(0, 10, 2):',
            note: 'Angka ketiga adalah langkah: 0, 2, 4, 6, 8 (berhenti sebelum 10).',
          },
          {
            code: '    print(i, end=" ")',
            note: 'end=" " bikin semuanya tercetak dalam satu baris, dipisah spasi.',
          },
          {
            code: 'for i in range(3, 0, -1):',
            note: 'Langkah negatif membuat hitungan mundur: 3, 2, 1.',
          },
          {
            code: '    print(i, end=" ")',
            note: 'Cetak angka mundurnya dalam satu baris juga.',
          },
        ],
        output: '0\n1\n2\nHalo 1\nHalo 2\nHalo 3\n0 2 4 6 8 3 2 1',
      },
    ],
    walkthrough: {
      paragraphs: [
        'for mengulang blok untuk setiap nilai yang dihasilkan range(). range(3) menghasilkan 0, 1, 2: hitungannya mulai dari 0 dan berhenti sebelum 3, jadi jumlahnya tetap tiga angka.',
        'range bisa diberi dua angka: range(1, 4) mulai dari 1 dan berhenti sebelum 4, hasilnya 1, 2, 3. Angka ketiga adalah langkah, jadi range(0, 10, 2) menghasilkan 0, 2, 4, 6, 8.',
        'Langkah negatif membuat hitungan mundur. range(3, 0, -1) menghasilkan 3, 2, 1 karena setiap putaran nilainya turun satu. Tanpa angka ketiga, langkahnya selalu +1 sehingga hitungan mundur tidak akan jalan.',
        'Baris yang digeser 4 spasi ikut diulang; baris yang rata kiri hanya dijalankan sekali. Di contoh, end=" " dipakai supaya angka tercetak menyambung dalam satu baris, bukan tiap angka di baris baru.',
      ],
      trace: [
        {
          line: 'for i in range(3):',
          detail:
            'i bernilai 0, lalu 1, lalu 2. Setiap nilai dicetak satu baris: 0, 1, 2.',
        },
        {
          line: 'for i in range(1, 4):',
          detail:
            'Mulai 1, berhenti sebelum 4 → 1, 2, 3. Masing-masing mencetak Halo diikuti angkanya.',
        },
        {
          line: 'for i in range(0, 10, 2):',
          detail:
            'Langkah 2: 0, 2, 4, 6, 8. Semua tercetak menyambung karena end=" ".',
        },
        {
          line: 'for i in range(3, 0, -1):',
          detail:
            'Langkah -1 menurunkan nilai: 3, 2, 1, lalu berhenti sebelum 0.',
        },
      ],
    },
    practice: [
      {
        title: 'Hitung mundur lalu mulai',
        goal: 'Bikin program yang mencetak angka 3, 2, 1 lalu tulisan Mulai!.',
        steps: [
          'Buat file baru bernama hitung_mundur.py.',
          'Tulis for i in range(3, 0, -1): untuk mengulang dari 3 turun ke 1.',
          'Di dalam loop, cetak i dengan print(i).',
          'Setelah loop (tanpa spasi di depan), cetak "Mulai!".',
        ],
        expect: '3\n2\n1\nMulai!',
        extra:
          'buat loop untuk mencetak angka genap dari 2 sampai 10 pakai range(2, 11, 2).',
      },
    ],
    cautions: [
      'range(3) mulai dari 0, bukan 1; kalau mau mulai 1 tulis range(1, 4).',
      'Baris yang mau diulang wajib digeser 4 spasi; kalau tidak, baris itu cuma jalan sekali.',
    ],
  },

  '4.2': {
    summary:
      'while mengulang blok selama syaratnya masih benar. Pastikan ada perintah yang mengubah syarat supaya loop tidak berputar terus.',
    keywords: ['while', 'loop', 'perulangan'],
    parts: [
      {
        part: 'while angka > 0:',
        role: 'Cek syarat setiap putaran; blok jalan selama hasilnya True.',
      },
      {
        part: 'angka = angka - 1',
        role: 'Mengubah nilai supaya syarat cepat jadi False dan loop berhenti.',
      },
      {
        part: 'print("Selesai")',
        role: 'Tanpa spasi di depan, jadi jalan sekali setelah loop selesai.',
      },
    ],
    examples: [
      {
        title: 'Hitung mundur 3, 2, 1 dengan while.',
        codeLines: [
          {
            code: 'angka = 3',
            note: 'Nilai awal sebelum loop dimulai.',
          },
          {
            code: 'while angka > 0:',
            note: 'Selama angka lebih dari 0, ulangi blok di bawahnya.',
          },
          {
            code: '    print(angka)',
            note: 'Tampilkan angka putaran sekarang.',
          },
          {
            code: '    angka = angka - 1',
            note: 'Kurangi 1 supaya syarat makin cepat tidak terpenuhi.',
          },
          {
            code: 'print("Selesai")',
            note: 'Tanpa spasi di depan: jalan sekali setelah loop selesai.',
          },
        ],
        output: '3\n2\n1\nSelesai',
      },
    ],
    walkthrough: {
      paragraphs: [
        'while mengulang blok selama syaratnya masih True. Syaratnya dicek sebelum blok dijalankan, jadi kalau sejak awal sudah False, bloknya tidak pernah jalan sama sekali.',
        'Supaya loop berhenti, harus ada perintah di dalam blok yang membuat syarat akhirnya False. Kalau lupa, program berputar terus tanpa henti dan harus dihentikan dengan Ctrl+C di terminal.',
        'Pola yang selalu dipakai: siapkan nilai awal sebelum while, tulis syaratnya, lalu ubah nilai itu di dalam blok. Pada contoh, angka mulai dari 3 lalu dikurangi 1 tiap putaran, sehingga urutannya 3, 2, 1, dan akhirnya 0.',
        'Saat angka menjadi 0, syarat angka > 0 bernilai False dan loop selesai. print("Selesai") yang rata kiri baru dijalankan setelah itu, jadi hanya muncul sekali di paling bawah.',
      ],
      trace: [
        {
          line: 'angka = 3',
          detail: 'Nilai awal disiapkan sebelum loop dimulai.',
        },
        {
          line: 'angka > 0 → True',
          detail: '3 dicetak, lalu angka = angka - 1 membuatnya jadi 2.',
        },
        {
          line: '2 → 1',
          detail:
            'Dua putaran lagi dengan pola sama; 2 dan 1 masing-masing tercetak.',
        },
        {
          line: 'angka = 0 → False',
          detail:
            'Syarat tidak lagi terpenuhi, blok while dilewati, lanjut ke baris setelah loop: Selesai.',
        },
      ],
    },
    practice: [
      {
        title: 'Naik dari 1 sampai 5',
        goal: 'Bikin program yang mencetak angka 1 sampai 5 memakai while.',
        steps: [
          'Buat file baru bernama naik.py.',
          'Buat variabel angka = 1.',
          'Tulis while angka <= 5: lalu di dalamnya print(angka) dan angka = angka + 1 (dua-duanya digeser 4 spasi).',
          'Jalankan, lalu coba ganti syaratnya jadi angka <= 3 dan lihat hasilnya.',
        ],
        expect: '1\n2\n3\n4\n5',
        extra:
          'tambah hitungan mundur dari 5 ke 1 di bawahnya memakai while lagi.',
      },
    ],
    cautions: [
      'Lupa mengubah nilai di dalam while bikin program berputar terus; tekan Ctrl+C untuk menghentikannya.',
      'Syarat while diakhiri titik dua, dan isi bloknya digeser 4 spasi.',
    ],
  },

  '4.3': {
    summary:
      'break menghentikan loop lebih awal, sedangkan continue melompati putaran sekarang. else di akhir loop jalan hanya kalau loop selesai tanpa kena break.',
    keywords: ['break', 'continue', 'else', 'loop'],
    parts: [
      {
        part: 'break',
        role: 'Menghentikan loop sekarang juga; sisa putaran tidak dijalankan.',
      },
      {
        part: 'continue',
        role: 'Melompati sisa perintah putaran ini, lalu lanjut ke putaran berikutnya.',
      },
      {
        part: 'else (di loop)',
        role: 'Jalan hanya kalau loop selesai tanpa pernah kena break.',
      },
    ],
    examples: [
      {
        title: 'Mencari angka 3 di dalam range, lalu berhenti begitu ketemu.',
        codeLines: [
          {
            code: 'for angka in range(1, 6):',
            note: 'Coba angka 1 sampai 5 satu per satu.',
          },
          {
            code: '    if angka == 3:',
            note: 'Cek apakah angka putaran ini sama dengan 3.',
          },
          {
            code: '        print("Ketemu:", angka)',
            note: 'Tampilkan pengumuman ketemu.',
          },
          {
            code: '        break',
            note: 'Hentikan loop; angka 4 dan 5 tidak ikut dicek.',
          },
          {
            code: 'else:',
            note: 'Bagian ini milik for, bukan if; jalan kalau loop selesai tanpa break.',
          },
          {
            code: '    print("Tidak ketemu")',
            note: 'Tidak tampil karena loop dihentikan oleh break.',
          },
        ],
        output: 'Ketemu: 3',
      },
      {
        title: 'Melewati angka ganjil dengan continue, lalu lanjut ke putaran berikutnya.',
        codeLines: [
          {
            code: 'for angka in range(1, 7):',
            note: 'Coba angka 1 sampai 6 satu per satu.',
          },
          {
            code: '    if angka % 2 != 0:',
            note: 'Cek apakah angka ganjil (sisa baginya bukan 0).',
          },
          {
            code: '        continue',
            note: 'Lewati sisa perintah putaran ini; angka ganjil tidak dicetak.',
          },
          {
            code: '    print(angka)',
            note: 'Hanya dijalankan untuk angka genap.',
          },
          {
            code: 'else:',
            note: 'Bagian ini milik for; jalan karena loop selesai tanpa break.',
          },
          {
            code: '    print("Selesai, semua sudah dicek")',
            note: 'Pesan penutup setelah loop habis.',
          },
        ],
        output: '2\n4\n6\nSelesai, semua sudah dicek',
      },
    ],
    walkthrough: {
      paragraphs: [
        'break menghentikan loop saat itu juga, sedangkan continue melewati sisa perintah di putaran ini lalu lanjut ke putaran berikutnya. Keduanya dipakai untuk melewati data yang tidak perlu diproses.',
        'Python punya tambahan yang tidak ada di C++: else pada loop. Blok else ini jalan hanya kalau loop selesai penuh tanpa pernah kena break. Fungsinya seperti "kalau tidak ada yang ketemu".',
        'Pada contoh pertama, loop mencari angka 3. Begitu 3 ditemukan, break menghentikan loop, sehingga else dilewati dan Tidak ketemu tidak tercetak.',
        'Pada contoh kedua, continue melewati angka ganjil sehingga hanya 2, 4, 6 yang tercetak. Loop-nya selesai penuh tanpa break, jadi else jalan dan pesan penutupnya muncul.',
      ],
      trace: [
        {
          line: 'angka = 1, 2',
          detail: 'Bukan 3, jadi blok if dilewati; tidak ada yang dicetak.',
        },
        {
          line: 'angka = 3',
          detail: 'Cocok: Ketemu: 3 tercetak, lalu break menghentikan loop.',
        },
        {
          line: 'else milik for',
          detail:
            'Karena loop dihentikan break, else tidak dijalankan. Di layar hanya ada satu baris.',
        },
        {
          line: 'contoh continue: 1 → 3 → 5',
          detail:
            'Angka ganjil kena continue, jadi sisa blok dilewati dan angka itu tidak dicetak.',
        },
        {
          line: 'angka = 2, 4, 6',
          detail:
            'Angka genap tidak kena continue sehingga tercetak; setelah loop habis, else mencetak pesan penutup.',
        },
      ],
    },
    practice: [
      {
        title: 'Tampilkan angka genap saja',
        goal: 'Bikin program yang mencetak angka 1 sampai 10, tapi hanya yang genap.',
        steps: [
          'Buat file baru bernama genap_continue.py.',
          'Tulis for angka in range(1, 11):.',
          'Di dalam loop, tulis if angka % 2 != 0: lalu continue di baris berikutnya (digeser 8 spasi).',
          'Cetak angka dengan print(angka) di dalam loop, lalu jalankan.',
        ],
        expect: '2\n4\n6\n8\n10',
        extra:
          'buat loop yang berhenti dengan break saat angka sudah lebih dari 7, lalu lihat angka apa saja yang tampil.',
      },
    ],
    cautions: [
      'break dan continue hanya boleh ditulis di dalam loop; di luar loop bikin SyntaxError.',
      'Hindari continue di while kalau baris pengubah penghitung ada di bawahnya; loop bisa berputar terus.',
    ],
  },

  '4.4': {
    summary:
      'Loop boleh ditaruh di dalam loop. Untuk tiap satu putaran loop luar, loop dalam jalan penuh dari awal sampai akhir.',
    keywords: ['nested', 'pola', 'loop di dalam loop'],
    parts: [
      {
        part: 'for baris in range(3):',
        role: 'Loop luar; mengatur berapa baris yang dibuat.',
      },
      {
        part: 'for kolom in range(3):',
        role: 'Loop dalam; digeser 4 spasi dan mengatur isi tiap baris.',
      },
      {
        part: 'print("*", end="")',
        role: 'Cetak bintang tanpa pindah baris karena end berisi teks kosong.',
      },
      {
        part: 'print()',
        role: 'print() kosong pindah baris; digeser 4 spasi supaya jalan di akhir tiap baris.',
      },
    ],
    examples: [
      {
        title: 'Membuat kotak bintang 3 baris x 3 kolom dengan loop bersarang.',
        codeLines: [
          {
            code: 'for baris in range(3):',
            note: 'Loop luar berjalan 3 kali; satu putaran membuat satu baris.',
          },
          {
            code: '    for kolom in range(3):',
            note: 'Loop dalam jalan 3 kali untuk tiap baris.',
          },
          {
            code: '        print("*", end="")',
            note: 'Cetak bintang tanpa pindah baris; end="" menahan baris baru.',
          },
          {
            code: '    print()',
            note: 'Setelah 3 bintang, print() kosong pindah ke baris berikutnya.',
          },
        ],
        output: '***\n***\n***',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Loop boleh ditaruh di dalam loop. Untuk setiap satu putaran loop luar, loop dalam dijalankan penuh dari awal sampai akhir. Di contoh ini 3 putaran luar dikali 3 putaran dalam menghasilkan 9 kali pencetakan bintang.',
        'end="" menahan baris baru, sehingga bintang-bintang menempel dalam satu baris. Setelah loop dalam selesai, print() tanpa isi memindahkan kursor ke baris berikutnya.',
        'Indentasi menentukan milik siapa. print("*") yang digeser 8 spasi milik loop dalam dan ikut diulang; print() yang digeser 4 spasi milik loop luar dan hanya dijalankan sekali di akhir tiap baris.',
        'Loop bersarang menggandakan pekerjaan, bukan menambah. Loop 100 putaran di dalam loop 100 putaran berarti 10.000 kali kerja, dan inilah yang biasanya membuat program jadi lambat.',
      ],
      trace: [
        {
          line: 'baris = 0',
          detail: 'Loop luar mulai. Satu putaran berarti satu baris baru.',
        },
        {
          line: 'kolom = 0, 1, 2',
          detail: 'Loop dalam mencetak tiga bintang tanpa pindah baris: ***.',
        },
        {
          line: 'print()',
          detail:
            'Dipanggil setelah loop dalam selesai, memindahkan kursor ke baris kedua.',
        },
        {
          line: 'baris = 1, lalu 2',
          detail:
            'Langkah yang sama diulang, totalnya tiga baris berisi tiga bintang.',
        },
      ],
    },
    practice: [
      {
        title: 'Segitiga bintang',
        goal: 'Bikin program yang mencetak segitiga bintang dengan 3 baris.',
        steps: [
          'Buat file baru bernama segitiga.py.',
          'Tulis loop luar for baris in range(1, 4):.',
          'Di dalamnya, buat loop dalam for kolom in range(baris): yang mencetak "*" dengan end="".',
          'Setelah loop dalam, tulis print() tanpa isi; jalankan dan cocokkan bentuknya.',
        ],
        expect: '*\n**\n***',
        extra:
          'buat kebalikannya: baris 1 tiga bintang, lalu 2, lalu 1, memakai range(3, 0, -1).',
      },
    ],
    cautions: [
      'Loop dalam selalu jalan penuh untuk tiap putaran loop luar; hati-hati jumlah barisnya jadi sangat banyak.',
      'print() untuk pindah baris harus sejajar dengan loop dalam (4 spasi), bukan sejajar print bintang (8 spasi).',
    ],
  },
}

export const section: SectionModule = {
  id: 4,
  title: 'Mengulang Perintah Otomatis (Loop)',
  summary: 'Menjalankan perintah berkali-kali tanpa menulis kode berulang.',
  lessons: [
    {
      id: '4.1',
      slug: '4-1-for-dan-range',
      title: 'Perulangan for dan range()',
      keywords: ['for', 'range', 'loop'],
    },
    {
      id: '4.2',
      slug: '4-2-while',
      title: 'Perulangan while',
      keywords: ['while', 'loop'],
    },
    {
      id: '4.3',
      slug: '4-3-break-continue',
      title: 'Mengatur Loop (break, continue, else)',
      keywords: ['break', 'continue'],
    },
    {
      id: '4.4',
      slug: '4-4-loop-di-dalam-loop',
      title: 'Loop di Dalam Loop',
      keywords: ['nested', 'pola'],
    },
  ],
  content,
}
