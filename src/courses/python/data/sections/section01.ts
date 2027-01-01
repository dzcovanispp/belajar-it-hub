import type { LessonContent, SectionModule } from '../../../types'

/** Section 1: first contact & the first program. */
const content: Record<string, LessonContent> = {
  '1.1': {
    summary:
      'Python adalah bahasa untuk memberi perintah ke komputer dengan sintaks yang ringkas. Kode Python dijalankan baris demi baris oleh program bernama interpreter.',
    keywords: ['python', 'interpreter', 'bahasa pemrograman', 'python3'],
    parts: [
      {
        part: 'python3',
        role: 'Nama program interpreter yang membaca dan menjalankan file Python. Ibarat penerjemah yang membacakan perintahmu satu per satu ke komputer.',
      },
      {
        part: 'halo.py',
        role: 'Nama file tempat kode Python disimpan, semua file Python pakai akhiran .py. Sama seperti .jpg menandakan foto atau .pdf menandakan dokumen, .py menandakan ini file kode Python.',
      },
      {
        part: 'print("...")',
        role: 'Perintah untuk menampilkan teks ke layar, nanti dibahas lengkap di materi 1.2. Sederhananya, print itu seperti berbicara ke layar: apa pun di dalam tanda kutip akan ditampilkan.',
      },
    ],
    examples: [
      {
        title: 'File Python pertama: satu file berisi satu baris perintah.',
        codeLines: [
          {
            code: '# file: halo.py',
            note: 'Simpan kode di file bernama halo.py; akhiran .py menandai file Python.',
          },
          {
            code: 'print("Halo dari Python")',
            note: 'Interpreter menjalankan baris ini lalu menampilkan teksnya ke layar.',
          },
        ],
        output: 'Halo dari Python',
      },
    ],
    practice: [
      {
        title: 'Jalankan file Python pertamamu',
        goal: 'Bikin file halo.py berisi satu baris perintah, lalu jalankan sampai tulisannya muncul di layar.',
        steps: [
          'Buat file baru bernama halo.py di editor kode kamu.',
          'Salin baris print("Halo dari Python") ke dalam file itu, lalu simpan.',
          'Buka terminal di folder yang sama, lalu ketik: python3 halo.py',
          'Di Windows, perintahnya biasanya: python halo.py',
        ],
        expect: 'Halo dari Python',
        extra:
          'ganti teks di dalam tanda kutip jadi nama kamu, simpan, lalu jalankan lagi.',
      },
    ],
    cautions: [
      'Kode harus disimpan di file berakhiran .py supaya bisa dibaca oleh Python.',
      'Tulisan di layar baru muncul setelah file dijalankan lewat terminal, bukan saat diketik di editor.',
    ],
  },

  '1.2': {
    summary:
      'print() menampilkan tulisan ke layar. Tulis teksnya di dalam tanda kutip, lalu tutup kurungnya.',
    keywords: ['print', 'output', 'teks', 'string', 'kutip'],
    parts: [
      {
        part: 'print(...)',
        role: 'Perintah untuk menampilkan isi kurung ke layar. Sederhananya seperti menyuruh komputer mengucapkan isi kurung itu.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Setiap print() selalu membuat baris baru.',
          },
        ],
      },
      {
        part: '"..."',
        role: 'Pembungkus teks: yang tampil hanya tulisan di dalamnya. Seperti bungkus kado, isinya yang dilihat, bukan bungkusnya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tanpa kutip, Python mengira itu nama variabel dan muncul NameError.',
          },
        ],
      },
      {
        part: 'print() kedua',
        role: 'Setiap print() selalu mulai di baris baru. Jadi tiga print() menghasilkan tiga baris.',
      },
    ],
    examples: [
      {
        title: 'Menampilkan tiga baris teks ke layar.',
        codeLines: [
          {
            code: 'print("Selamat datang")',
            note: 'Cetak teks di dalam kurung ke layar.',
          },
          {
            code: 'print("Saya sedang belajar Python")',
            note: 'print() kedua mencetak di baris berikutnya.',
          },
          {
            code: "print('Kutip tunggal juga bisa')",
            note: 'Teks bisa dibungkus kutip tunggal; hasilnya sama.',
          },
        ],
        output: 'Selamat datang\nSaya sedang belajar Python\nKutip tunggal juga bisa',
      },
    ],
    practice: [
      {
        title: 'Kartu nama tiga baris',
        goal: 'Bikin program yang menampilkan nama, kelas, dan hobi kamu di tiga baris berbeda.',
        steps: [
          'Buat file baru bernama kartu.py.',
          'Tulis tiga perintah print(), satu untuk tiap baris.',
          'Baris pertama nama, baris kedua kelas, baris ketiga hobi.',
          'Jalankan dengan python3 kartu.py, lalu cek jumlah barisnya.',
        ],
        expect: 'Budi\nXII RPL 1\nMain gitar',
        extra:
          'tambah satu baris lagi berisi cita-citamu, lalu jalankan ulang filenya.',
      },
    ],
    cautions: [
      'Teks wajib ada di dalam tanda kutip; tanpa itu Python mengira itu nama variabel dan muncul NameError.',
      'Kurung buka dan kurung tutup harus berpasangan; lupa satu kurung bikin SyntaxError.',
    ],
  },

  '1.3': {
    summary:
      'Komentar adalah catatan untuk manusia yang diabaikan oleh Python. Tulis tanda # lalu penjelasanmu di belakangnya.',
    keywords: ['komentar', 'comment', 'catatan', '#'],
    parts: [
      {
        part: '#',
        role: 'Mengubah semua tulisan setelahnya di baris itu jadi catatan. Seperti catatan tempel yang tidak ikut dieksekusi.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Semua tulisan setelah # ikut jadi komentar, termasuk kode.',
          },
        ],
      },
      {
        part: 'print("Umur: 17")  # catatan di ujung',
        role: 'Perintah di kiri # tetap jalan, catatan di kanannya diabaikan. Seperti menempel catatan kecil di ujung baris kerja.',
      },
      {
        part: '# Program kartu nama',
        role: 'Baris yang isinya cuma komentar tidak menjalankan apa pun. Boleh dipakai sebagai judul bagian kode.',
      },
    ],
    examples: [
      {
        title: 'Menambah catatan di kode tanpa mengubah hasilnya.',
        codeLines: [
          {
            code: '# Program kartu nama',
            note: 'Baris komentar: tidak dijalankan oleh Python.',
          },
          {
            code: 'print("Halo")',
            note: 'Baris perintah yang benar-benar dijalankan.',
          },
          {
            code: 'print("Umur: 17")  # catatan di ujung',
            note: 'Komentar di ujung baris diabaikan; print tetap jalan.',
          },
        ],
        output: 'Halo\nUmur: 17',
      },
    ],
    practice: [
      {
        title: 'Beri catatan pada program sendiri',
        goal: 'Ambil program kartu nama dari materi 1.2, lalu tambahkan komentar di atas tiap baris perintah.',
        steps: [
          'Buka file kartu.py yang tadi kamu buat.',
          'Tambahkan satu baris komentar # di atas setiap print(), isinya penjelasan singkat.',
          'Tambahkan satu komentar lagi di paling atas file berisi nama kamu.',
          'Jalankan ulang; hasilnya harus sama persis seperti sebelumnya.',
        ],
        expect: 'Budi\nXII RPL 1\nMain gitar',
        extra:
          'tulis komentar yang isinya kode, misal # print("salah"), lalu buktikan baris itu tidak ikut tercetak.',
      },
    ],
    cautions: [
      'Semua tulisan setelah # di baris itu ikut dianggap komentar, termasuk kode yang mau dijalankan.',
      'Tulisan di dalam tanda kutip tetap dicetak walau ada tanda # di dalamnya.',
    ],
  },

  '1.4': {
    summary:
      'Python memakai empat spasi di awal baris untuk menandai baris yang masih bagian dari blok di atasnya. Spasi yang salah langsung memunculkan IndentationError.',
    keywords: [
      'indentasi',
      'indentationerror',
      'syntaxerror',
      'error',
      'spasi',
      '4 spasi',
    ],
    parts: [
      {
        part: 'if 80 >= 70:',
        role: 'Pembuka blok, jadi barisnya wajib diakhiri titik dua. Seperti membuka daftar, setelahnya isi daftar harus menjorok ke dalam.',
      },
      {
        part: '    print("Lulus")',
        role: 'Digeser tepat 4 spasi dari kiri supaya dianggap bagian dari perintah di atasnya. Mirip sub-poin yang menjorok di bawah poin utamanya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pakai 4 spasi, jangan campur tab dan spasi.',
          },
        ],
      },
      {
        part: 'SyntaxError',
        role: 'Pesan error karena aturan penulisan Python dilanggar, misalnya lupa titik dua. Anggap seperti surat yang alamatnya kurang lengkap.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Nomor baris di pesan error menunjukkan lokasi masalahnya.',
          },
        ],
      },
      {
        part: 'IndentationError',
        role: 'Pesan error karena spasi awal baris tidak pas atau tidak sejajar. Biasanya karena campur tab dan spasi.',
      },
    ],
    examples: [
      {
        title: 'Blok if dengan spasi 4 di baris dalamnya.',
        codeLines: [
          {
            code: 'if 80 >= 70:',
            note: 'Buka blok; titik dua di ujung menandai bloknya dimulai.',
          },
          {
            code: '    print("Lulus")',
            note: 'Digeser 4 spasi, jadi baris ini masuk ke dalam blok if.',
          },
          {
            code: 'print("Selesai")',
            note: 'Tidak digeser, jadi selalu dijalankan setelah blok.',
          },
        ],
        output: 'Lulus\nSelesai',
      },
    ],
    practice: [
      {
        title: 'Rusak lalu perbaiki indentasi',
        goal: 'Sengaja bikin error spasi, baca pesannya, lalu perbaiki sampai program jalan lagi.',
        steps: [
          'Salin contoh kode di atas ke file bernama coba_indentasi.py.',
          'Hapus 4 spasi di depan baris print("Lulus"), simpan, lalu jalankan.',
          'Baca pesan yang muncul; perhatikan nama errornya dan nomor barisnya.',
          'Kembalikan spasi di depan baris itu, simpan, lalu jalankan lagi.',
        ],
        expect: 'Lulus\nSelesai',
        extra:
          'ganti titik dua di akhir baris if jadi titik biasa, jalankan, lalu baca nama error yang muncul.',
      },
    ],
    cautions: [
      'Selalu pakai 4 spasi untuk baris di dalam blok; jangan campur tab dan spasi.',
      'Baris pembuka blok seperti if wajib diakhiri titik dua (:).',
    ],
  },
}

export const section: SectionModule = {
  id: 1,
  title: 'Kenalan & Program Pertama',
  summary: 'Mengerti cara kerja Python dan bisa menampilkan tulisan di layar.',
  lessons: [
    {
      id: '1.1',
      slug: '1-1-apa-itu-python-dan-interpreter',
      title: 'Apa itu Python & Interpreter?',
      keywords: ['python', 'interpreter'],
    },
    {
      id: '1.2',
      slug: '1-2-program-pertama-print',
      title: 'Program Pertama: print()',
      keywords: ['print', 'output', 'teks'],
    },
    {
      id: '1.3',
      slug: '1-3-komentar',
      title: 'Menulis Catatan di Kode (Komentar #)',
      keywords: ['komentar', 'comment'],
    },
    {
      id: '1.4',
      slug: '1-4-indentasi-dan-syntaxerror',
      title: 'Spasi Penting & Pesan Error Pertama',
      keywords: ['indentasi', 'syntaxerror', 'error'],
    },
  ],
  content,
}
