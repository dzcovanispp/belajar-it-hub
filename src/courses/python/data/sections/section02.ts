import type { LessonContent, SectionModule } from '../../../types'

/** Section 2: variables, data types & input. */
const content: Record<string, LessonContent> = {
  '2.1': {
    summary:
      'Variabel adalah nama untuk menyimpan data di dalam program. Isinya bisa dibaca dan diganti kapan saja.',
    keywords: ['variabel', 'variable', 'snake_case', 'assignment'],
    parts: [
      {
        part: 'nama = "Budi"',
        role: 'Membuat variabel bernama nama lalu mengisinya teks Budi.',
      },
      {
        part: 'umur = 17',
        role: 'Variabel tidak perlu ditulis tipenya; Python tahu isinya angka.',
      },
      {
        part: 'umur = 18',
        role: 'Mengganti isi variabel; isi lama langsung tertimpa.',
      },
      {
        part: 'snake_case',
        role: 'Kebiasaan penulisan nama variabel: huruf kecil semua, kata dipisah garis bawah, misal nama_lengkap.',
      },
    ],
    examples: [
      {
        title: 'Membuat dua variabel, mengganti isinya, lalu menampilkannya.',
        codeLines: [
          {
            code: 'nama = "Budi"',
            note: 'Buat variabel nama, isinya teks Budi.',
          },
          {
            code: 'umur = 17',
            note: 'Buat variabel umur, isinya angka 17.',
          },
          {
            code: 'umur = 18',
            note: 'Ganti isi umur jadi 18; angka 17 tertimpa.',
          },
          {
            code: 'print(nama)',
            note: 'Tampilkan isi nama, hasilnya Budi.',
          },
          {
            code: 'print(umur)',
            note: 'Tampilkan isi umur, hasilnya 18.',
          },
          {
            code: 'print("Umur:", umur)',
            note: 'Beberapa isi bisa ditampilkan sekaligus, dipisah koma.',
          },
        ],
        output: 'Budi\n18\nUmur: 18',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Variabel adalah nama yang dipasangkan ke sebuah nilai. Saat kamu menulis nama = "Budi", Python menyimpan teks Budi dan mengingatnya dengan nama nama. Setiap kali nama dipakai lagi, Python mengambil isi yang tersimpan tadi.',
        'Tanda = berarti "pasangkan nama ini dengan nilai di sebelah kanan", dihitung dari kanan ke kiri. Nama boleh dipakai ulang tanpa deklarasi seperti di C++: cukup tulis umur = 17, Python langsung tahu itu angka karena bentuk nilainya.',
        'Kalau nama yang sama dipasangkan lagi, nilai lama ditinggalkan dan diganti nilai baru. Baris umur = 18 membuat nama umur menunjuk ke 18; angka 17 tidak lagi bisa diambil lewat nama itu.',
        'Python menganjurkan nama variabel ditulis huruf kecil dengan garis bawah antar kata (snake_case), misalnya nama_lengkap, bukan namaLengkap. Nama juga tidak boleh berisi spasi atau diawali angka, dan huruf besar-kecil dibedakan.',
      ],
      trace: [
        {
          line: 'nama = "Budi"',
          detail: 'Nama nama dipasangkan dengan teks Budi.',
        },
        {
          line: 'umur = 17',
          detail:
            'Nama baru umur dipasangkan dengan angka 17. Python mengenali tipenya sebagai int dari bentuk nilainya.',
        },
        {
          line: 'umur = 18',
          detail:
            'Nama umur dipindah ke nilai 18; angka 17 tidak lagi punya nama yang menunjuk ke sana.',
        },
        {
          line: 'print(nama) lalu print(umur)',
          detail: 'Yang dicetak isinya, bukan namanya: Budi lalu 18.',
        },
      ],
    },
    practice: [
      {
        title: 'Kartu data diri',
        goal: 'Bikin program yang menyimpan nama, umur, dan hobi dalam variabel, lalu menampilkannya.',
        steps: [
          'Buat file baru bernama data_diri.py.',
          'Buat variabel nama dan hobi, isi dengan datamu (pakai tanda kutip).',
          'Buat variabel umur berisi 17, lalu variabel umur_besok = umur + 1.',
          'Tampilkan nama, umur, umur_besok, dan hobi dengan print(), lalu jalankan.',
        ],
        expect: 'Budi\n17\n18\nMain gitar',
        extra:
          'tambah variabel bernama nama_panggilan, isi dengan panggilanmu, lalu tampilkan di baris baru.',
      },
    ],
    cautions: [
      'Nama variabel tidak boleh ada spasi atau diawali angka; pakai umur_saya, bukan umur saya atau 1umur.',
      'Python membedakan huruf besar-kecil: nama dan Nama dianggap dua variabel berbeda.',
    ],
  },

  '2.2': {
    summary:
      'Setiap isi variabel punya tipe data, yaitu jenis datanya. Python membedakan angka bulat, angka desimal, teks, benar/salah, dan nilai kosong.',
    keywords: ['tipe data', 'int', 'float', 'str', 'bool', 'none'],
    parts: [
      {
        part: 'int',
        role: 'Angka bulat, misal 17 atau -5; ditulis tanpa titik.',
      },
      {
        part: 'float',
        role: 'Angka desimal, misal 165.5; pakai titik, bukan koma.',
      },
      {
        part: 'str',
        role: 'Teks; isinya ditulis di antara tanda kutip.',
      },
      {
        part: 'bool',
        role: 'Hanya dua nilai: True (benar) atau False (salah); huruf awalnya besar.',
      },
      {
        part: 'None',
        role: 'Penanda belum ada isi; dipakai kalau nilainya belum diketahui.',
      },
    ],
    examples: [
      {
        title: 'Menyimpan satu data untuk tiap jenis tipe.',
        codeLines: [
          {
            code: 'umur = 17  # int',
            note: '17 angka bulat, jadi tipenya int.',
          },
          {
            code: 'tinggi = 165.5  # float',
            note: '165.5 punya titik desimal, jadi tipenya float.',
          },
          {
            code: 'nama = "Budi"  # str',
            note: 'Teks dibungkus tanda kutip, jadi tipenya str.',
          },
          {
            code: 'lulus = True  # bool',
            note: 'True (benar) adalah nilai bool.',
          },
          {
            code: 'catatan = None',
            note: 'None artinya belum ada isi.',
          },
          {
            code: 'print(umur, tinggi, nama, lulus, catatan)',
            note: 'Semua nilai ditampilkan dalam satu baris, dipisah spasi.',
          },
        ],
        output: '17 165.5 Budi True None',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Setiap nilai di Python punya tipe, dan tipenya ditentukan oleh bentuk nilai itu, bukan oleh tulisan nama variabelnya. Angka tanpa titik bertipe int, angka bertitik float, teks berkutip str, sedangkan True dan False bertipe bool.',
        'Tipe menentukan operasi apa yang boleh dilakukan. Angka bisa ditambah, teks bisa disambung, tapi mencampur keduanya dengan + langsung menghasilkan TypeError. Karena itu penting tahu tipe data sejak awal.',
        'True dan False harus diawali huruf besar. Menulis true dengan huruf kecil membuat Python mengira itu nama variabel yang belum pernah dibuat, lalu muncul NameError.',
        'None adalah nilai khusus yang artinya "belum ada isi". Ini berbeda dari 0 dan dari teks kosong "": None menandakan data memang belum diisi, dan saat dicetak muncul sebagai kata None.',
      ],
      trace: [
        { line: 'umur = 17', detail: 'Tanpa titik, jadi int.' },
        {
          line: 'tinggi = 165.5',
          detail:
            'Ada titik desimal, jadi float. Titik adalah pemisah desimal, bukan koma.',
        },
        {
          line: 'nama = "Budi"',
          detail:
            'Dibungkus tanda kutip, jadi str meskipun isinya bisa saja berupa angka.',
        },
        {
          line: 'lulus = True',
          detail: 'bool dengan huruf awal besar; hanya boleh True atau False.',
        },
        {
          line: 'print(umur, tinggi, nama, lulus, catatan)',
          detail:
            'Semua dicetak dalam satu baris dipisah spasi: 17 165.5 Budi True None.',
        },
      ],
    },
    practice: [
      {
        title: 'Profil satu benda',
        goal: 'Pilih satu benda di meja kamu, lalu simpan datanya dalam empat variabel bertipe berbeda.',
        steps: [
          'Buat file baru bernama profil_benda.py.',
          'Buat variabel nama (str), jumlah (int), berat (float), dan punya_sendiri (bool).',
          'Isi dengan data benda pilihanmu; ingat titik untuk angka desimal.',
          'Tampilkan keempatnya dalam satu print(), lalu jalankan.',
        ],
        expect: 'Botol 2 1.5 True',
        extra:
          'tambah variabel catatan berisi None, lalu tampilkan di baris terpisah.',
      },
    ],
    cautions: [
      'Angka desimal pakai titik (1.5), bukan koma (1,5); koma malah dianggap dua angka terpisah.',
      'Tulisan True dan False diawali huruf besar; true dengan huruf kecil bikin NameError.',
    ],
  },

  '2.3': {
    summary:
      'Data bisa diubah dari satu tipe ke tipe lain. Untuk itu ada int(), float(), dan str(), sedangkan type() dipakai untuk melihat tipe sebuah data.',
    keywords: ['int()', 'float()', 'str()', 'type()', 'konversi', 'ubah tipe'],
    parts: [
      {
        part: 'int("17")',
        role: 'Mengubah teks angka jadi angka bulat supaya bisa dihitung.',
      },
      {
        part: 'float("2.5")',
        role: 'Mengubah teks angka desimal jadi float.',
      },
      {
        part: 'str(17)',
        role: 'Mengubah angka jadi teks supaya bisa disambung dengan kalimat.',
      },
      {
        part: 'type(umur)',
        role: 'Menampilkan tipe sebuah data, misal <class \'int\'>.',
      },
    ],
    examples: [
      {
        title: 'Mengubah teks angka jadi angka, lalu menghitungnya.',
        codeLines: [
          {
            code: 'umur_teks = "17"',
            note: 'Angka 17 di antara tanda kutip dianggap teks, bukan angka.',
          },
          {
            code: 'umur = int(umur_teks)',
            note: 'Ubah teks 17 jadi angka bulat int.',
          },
          {
            code: 'print(umur + 1)',
            note: 'Sekarang bisa ditambah: 17 + 1 = 18.',
          },
          {
            code: 'print("Umur saya " + str(umur))',
            note: 'Angka diubah jadi teks dulu supaya bisa disambung kalimat.',
          },
          {
            code: 'print(type(umur))',
            note: "Tipe umur adalah int; tampil sebagai <class 'int'>.",
          },
          {
            code: 'print(float("2.5"))',
            note: 'Teks desimal diubah jadi float; hasilnya 2.5.',
          },
        ],
        output: "18\nUmur saya 17\n<class 'int'>\n2.5",
      },
    ],
    walkthrough: {
      paragraphs: [
        'Python tidak mengubah tipe data sendiri saat kamu membutuhkannya. Kalau isinya teks "17" lalu mau dihitung, teks itu harus diubah dulu menjadi angka dengan int().',
        'int() membaca teks lalu mengembalikan angka bulat, float() untuk angka desimal, dan str() untuk arah sebaliknya: angka menjadi teks supaya bisa disambung ke kalimat dengan +.',
        'Fungsinya mengembalikan nilai baru, bukan mengubah variabel aslinya. Baris umur = int(umur_teks) menyimpan hasilnya ke nama umur; umur_teks tetap berisi teks "17" seperti sebelumnya.',
        'Kalau isinya bukan angka yang sah, misalnya int("lima"), Python berhenti dengan ValueError. Untuk memastikan tipe sebuah nilai sebelum diolah, pakai type(); hasilnya menampilkan keterangan seperti <class \'int\'>.',
      ],
      trace: [
        {
          line: 'umur_teks = "17"',
          detail:
            'Masih teks karena ada tanda kutipnya. Menambah 1 ke nilai ini akan menghasilkan TypeError.',
        },
        {
          line: 'umur = int(umur_teks)',
          detail:
            'int() membaca isi teks lalu mengembalikan angka 17 yang bertipe int.',
        },
        {
          line: 'print(umur + 1)',
          detail: 'Sekarang bisa dihitung: 17 + 1 = 18.',
        },
        {
          line: 'print("Umur saya " + str(umur))',
          detail:
            'str() mengubah angka 17 menjadi teks supaya bisa disambung ke kalimat; hasilnya Umur saya 17.',
        },
      ],
    },
    practice: [
      {
        title: 'Ubah teks jadi angka lalu hitung',
        goal: 'Bikin program yang mengubah teks angka jadi angka, menambahkannya, lalu menampilkan hasil dan tipenya.',
        steps: [
          'Buat file baru bernama konversi.py.',
          'Buat variabel harga_teks = "5000", lalu ubah dengan harga = int(harga_teks).',
          'Hitung total = harga * 3, lalu tampilkan total.',
          'Tampilkan juga type(total), lalu jalankan dan cocokkan hasilnya.',
        ],
        expect: "15000\n<class 'int'>",
        extra:
          'coba print("Total: " + total) tanpa str(), lihat pesan TypeError-nya, lalu perbaiki dengan str(total).',
      },
    ],
    cautions: [
      'Teks yang bukan angka, misal int("lima"), bikin ValueError; pastikan isinya angka.',
      'Menyambung teks dengan angka memakai tanda + bikin TypeError; ubah angkanya dulu pakai str().',
    ],
  },

  '2.4': {
    summary:
      'Perintah input() menunggu pengguna mengetik lalu mengambil ketikannya sebagai teks. Ketikan itu disimpan dulu ke variabel supaya bisa dipakai.',
    keywords: ['input()', 'input', 'keyboard', 'menerima input'],
    parts: [
      {
        part: 'input("Nama kamu: ")',
        role: 'Menampilkan pertanyaan lalu menunggu ketikan pengguna.',
      },
      {
        part: 'nama = input(...)',
        role: 'Hasil ketikan disimpan ke variabel nama.',
      },
      {
        part: 'int(input("Umur kamu: "))',
        role: 'Ketikan selalu berupa teks, jadi dibungkus int() kalau mau dipakai berhitung.',
      },
    ],
    examples: [
      {
        title: 'Menanyakan nama dan umur, lalu menyapa pengguna.',
        codeLines: [
          {
            code: 'nama = input("Nama kamu: ")',
            note: 'Tampilkan pertanyaan, lalu simpan ketikan ke variabel nama.',
          },
          {
            code: 'umur = int(input("Umur kamu: "))',
            note: 'Ketikan selalu teks; int() mengubahnya jadi angka.',
          },
          {
            code: 'umur_besok = umur + 1',
            note: 'Karena sudah angka, umur bisa ditambah 1.',
          },
          {
            code: 'print("Halo, " + nama + "!")',
            note: 'Sapa pengguna memakai nama yang tadi diketik.',
          },
          {
            code: 'print("Umur kamu tahun depan:", umur_besok)',
            note: 'Tampilkan hasil hitungan umur tahun depan.',
          },
        ],
        output:
          'Nama kamu: Budi\nUmur kamu: 17\nHalo, Budi!\nUmur kamu tahun depan: 18',
      },
    ],
    walkthrough: {
      paragraphs: [
        'input() menampilkan pertanyaan ke layar lalu menunggu pengguna mengetik dan menekan Enter. Ketikan itu dikembalikan sebagai hasil, dan biasanya langsung disimpan ke variabel.',
        'Yang penting: input() selalu mengembalikan teks, walaupun yang diketik hanya angka. Ketikan 17 menjadi teks "17", sehingga penjumlahan seperti umur + 1 gagal dengan TypeError.',
        'Karena itu untuk data angka dipakai int(input(...)) atau float(input(...)). Yang terjadi: input() mengambil ketikan sebagai teks, lalu int() mengubahnya menjadi angka sebelum disimpan.',
        'Kalau pengguna mengetik sesuatu yang bukan angka pada int(input(...)), muncul ValueError dan program berhenti. Untuk latihan ini itu wajar; nanti di bagian penanganan error kamu belajar cara membuatnya tidak berhenti.',
      ],
      trace: [
        {
          line: 'nama = input("Nama kamu: ")',
          detail:
            'Pertanyaan tampil, kursor menunggu. Setelah pengguna mengetik Budi lalu Enter, nama berisi teks Budi.',
        },
        {
          line: 'umur = int(input("Umur kamu: "))',
          detail:
            'Ketikan 17 masuk sebagai teks, lalu int() mengubahnya jadi angka sebelum disimpan ke umur.',
        },
        {
          line: 'umur_besok = umur + 1',
          detail: 'Karena umur sudah angka, penjumlahan berjalan: hasilnya 18.',
        },
        {
          line: 'print("Halo, " + nama + "!")',
          detail: 'Teks disambung dengan teks; hasilnya Halo, Budi!',
        },
      ],
    },
    practice: [
      {
        title: 'Tanya nama lalu sapa',
        goal: 'Bikin program yang menanyakan nama pengguna, lalu menyapanya dengan nama itu.',
        steps: [
          'Buat file baru bernama sapa.py.',
          'Minta nama dengan nama = input("Nama kamu: ").',
          'Tampilkan sapaan dengan print("Halo, " + nama + "!").',
          'Jalankan, ketik nama kamu, lalu tekan Enter.',
        ],
        expect: 'Nama kamu: Budi\nHalo, Budi!',
        extra:
          'tanya juga umur dengan int(input(...)), lalu tampilkan umur pengguna ditambah 1.',
      },
    ],
    cautions: [
      'Ketikan input() selalu bertipe teks; lupa int() bikin hitungan gagal dengan TypeError.',
      'Kurung input() harus berpasangan dengan kurung tutup; lupa satu bikin SyntaxError.',
    ],
  },

  '2.5': {
    summary:
      'Python bisa menghitung tambah, kurang, kali, bagi, dan pangkat memakai simbol operator. Ada juga // untuk bagi bulat dan % untuk sisa bagi.',
    keywords: ['operator', 'bagi', 'modulo', 'pangkat', 'matematika', '//', '%'],
    parts: [
      {
        part: '+  -  *  /',
        role: 'Tambah, kurang, kali, dan bagi biasa; hasil / selalu desimal.',
      },
      {
        part: '//',
        role: 'Bagi bulat: 7 // 2 = 3, koma desimalnya dibuang.',
      },
      {
        part: '%',
        role: 'Sisa bagi: 7 % 2 = 1, sisanya setelah dibagi.',
      },
      {
        part: '**',
        role: 'Pangkat: 7 ** 2 = 49, artinya 7 dikali dirinya 2 kali.',
      },
    ],
    examples: [
      {
        title: 'Menghitung beberapa operator lalu menampilkan hasilnya.',
        codeLines: [
          {
            code: 'a = 7',
            note: 'Simpan angka 7 di variabel a.',
          },
          {
            code: 'b = 2',
            note: 'Simpan angka 2 di variabel b.',
          },
          {
            code: 'print("Tambah:", a + b)',
            note: '7 + 2 = 9.',
          },
          {
            code: 'print("Bagi:", a / b)',
            note: '7 / 2 = 3.5; bagi biasa selalu desimal.',
          },
          {
            code: 'print("Bagi bulat:", a // b)',
            note: '7 // 2 = 3; koma desimalnya dibuang.',
          },
          {
            code: 'print("Sisa:", a % b)',
            note: '7 % 2 = 1; sisa setelah dibagi 2.',
          },
          {
            code: 'print("Pangkat:", a ** b)',
            note: '7 ** 2 = 49; artinya 7 dikuadratkan.',
          },
        ],
        output:
          'Tambah: 9\nBagi: 3.5\nBagi bulat: 3\nSisa: 1\nPangkat: 49',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Python punya empat operator hitung dasar seperti kalkulator, ditambah dua yang jarang ada di kalkulator: // untuk pembagian bulat dan % untuk sisa bagi, serta ** untuk pangkat.',
        'Pembagian dengan / selalu menghasilkan angka desimal, meskipun kedua angkanya bulat. 7 / 2 hasilnya 3.5, bukan 3. Kalau yang diinginkan hasil bulat, pakai // yang membuang bagian desimalnya menjadi 3.',
        'Sisa bagi % menjawab pertanyaan "berapa sisanya setelah dibagi". 7 % 2 = 1 karena 7 berisi tiga kali 2 (6) dan sisa 1. Ini dipakai untuk hal seperti membagi uang ke pecahan atau mengecek bilangan ganjil-genap.',
        'Dua jebakan yang sering muncul: membagi dengan nol membuat program berhenti dengan ZeroDivisionError, dan lupa bahwa / di Python tidak membuang koma seperti di C++. Kalau hasilnya harus bulat, tulis //.',
      ],
      trace: [
        { line: 'a = 7 ; b = 2', detail: 'Dua angka bulat siap dihitung.' },
        {
          line: 'a / b  →  7 / 2',
          detail: 'Bagi biasa selalu desimal: hasilnya 3.5.',
        },
        {
          line: 'a // b  →  7 // 2',
          detail: 'Bagi bulat membuang bagian desimal: hasilnya 3.',
        },
        {
          line: 'a % b  →  7 % 2',
          detail: 'Sisa pembagian: 7 = 3 × 2 + 1, jadi hasilnya 1.',
        },
        {
          line: 'a ** b  →  7 ** 2',
          detail: 'Pangkat: 7 dikali dirinya sendiri 2 kali, hasilnya 49.',
        },
      ],
    },
    practice: [
      {
        title: 'Hitung uang kembalian',
        goal: 'Bikin program yang menghitung berapa lembar uang 10.000 dan berapa sisa kembaliannya.',
        steps: [
          'Buat file baru bernama kembalian.py.',
          'Buat uang = 45000 dan pecahan = 10000.',
          'Hitung lembar = uang // pecahan dan sisa = uang % pecahan.',
          'Tampilkan lembar dan sisa, lalu jalankan.',
        ],
        expect: 'Lembar: 4\nSisa: 5000',
        extra:
          'coba bagi 7 dengan 2 memakai / dan //, bandingkan kedua hasilnya di layar.',
      },
    ],
    cautions: [
      'Pembagian dengan 0, misal 5 / 0, bikin ZeroDivisionError dan program berhenti.',
      'Di Python 7 / 2 hasilnya 3.5; pakai // kalau mau hasil bulat 3.',
    ],
  },
}

export const section: SectionModule = {
  id: 2,
  title: 'Variabel, Tipe Data & Input',
  summary: 'Belajar menyimpan data, meminta input, dan berhitung.',
  lessons: [
    {
      id: '2.1',
      slug: '2-1-variabel',
      title: 'Variabel',
      keywords: ['variabel', 'snake_case'],
    },
    {
      id: '2.2',
      slug: '2-2-tipe-data-dasar',
      title: 'Tipe Data Dasar',
      keywords: ['int', 'float', 'str', 'bool', 'none'],
    },
    {
      id: '2.3',
      slug: '2-3-mengubah-tipe-data',
      title: 'Mengubah Tipe Data',
      keywords: ['int()', 'float()', 'str()', 'type()', 'konversi'],
    },
    {
      id: '2.4',
      slug: '2-4-menerima-input',
      title: 'Menerima Input dari Keyboard',
      keywords: ['input()', 'keyboard'],
    },
    {
      id: '2.5',
      slug: '2-5-hitungan-matematika',
      title: 'Hitungan Matematika',
      keywords: ['operator', 'bagi', 'modulo', 'pangkat'],
    },
  ],
  content,
}
