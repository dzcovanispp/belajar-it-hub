import type { LessonContent, SectionModule } from '../../../types'

/** Section 8: classes, objects & project structure. */
const content: Record<string, LessonContent> = {
  '8.1': {
    summary:
      'class adalah cetakan untuk membuat data beserta perilakunya, sedangkan object adalah hasil jadinya. Satu class bisa dipakai membuat banyak object berbeda isinya.',
    keywords: ['class', 'object', 'cetakan'],
    parts: [
      {
        part: 'class Mobil:',
        role: 'Membuat cetakan bernama Mobil, dan huruf pertamanya kapital. Seperti cetakan kue yang bisa dipakai berkali-kali.',
      },
      {
        part: '    pass',
        role: 'Isi sementara supaya class yang masih kosong tetap bisa didefinisikan. Seperti halaman kosong yang tetap dihitung ada.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'pass harus digeser 4 spasi karena isi class.',
          },
        ],
      },
      {
        part: 'mobil_a = Mobil()',
        role: 'Membuat object nyata dari cetakan Mobil. Seperti mencetak satu kue dari cetakannya.',
      },
      {
        part: 'print(type(mobil_a))',
        role: 'Menampilkan jenis object, hasilnya class Mobil. Seperti mengecek kue ini dicetak dari cetakan yang mana.',
      },
    ],
    examples: [
      {
        title: 'Membuat cetakan class lalu dua object darinya.',
        codeLines: [
          {
            code: 'class Mobil:',
            note: 'Buat cetakan bernama Mobil; isinya dibahas di materi 8.2.',
          },
          {
            code: '    pass',
            note: 'Class masih kosong, jadi ditulis pass supaya tidak error.',
          },
          {
            code: 'mobil_a = Mobil()',
            note: 'Buat object pertama dari cetakan Mobil.',
          },
          {
            code: 'mobil_b = Mobil()',
            note: 'Buat object kedua; dua-duanya tetap object bertipe Mobil.',
          },
          {
            code: 'print(type(mobil_a))',
            note: "Tampilkan jenisnya, yaitu <class '__main__.Mobil'>.",
          },
          {
            code: 'print(mobil_a == mobil_b)',
            note: 'Dua object dari cetakan yang sama tetap dianggap berbeda.',
          },
        ],
        output: "<class '__main__.Mobil'>\nFalse",
      },
    ],
    practice: [
      {
        title: 'Cetakan pertama: class Buku',
        goal: 'Bikin class kosong bernama Buku, buat dua object darinya, lalu cek tipenya.',
        steps: [
          'Buat file baru bernama buku.py.',
          'Tulis class Buku: lalu di dalamnya tulis pass (digeser 4 spasi).',
          'Buat buku_a = Buku() dan buku_b = Buku(), lalu print(type(buku_a)).',
          'Jalankan dan cocokkan tampilan tipe object-nya.',
        ],
        expect: "<class '__main__.Buku'>",
        extra:
          'coba print(buku_a) lalu lihat di alamat mana di memori object itu disimpan.',
      },
    ],
    cautions: [
      'Penamaan class diawali huruf kapital (Buku), bukan huruf kecil, supaya beda dengan variabel biasa.',
      'Membuat object lupa tanda kurung, misal buku = Buku, membuat buku menunjuk ke class-nya, bukan object baru.',
    ],
  },

  '8.2': {
    summary:
      'Method __init__ jalan otomatis tepat saat object baru dibuat. Di sanalah atribut (data milik object) diisi lewat parameter yang dikirim saat pembuatan.',
    keywords: ['init', 'atribut', 'object', 'self'],
    parts: [
      {
        part: 'def __init__(self, judul):',
        role: 'Method yang otomatis dijalankan saat object dibuat, dan namanya diapit dua garis bawah. Seperti penyiapan saat kendaraan baru keluar dari pabrik.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Garis bawahnya dua di kiri dan dua di kanan.',
          },
        ],
      },
      {
        part: '    self.judul = judul',
        role: 'Menyimpan data ke atribut milik object, dan self adalah object itu sendiri. Seperti menulis nama pemilik di barangnya.',
      },
      {
        part: 'buku_a = Buku("Python Dasar")',
        role: 'Membuat object baru sekaligus mengirim data yang mengisi atributnya. Seperti memesan buku dengan judul langsung ditentukan.',
      },
      {
        part: 'buku_a.judul',
        role: 'Membaca atribut milik object, dan titik artinya "milik". Seperti melihat judul pada buku tertentu.',
      },
    ],
    examples: [
      {
        title: 'Membuat class dengan atribut yang diisi lewat __init__.',
        codeLines: [
          {
            code: 'class Buku:',
            note: 'Cetakan bernama Buku.',
          },
          {
            code: '    def __init__(self, judul):',
            note: 'Jalan otomatis saat object dibuat; judul adalah data yang dikirim.',
          },
          {
            code: '        self.judul = judul',
            note: 'Simpan data ke atribut judul milik object ini.',
          },
          {
            code: 'buku_a = Buku("Python Dasar")',
            note: 'Buat object; data "Python Dasar" masuk ke parameter judul.',
          },
          {
            code: 'buku_b = Buku("Belajar IoT")',
            note: 'Object kedua menyimpan data berbeda.',
          },
          {
            code: 'print(buku_a.judul)',
            note: 'Ambil atribut judul milik buku_a.',
          },
          {
            code: 'print(buku_b.judul)',
            note: 'Ambil atribut judul milik buku_b.',
          },
        ],
        output: 'Python Dasar\nBelajar IoT',
      },
    ],
    practice: [
      {
        title: 'class Mahasiswa dengan atribut nama',
        goal: 'Bikin class yang menyimpan nama saat object dibuat, lalu tampilkan nama tiap object.',
        steps: [
          'Buat file baru bernama mahasiswa.py.',
          'Tulis class Mahasiswa: dengan def __init__(self, nama): lalu self.nama = nama (dua-duanya digeser 4 spasi).',
          'Buat mhs = Mahasiswa("Budi"), lalu print(mhs.nama).',
          'Jalankan dan cocokkan tampilannya.',
        ],
        expect: 'Budi',
        extra:
          'buat satu object lagi bernama Ani, lalu ganti atribut nama-nya dengan mhs.nama = "Budi Santoso" dan tampilkan lagi.',
      },
    ],
    cautions: [
      '__init__ ditulis dengan dua garis bawah di depan dan belakang; salah satu garis bikin method ini tidak dianggap init.',
      'Lupa self di parameter pertama __init__ bikin TypeError saat object dibuat.',
    ],
  },

  '8.3': {
    summary:
      'Method adalah fungsi yang ditulis di dalam class. Setiap method wajib punya self di parameter pertamanya supaya bisa memakai atribut object.',
    keywords: ['method', 'self', 'fungsi dalam class'],
    parts: [
      {
        part: 'def info(self):',
        role: 'Method buatan sendiri, dan self wajib ada di parameter pertama. Seperti kemampuan yang menempel pada object.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'self ditulis saat definisi, tapi tidak perlu diisi saat memanggil.',
          },
        ],
      },
      {
        part: '        print(self.nama, "sisa", self.stok)',
        role: 'Memakai atribut object lewat self. Seperti memakai isi lemari milik sendiri.',
      },
      {
        part: 'barang.info()',
        role: 'Memanggil method milik object, dan kurungnya tetap ditulis. Seperti meminta object melakukan kemampuannya.',
      },
    ],
    examples: [
      {
        title: 'Class dengan method untuk menampilkan dan menaikkan stok.',
        codeLines: [
          {
            code: 'class Barang:',
            note: 'Cetakan bernama Barang.',
          },
          {
            code: '    def __init__(self, nama, stok):',
            note: 'Menerima dua data: nama dan stok.',
          },
          {
            code: '        self.nama = nama',
            note: 'Simpan nama ke atribut object.',
          },
          {
            code: '        self.stok = stok',
            note: 'Simpan stok ke atribut object.',
          },
          {
            code: '    def info(self):',
            note: 'Method untuk menampilkan isi object; self wajib ada.',
          },
          {
            code: '        print(self.nama, "sisa", self.stok)',
            note: 'Tampilkan nama dan stok milik object.',
          },
          {
            code: '    def tambah_stok(self, jumlah):',
            note: 'Method yang mengubah atribut; jumlah adalah data yang dikirim.',
          },
          {
            code: '        self.stok = self.stok + jumlah',
            note: 'Tambahkan jumlah ke stok milik object ini.',
          },
          {
            code: 'barang = Barang("Beras", 5)',
            note: 'Buat object dengan stok awal 5.',
          },
          {
            code: 'barang.tambah_stok(3)',
            note: 'Panggil method untuk menambah stok 3.',
          },
          {
            code: 'barang.info()',
            note: 'Tampilkan hasilnya: stok sekarang 8.',
          },
        ],
        output: 'Beras sisa 8',
      },
    ],
    practice: [
      {
        title: 'class Barang dengan method info',
        goal: 'Bikin class yang punya nama dan stok, lalu tampilkan informasinya lewat method.',
        steps: [
          'Buat file baru bernama barang.py.',
          'Tulis class Barang: dengan __init__(self, nama, stok) yang menyimpan kedua atribut.',
          'Tambah method def info(self): yang berisi print(self.nama, self.stok).',
          'Buat barang = Barang("Beras", 5), panggil barang.info(), lalu jalankan.',
        ],
        expect: 'Beras 5',
        extra:
          'tambah method tambah_stok(self, jumlah) yang menambah self.stok, panggil dengan 3, lalu panggil info() lagi.',
      },
    ],
    cautions: [
      'Method yang didefinisikan di dalam class harus dipanggil lewat object: barang.info(), bukan info() langsung.',
      'Lupa menulis self di dalam method bikin NameError karena atribut yang dimaksud bukan milik object itu.',
    ],
  },

  '8.4': {
    summary:
      'Pewarisan membuat class turunan bisa memakai atribut dan method class induknya. Class turunan cukup menulis bagian yang berbeda saja.',
    keywords: ['pewarisan', 'inheritance', 'class turunan', 'super'],
    parts: [
      {
        part: 'class Kucing(Hewan):',
        role: 'Class Kucing mewarisi semua isi class Hewan yang ditulis di dalam kurung. Seperti anak yang mewarisi sifat orang tuanya.',
      },
      {
        part: '    def __init__(self, nama):',
        role: 'Bisa membuat __init__ sendiri kalau ada data tambahan. Seperti menambah isian baru di formulir warisan.',
      },
      {
        part: '        super().__init__(nama)',
        role: 'Memanggil __init__ milik class induk supaya atribut lamanya tetap terisi. Seperti meminta orang tua mengisi bagian formulirnya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tanpa super(), atribut dari class induk tidak terisi.',
          },
        ],
      },
      {
        part: '    def suara(self):',
        role: 'Method dengan nama sama di class turunan akan menimpa versi induknya. Seperti anak yang punya kebiasaan sendiri walau mirip orang tuanya.',
      },
    ],
    examples: [
      {
        title: 'Class turunan memakai ulang atribut induknya lalu menimpa method suara.',
        codeLines: [
          {
            code: 'class Hewan:',
            note: 'Class induk yang punya atribut nama dan method suara.',
          },
          {
            code: '    def __init__(self, nama):',
            note: 'Menerima nama saat object dibuat.',
          },
          {
            code: '        self.nama = nama',
            note: 'Simpan nama ke atribut object.',
          },
          {
            code: '    def suara(self):',
            note: 'Method suara versi umum di class induk.',
          },
          {
            code: '        print("Suara hewan")',
            note: 'Tampil kalau method ini tidak ditimpa.',
          },
          {
            code: 'class Kucing(Hewan):',
            note: 'Kucing mewarisi Hewan; semua isi Hewan ikut terbawa.',
          },
          {
            code: '    def suara(self):',
            note: 'Menulis ulang method suara; versi ini yang dipakai Kucing.',
          },
          {
            code: '        print(self.nama, "mengeong")',
            note: 'Pakai atribut nama warisan dari class induk.',
          },
          {
            code: 'kucing = Kucing("Mimi")',
            note: 'Buat object Kucing; __init__ ikut dipinjam dari Hewan.',
          },
          {
            code: 'kucing.suara()',
            note: 'Memanggil method suara versi Kucing: "Mimi mengeong".',
          },
        ],
        output: 'Mimi mengeong',
      },
      {
        title: 'Class turunan membuat __init__ sendiri dan memanggil super().',
        codeLines: [
          {
            code: 'class Hewan:',
            note: 'Class induk yang menyimpan nama hewan.',
          },
          {
            code: '    def __init__(self, nama):',
            note: 'Dijalankan otomatis saat object dibuat.',
          },
          {
            code: '        self.nama = nama',
            note: 'Simpan nama ke atribut object.',
          },
          {
            code: 'class Kucing(Hewan):',
            note: 'Kucing mewarisi semua isi class Hewan.',
          },
          {
            code: '    def __init__(self, nama):',
            note: 'Kucing punya __init__ sendiri karena menambah data baru.',
          },
          {
            code: '        super().__init__(nama)',
            note: 'Panggil __init__ milik Hewan supaya atribut nama tetap terisi.',
          },
          {
            code: '        self.jenis = "kucing"',
            note: 'Tambahkan atribut baru yang hanya dimiliki Kucing.',
          },
          {
            code: 'kucing = Kucing("Mimi")',
            note: 'Object dibuat; kedua __init__ ikut berjalan.',
          },
          {
            code: 'print(kucing.nama, kucing.jenis)',
            note: 'Atribut warisan dan atribut baru sama-sama bisa dibaca.',
          },
        ],
        output: 'Mimi kucing',
      },
    ],
    practice: [
      {
        title: 'Hewan dan Anjing',
        goal: 'Bikin class induk Hewan dan class turunan Anjing yang punya method suaranya sendiri.',
        steps: [
          'Buat file baru bernama hewan.py.',
          'Tulis class Hewan: dengan __init__(self, nama) dan method def suara(self): print("Suara hewan").',
          'Tulis class Anjing(Hewan): lalu method def suara(self): print(self.nama, "menggonggong").',
          'Buat anjing = Anjing("Rex"), panggil anjing.suara(), lalu jalankan.',
        ],
        expect: 'Rex menggonggong',
        extra:
          'buat juga dog = Hewan("X"), panggil dog.suara(), lalu lihat perbedaan hasilnya.',
      },
    ],
    cautions: [
      'Class turunan harus ditulis setelah class induknya; kalau induk belum ada, muncul NameError.',
      'Kalau menulis __init__ sendiri di class turunan dan lupa memanggil super().__init__(...), atribut milik induk tidak ikut terisi.',
    ],
  },

  '8.5': {
    summary:
      'Proyek Python yang rapi punya satu file utama yang hanya jalan saat dipanggil langsung. Bagian penting lain dipisah ke file lain, lalu modul tambahan dicatat di requirements.txt.',
    keywords: ['main', 'virtualenv', 'pip', 'requirements', 'struktur proyek'],
    parts: [
      {
        part: 'if __name__ == "__main__":',
        role: 'Hanya menjalankan baris di dalamnya saat file ini dipanggil langsung. Seperti pintu yang hanya terbuka kalau dipakai sendiri, bukan saat diimpor.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Baris ini membuat file aman dipakai sebagai modul.',
          },
        ],
      },
      {
        part: 'python3 -m venv .venv',
        role: 'Perintah terminal membuat virtualenv, yaitu wadah terpisah untuk modul proyek. Seperti menyiapkan ruang kerja sendiri.',
      },
      {
        part: 'source .venv/bin/activate',
        role: 'Perintah terminal mengaktifkan virtualenv supaya pip memakai wadah ini. Seperti masuk ke ruang kerja tadi sebelum mulai.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Ulangi perintah ini tiap membuka terminal baru.',
          },
        ],
      },
      {
        part: 'pip install nama_modul',
        role: 'Memasang modul tambahan ke virtualenv yang aktif. Seperti menambah alat ke ruang kerja.',
      },
      {
        part: 'pip freeze > requirements.txt',
        role: 'Menyimpan daftar modul terpasang ke file requirements.txt. Seperti mencatat daftar alat supaya bisa disiapkan lagi di komputer lain.',
      },
    ],
    examples: [
      {
        title: 'File utama dengan penjaga if __name__ == "__main__".',
        codeLines: [
          {
            code: 'def sapa(nama):',
            note: 'Fungsi kecil yang bisa dipakai file lain kalau diimpor.',
          },
          {
            code: '    print("Halo,", nama)',
            note: 'Tampilkan sapaan memakai parameter nama.',
          },
          {
            code: 'if __name__ == "__main__":',
            note: 'Penjaga: baris di bawahnya hanya jalan kalau file ini dipanggil langsung.',
          },
          {
            code: '    sapa("Budi")',
            note: 'Panggil fungsi saat file dijalankan dengan python3 nama_file.py.',
          },
        ],
        output: 'Halo, Budi',
      },
    ],
    practice: [
      {
        title: 'File utama dengan penjaga main',
        goal: 'Bikin file utama yang punya satu fungsi dan hanya menjalankannya saat file dipanggil langsung.',
        steps: [
          'Buat file baru bernama utama.py.',
          'Tulis fungsi def kali(a, b): yang mengembalikan a * b.',
          'Tambahkan if __name__ == "__main__": lalu di dalamnya print(kali(4, 5)) (digeser 4 spasi).',
          'Jalankan dengan python3 utama.py, lalu cocokkan hasilnya.',
        ],
        expect: '20',
        extra:
          'jalankan python3 -m venv .venv lalu pip freeze > requirements.txt; buka file itu dan lihat daftar modul yang tercatat.',
      },
    ],
    cautions: [
      'Tanda dua garis bawah dan satu garis bawah harus tepat: __name__ dan __main__; salah satu saja bikin penjaga tidak jalan.',
      'Virtualenv diaktifkan dulu sebelum pip install; kalau tidak, modul terpasang ke Python global.',
    ],
  },
}

export const section: SectionModule = {
  id: 8,
  title: 'Class, Object & Struktur Proyek',
  summary: 'Mengenal cara menulis kode Python yang rapi untuk program besar.',
  lessons: [
    {
      id: '8.1',
      slug: '8-1-class-dan-object',
      title: 'Apa itu class dan object?',
      keywords: ['class', 'object'],
    },
    {
      id: '8.2',
      slug: '8-2-init-dan-atribut',
      title: '__init__ dan Atribut Object',
      keywords: ['init', 'atribut'],
    },
    {
      id: '8.3',
      slug: '8-3-method',
      title: 'Method',
      keywords: ['method', 'self'],
    },
    {
      id: '8.4',
      slug: '8-4-pewarisan',
      title: 'Pewarisan Sederhana',
      keywords: ['pewarisan', 'inheritance'],
    },
    {
      id: '8.5',
      slug: '8-5-struktur-proyek-python',
      title: 'Struktur Proyek Python',
      keywords: ['main', 'virtualenv', 'pip', 'requirements'],
    },
  ],
  content,
}
