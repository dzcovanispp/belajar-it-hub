import type { LessonContent, SectionModule } from '../../../types'

/** Section 7: text, files & errors. */
const content: Record<string, LessonContent> = {
  '7.1': {
    summary:
      'Teks (str) punya banyak perintah siap pakai untuk diolah. Ada untuk mengubah huruf besar-kecil, memotong, menyambung, dan membersihkan spasi.',
    keywords: ['string', 'upper', 'split', 'join', 'strip', 'replace', 'teks'],
    parts: [
      {
        part: 'bersih.upper()',
        role: 'Mengubah semua huruf jadi kapital; huruf kecil memakai lower().',
      },
      {
        part: 'teks.strip()',
        role: 'Membuang spasi berlebih di awal dan akhir teks.',
      },
      {
        part: '"satu dua tiga".split()',
        role: 'Memotong teks jadi list kata; pemotongnya spasi kalau kurungnya kosong.',
      },
      {
        part: '"-".join(kata)',
        role: 'Menyambung isi list jadi satu teks dengan pemisah "-".',
      },
      {
        part: 'bersih.replace("Python", "Dunia")',
        role: 'Mengganti bagian teks A jadi B.',
      },
    ],
    examples: [
      {
        title: 'Mengolah satu kalimat: bersihkan spasi, ubah huruf, potong, dan sambung.',
        codeLines: [
          {
            code: 'teks = "  Halo Python  "',
            note: 'Teks dengan spasi berlebih di awal dan akhir.',
          },
          {
            code: 'bersih = teks.strip()',
            note: 'Buang spasi di awal dan akhir; hasilnya "Halo Python".',
          },
          {
            code: 'print(bersih)',
            note: 'Tampilkan teks yang sudah bersih.',
          },
          {
            code: 'print(bersih.upper())',
            note: 'Ubah semua huruf jadi kapital.',
          },
          {
            code: 'kata = "satu dua tiga".split()',
            note: 'Potong jadi list kata: ["satu", "dua", "tiga"].',
          },
          {
            code: 'print(kata)',
            note: 'Tampilkan list hasil potongan.',
          },
          {
            code: 'print("-".join(kata))',
            note: 'Sambung lagi jadi satu teks dengan pemisah "-".',
          },
          {
            code: 'print(bersih.replace("Python", "Dunia"))',
            note: 'Ganti kata Python jadi Dunia.',
          },
        ],
        output:
          'Halo Python\nHALO PYTHON\n[\'satu\', \'dua\', \'tiga\']\nsatu-dua-tiga\nHalo Dunia',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Teks di Python punya banyak perintah siap pakai, dan semuanya dipanggil dengan tanda titik setelah nama variabelnya: bersih.upper(), kata.split(), dan seterusnya.',
        'Semua perintah itu menghasilkan teks baru, bukan mengubah teks aslinya. teks tetap berisi "  Halo Python  " walaupun kamu sudah memanggil strip(); hasil bersihnya harus disimpan ke variabel atau langsung dicetak.',
        'strip() membuang spasi di awal dan akhir, upper() membuat semua huruf kapital, split() memotong teks jadi list kata, join() menyambung list jadi satu teks, dan replace() mengganti bagian teks tertentu.',
        'join() dipanggil dari teks pemisahnya, bukan dari list: "-".join(kata). Kalau dibalik jadi kata.join("-"), muncul AttributeError karena list tidak punya perintah join.',
      ],
      trace: [
        {
          line: 'teks = "  Halo Python  "',
          detail: 'Spasi di awal dan akhir ikut tersimpan di dalam teks.',
        },
        {
          line: 'bersih = teks.strip()',
          detail:
            'Spasi di kedua ujung dibuang, hasilnya "Halo Python", disimpan ke variabel baru.',
        },
        {
          line: 'bersih.upper()',
          detail:
            'Semua huruf jadi kapital → HALO PYTHON. bersih sendiri tetap huruf biasa.',
        },
        {
          line: '"satu dua tiga".split()',
          detail:
            'Dipenggal per spasi menjadi list tiga kata (tanda kutipnya tidak ikut).',
        },
        {
          line: '"-".join(kata)',
          detail:
            'List disambung kembali dengan pemisah tanda minus → satu-dua-tiga.',
        },
      ],
    },
    practice: [
      {
        title: 'Bersihkan dan potong kalimat',
        goal: 'Bikin program yang membersihkan spasi, mengubah ke huruf kapital, lalu memotong kalimat jadi kata.',
        steps: [
          'Buat file baru bernama olah_teks.py.',
          'Buat kalimat = "  belajar python  ".',
          'Simpan hasil kalimat.strip().upper() ke variabel bersih, lalu print(bersih).',
          'Potong dengan bersih.lower().split(), simpan ke kata, lalu tampilkan kata dan len(kata).',
        ],
        expect: "BELAJAR PYTHON\n['belajar', 'python']\n2",
        extra:
          'sambung lagi list kata dengan " | ".join(kata), lalu tampilkan hasilnya.',
      },
    ],
    cautions: [
      'upper(), strip(), split(), dan replace() menghasilkan teks baru; teks aslinya tidak ikut berubah.',
      'join() dipanggil dari teks pemisahnya, bukan dari list: "-".join(kata), bukan kata.join("-").',
    ],
  },

  '7.2': {
    summary:
      'Perintah open() membuka file supaya bisa dibaca atau ditulis. Cara paling aman memakai with supaya file otomatis ditutup setelah selesai.',
    keywords: ['file', 'open', 'with', 'baca', 'tulis'],
    parts: [
      {
        part: 'with open("catatan.txt", "w") as f:',
        role: 'Buka file untuk ditulis ("w"); kalau file belum ada, dibuat baru.',
      },
      {
        part: '    f.write("...")',
        role: 'Menulis teks ke dalam file yang sedang terbuka.',
      },
      {
        part: 'with open("catatan.txt", "r") as f:',
        role: 'Buka file untuk dibaca ("r"); file harus sudah ada.',
      },
      {
        part: '    isi = f.read()',
        role: 'Membaca seluruh isi file jadi satu teks.',
      },
    ],
    examples: [
      {
        title: 'Menulis catatan ke file lalu membacanya kembali.',
        codeLines: [
          {
            code: 'with open("catatan.txt", "w") as f:',
            note: 'Buka catatan.txt untuk ditulis; file langsung ditutup otomatis setelah blok ini.',
          },
          {
            code: '    f.write("Belajar Python\\n")',
            note: 'Tulis satu baris teks ke file; \\n artinya pindah baris.',
          },
          {
            code: 'with open("catatan.txt", "r") as f:',
            note: 'Buka file yang sama untuk dibaca.',
          },
          {
            code: '    isi = f.read()',
            note: 'Baca semua isi file ke variabel isi.',
          },
          {
            code: 'print(isi.strip())',
            note: 'Tampilkan isinya; strip() membuang baris kosong di ujung.',
          },
        ],
        output: 'Belajar Python',
      },
    ],
    walkthrough: {
      paragraphs: [
        'open() membuka file dari program, dan mode menentukan apa yang boleh dilakukan: "w" untuk menulis, "r" untuk membaca, "a" untuk menambah di belakang.',
        'Mode "w" berpengaruh besar: isi lama file langsung dikosongkan saat file dibuka. Kalau kamu hanya ingin menambah baris baru, pakai "a" supaya isi lama tetap ada.',
        'with memastikan file ditutup otomatis setelah bloknya selesai, termasuk kalau terjadi error di tengah. Tanpa with, kamu harus memanggil close() sendiri, dan kalau lupa, isi file bisa belum tertulis lengkap.',
        'Isi file selalu berupa teks. f.read() mengambil seluruhnya sekaligus, termasuk karakter pindah baris di ujung tiap baris, jadi print(isi.strip()) dipakai supaya tidak muncul baris kosong tambahan di layar.',
      ],
      trace: [
        {
          line: 'open("catatan.txt", "w")',
          detail:
            'File dibuka untuk ditulis; kalau belum ada, dibuat. Kalau sudah ada, isinya dikosongkan.',
        },
        {
          line: 'f.write("Belajar Python\\n")',
          detail: 'Teks ditulis ke file, dan \\n menutup barisnya.',
        },
        {
          line: 'blok with selesai',
          detail:
            'File ditutup otomatis; setelah titik ini isi file sudah aman tersimpan.',
        },
        {
          line: 'open("catatan.txt", "r")',
          detail:
            'File yang sama dibuka untuk dibaca, lalu f.read() mengambil seluruh isinya.',
        },
      ],
    },
    practice: [
      {
        title: 'Tulis lalu baca daftar tugas',
        goal: 'Bikin program yang menulis dua baris ke file, lalu membacanya kembali dan menampilkannya.',
        steps: [
          'Buat file baru bernama simpan_baca.py (kode ini yang nanti jalan).',
          'Tulis dua baris ke "tugas.txt" memakai with open("tugas.txt", "w") as f: lalu f.write(...).',
          'Buka lagi dengan mode "r", baca dengan f.read() ke variabel isi.',
          'Tampilkan isi dengan print(isi); jalankan dan lihat filenya muncul di folder yang sama.',
        ],
        expect: 'Belajar Python\nBikin proyek kecil',
        extra:
          'ganti mode "w" jadi "a" lalu jalankan ulang; lihat bahwa baris lama tidak hilang melainkan ditambah.',
      },
    ],
    cautions: [
      'Mode "w" menghapus isi lama file dan menggantinya; pakai "a" (append) kalau mau menambah baris.',
      'Membaca file yang belum ada dengan mode "r" bikin FileNotFoundError; cek dulu filenya ada atau bungkus dengan try.',
    ],
  },

  '7.3': {
    summary:
      'try dan except membuat program tetap jalan walau ada error. Blok try dicoba dulu; kalau gagal, blok except yang menggantikannya.',
    keywords: ['try', 'except', 'finally', 'error', 'valueerror'],
    parts: [
      {
        part: 'try:',
        role: 'Blok yang dicoba dijalankan; kalau aman, except dilewati.',
      },
      {
        part: 'except ValueError:',
        role: 'Jalan hanya kalau jenis error-nya ValueError (misal teks bukan angka).',
      },
      {
        part: 'finally:',
        role: 'Selalu jalan terakhir, mau terjadi error atau tidak.',
      },
    ],
    examples: [
      {
        title: 'Menangkap error saat teks bukan angka.',
        codeLines: [
          {
            code: 'try:',
            note: 'Mulai blok yang dicoba; barisnya diakhiri titik dua.',
          },
          {
            code: '    angka = int("sepuluh")',
            note: 'Ini gagal karena "sepuluh" bukan angka, jadi error ValueError.',
          },
          {
            code: 'except ValueError:',
            note: 'Menangkap error ValueError supaya program tidak berhenti.',
          },
          {
            code: '    print("Itu bukan angka")',
            note: 'Baris ini yang tampil sebagai pengganti error tadi.',
          },
          {
            code: 'finally:',
            note: 'Blok ini selalu dijalankan, error atau tidak.',
          },
          {
            code: '    print("Selesai")',
            note: 'Tampil paling akhir.',
          },
        ],
        output: 'Itu bukan angka\nSelesai',
      },
    ],
    walkthrough: {
      paragraphs: [
        'try dan except membuat program tetap berjalan saat ada masalah. Blok try dicoba lebih dulu; kalau muncul error jenis yang disebut di except, blok itu yang dijalankan sebagai gantinya.',
        'Tanpa try, satu ValueError langsung menghentikan seluruh program dan baris-baris setelahnya tidak pernah jalan. Dengan try, error tertangani lalu program lanjut seperti biasa.',
        'finally selalu dijalankan di akhir, entah terjadi error atau tidak. Biasanya dipakai untuk pekerjaan yang harus selalu selesai, seperti menutup file atau menampilkan pesan penutup.',
        'Sebutkan jenis errornya, misalnya except ValueError. Menulis except: tanpa jenis akan menelan semua kesalahan, termasuk salah tulis di kodemu sendiri, sehingga masalahnya tersembunyi.',
      ],
      trace: [
        { line: 'try:', detail: 'Program masuk ke blok percobaan.' },
        {
          line: 'angka = int("sepuluh")',
          detail:
            'Teks "sepuluh" bukan angka, jadi muncul ValueError di baris ini.',
        },
        {
          line: 'except ValueError:',
          detail:
            'Error itu tertangkap, jadi program tidak berhenti; blok except dijalankan dan mencetak Itu bukan angka.',
        },
        {
          line: 'finally:',
          detail:
            'Selalu dijalankan setelah try/except selesai, jadi Selesai muncul paling akhir.',
        },
      ],
    },
    practice: [
      {
        title: 'Tanya angka dengan try',
        goal: 'Bikin program yang meminta angka, lalu tetap jalan walau pengguna mengetik huruf.',
        steps: [
          'Buat file baru bernama aman_angka.py.',
          'Di dalam try:, tulis angka = int(input("Angka: ")) lalu print("Angkanya:", angka).',
          'Tambah except ValueError: dengan print("Itu bukan angka").',
          'Jalankan, coba ketik 5 lalu ulangi dan ketik abc.',
        ],
        expect: 'Angka: 5\nAngkanya: 5',
        extra:
          'tambah finally: dengan print("Program selesai"); lalu coba ketik abc dan lihat dua baris yang muncul.',
      },
    ],
    cautions: [
      'Jangan menangkap semua error dengan except: kosong; minimal sebut jenis errornya supaya kesalahanmu tidak tersembunyi.',
      'Blok try harus punya except (boleh ditemani finally); menulis try saja bikin SyntaxError.',
    ],
  },

  '7.4': {
    summary:
      'Modul adalah kumpulan fungsi siap pakai yang bisa diambil dengan perintah import. Python sudah punya banyak modul bawaan, misal math dan random.',
    keywords: ['import', 'math', 'random', 'pip', 'modul', 'library'],
    parts: [
      {
        part: 'import math',
        role: 'Mengambil modul math supaya fungsi matematikanya bisa dipakai.',
      },
      {
        part: 'math.sqrt(16)',
        role: 'Memanggil fungsi akar kuadrat dari modul math; hasilnya 4.0.',
      },
      {
        part: 'from math import ceil',
        role: 'Mengambil satu fungsi saja supaya bisa dipanggil tanpa "math.".',
      },
      {
        part: 'pip install nama_modul',
        role: 'Perintah di terminal untuk memasang modul tambahan dari internet.',
      },
    ],
    examples: [
      {
        title: 'Memakai modul bawaan math untuk akar kuadrat dan pembulatan.',
        codeLines: [
          {
            code: 'import math',
            note: 'Ambil modul math; ditaruh di baris paling atas.',
          },
          {
            code: 'print(math.sqrt(16))',
            note: 'Akar kuadrat 16, hasilnya 4.0.',
          },
          {
            code: 'print(math.floor(3.7))',
            note: 'Bulatkan ke bawah, hasilnya 3.',
          },
          {
            code: 'from math import ceil',
            note: 'Ambil satu fungsi saja, yaitu ceil (bulat ke atas).',
          },
          {
            code: 'print(ceil(3.2))',
            note: 'Dipakai tanpa "math."; hasilnya 4.',
          },
        ],
        output: '4.0\n3\n4',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Modul adalah kumpulan fungsi yang sudah ditulis sebelumnya dan bisa dipakai di programmu dengan satu perintah import. Python sudah membawa banyak modul bawaan, dua di antaranya math dan random.',
        'import math membuat semua isi math bisa dipakai dengan awalan math. Misalnya math.sqrt(16) menghitung akar kuadrat dan hasilnya 4.0. Awalan itu menunjukkan asal fungsinya, jadi kode tetap jelas.',
        'from math import ceil mengambil satu fungsi saja, sehingga bisa dipanggil tanpa awalan: ceil(3.2) menghasilkan 4 (dibulatkan ke atas).',
        'Untuk modul yang tidak ikut bawaan Python, pemasangannya lewat terminal dengan pip install nama_modul. Perintah itu ditulis di terminal, bukan di dalam file .py; menaruhnya di file akan menghasilkan SyntaxError.',
      ],
      trace: [
        {
          line: 'import math',
          detail:
            'Modul math dimuat; setelah baris ini semua fungsinya bisa dipakai.',
        },
        {
          line: 'math.sqrt(16)',
          detail:
            'Akar kuadrat 16 = 4.0. Hasilnya desimal karena akar selalu mengembalikan float.',
        },
        { line: 'math.floor(3.7)', detail: 'Dibulatkan ke bawah → 3.' },
        {
          line: 'from math import ceil',
          detail: 'Hanya ceil yang diambil, jadi bisa dipanggil tanpa math.',
        },
        { line: 'ceil(3.2)', detail: 'Dibulatkan ke atas → 4.' },
      ],
    },
    practice: [
      {
        title: 'Hitung dengan modul math',
        goal: 'Bikin program yang menghitung akar kuadrat dan pembulatan memakai modul math.',
        steps: [
          'Buat file baru bernama pakai_math.py.',
          'Tulis import math di baris pertama.',
          'Tampilkan math.sqrt(25) dan math.floor(4.9) di dua baris.',
          'Jalankan dan cocokkan hasilnya.',
        ],
        expect: '5.0\n4',
        extra:
          'coba import random lalu print(random.randint(1, 6)); jalankan beberapa kali dan lihat angkanya berubah.',
      },
    ],
    cautions: [
      'Lupa import bikin NameError; modul math, random, dan sejenisnya harus diimpor dulu.',
      'Nama modul yang mau dipasang lewat pip harus ditulis di terminal, bukan di dalam file .py.',
    ],
  },
}

export const section: SectionModule = {
  id: 7,
  title: 'Teks, File & Error',
  summary: 'Mengolah tulisan, menyimpan ke file, dan menangani error agar program tidak berhenti.',
  lessons: [
    {
      id: '7.1',
      slug: '7-1-mengolah-teks-str',
      title: 'Mengolah Teks str',
      keywords: ['string', 'upper', 'split', 'join', 'strip'],
    },
    {
      id: '7.2',
      slug: '7-2-baca-tulis-file',
      title: 'Membaca & Menulis File',
      keywords: ['file', 'open', 'with'],
    },
    {
      id: '7.3',
      slug: '7-3-try-except',
      title: 'Menangani Error',
      keywords: ['try', 'except', 'finally'],
    },
    {
      id: '7.4',
      slug: '7-4-modul-dan-import',
      title: 'Memakai Modul & Library',
      keywords: ['import', 'math', 'random', 'pip'],
    },
  ],
  content,
}
