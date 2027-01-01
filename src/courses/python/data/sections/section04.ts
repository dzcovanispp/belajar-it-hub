import type { LessonContent, SectionModule } from '../../../types'

/** Section 4: repeating commands automatically (loops). */
const content: Record<string, LessonContent> = {
  '4.1': {
    summary:
      'for mengulang satu blok perintah untuk setiap nilai dari range(). Contohnya range(3) memberi angka 0, 1, 2.',
    keywords: ['for', 'range', 'loop', 'perulangan'],
    parts: [
      {
        part: 'for i in range(3):',
        role: 'Mengulang blok di bawahnya, dan i berisi angka putaran sekarang. Seperti menomori langkah saat menaiki tangga.',
      },
      {
        part: 'range(3)',
        role: 'Menghasilkan 0, 1, 2 karena hitungan mulai dari 0 dan berhenti sebelum 3. Seperti deretan loker yang nomornya mulai dari 0.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Angka akhir tidak ikut, jadi range(3) berhenti di 2.',
          },
        ],
      },
      {
        part: 'range(1, 4)',
        role: 'Menghasilkan 1, 2, 3, mulai dari angka pertama dan berhenti sebelum angka kedua. Seperti membaca halaman 1 sampai 3 saja.',
      },
      {
        part: 'range(0, 10, 2)',
        role: 'Angka ketiga adalah langkah, jadi yang keluar 0, 2, 4, 6, 8. Seperti melompati dua anak tangga sekali jalan.',
      },
      {
        part: 'range(3, 0, -1)',
        role: 'Langkah negatif membuat hitungan mundur 3, 2, 1. Seperti menghitung mundur sebelum lomba dimulai.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Langkah ditulis -1 kalau mau turun satu per satu.',
          },
        ],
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
        role: 'Syarat dicek setiap putaran, dan blok jalan selama hasilnya benar. Seperti terus berjalan selama lampu lalu lintas masih hijau.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pastikan ada baris yang mengubah nilai syarat.',
          },
        ],
      },
      {
        part: 'angka = angka - 1',
        role: 'Mengubah nilai supaya syarat cepat jadi salah dan loop berhenti. Seperti menghabiskan stok satu per satu sampai habis.',
      },
      {
        part: 'print("Selesai")',
        role: 'Tanpa spasi di depan, jadi jalan sekali setelah loop selesai. Seperti menutup buku setelah semua halaman dibaca.',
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
        role: 'Menghentikan loop sekarang juga, sisa putaran tidak dijalankan. Seperti menekan tombol stop saat lagu masih berputar.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Setelah break, program lanjut ke baris setelah loop.',
          },
        ],
      },
      {
        part: 'continue',
        role: 'Melompati sisa perintah putaran ini lalu lanjut ke putaran berikutnya. Seperti melewati satu soal lalu lanjut ke soal berikutnya.',
      },
      {
        part: 'else (di loop)',
        role: 'Jalan hanya kalau loop selesai tanpa pernah kena break. Seperti bonus yang baru keluar kalau semua level tamat.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'else di sini milik loop, bukan milik if.',
          },
        ],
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
        role: 'Loop luar yang mengatur berapa baris dibuat. Seperti mengganti baris saat menulis di buku.',
      },
      {
        part: 'for kolom in range(3):',
        role: 'Loop dalam yang digeser 4 spasi dan mengatur isi tiap baris. Seperti mengisi semua kolom di satu baris sebelum pindah baris.',
      },
      {
        part: 'print("*", end="")',
        role: 'Mencetak bintang tanpa pindah baris karena end berisi teks kosong. Seperti menulis terus tanpa menekan Enter.',
      },
      {
        part: 'print()',
        role: 'print() kosong pindah baris dan digeser 4 spasi supaya jalan di akhir tiap baris. Seperti menekan Enter setelah satu baris selesai.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Harus sejajar loop dalam, bukan sejajar print bintang.',
          },
        ],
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
