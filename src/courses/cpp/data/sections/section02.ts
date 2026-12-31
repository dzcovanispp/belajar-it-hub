import type { LessonContent, SectionModule } from '../../../types'

/** Section 2: storing data & basic arithmetic. */
const content: Record<string, LessonContent> = {
  '2.1': {
    summary:
      'Variabel adalah kotak bernama untuk menyimpan data. Isinya bisa diganti kapan saja saat program berjalan.',
    keywords: ['variabel', 'variable', 'int', 'assignment'],
    parts: [
      {
        part: 'int umur = 17;',
        role: 'Membuat kotak bernama umur bertipe angka bulat, lalu mengisinya 17.',
      },
      {
        part: 'umur = 18;',
        role: 'Mengganti isi umur jadi 18; nilai lama langsung tertimpa.',
      },
      {
        part: '<< umur',
        role: 'Mencetak isi variabel ke layar, bukan namanya.',
      },
    ],
    examples: [
      {
        title: 'Membuat dua variabel, mengganti isinya, lalu menampilkannya.',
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
            code: '    int umur = 17;',
            note: 'Buat variabel bernama umur bertipe int (angka bulat) dan isi 17.',
          },
          {
            code: '    umur = 18;',
            note: 'Ganti isi umur jadi 18; isi lama tertimpa.',
          },
          {
            code: '    int harga = 2500;',
            note: 'Buat variabel lain bernama harga dan isi 2500.',
          },
          {
            code: '    std::cout << "Umur: " << umur << "\\n";',
            note: 'Tampilkan isi umur, hasilnya 18.',
          },
          {
            code: '    std::cout << "Harga: " << harga << "\\n";',
            note: 'Tampilkan isi harga, hasilnya 2500.',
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
        output: 'Umur: 18\nHarga: 2500',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Variabel adalah tempat menyimpan nilai di memori, diberi nama supaya bisa dipakai lagi nanti. Saat kamu menulis int umur = 17; komputer menyediakan satu ruang kecil, menamainya umur, dan menaruh angka 17 di dalamnya.',
        'Tanda = bukan "sama dengan" seperti di pelajaran matematika, tapi perintah "isi dengan". Arahnya selalu dari kanan ke kiri: hitung dulu yang di sebelah kanan, lalu simpan hasilnya ke nama di sebelah kiri.',
        'Kalau nama yang sama diisi lagi, nilai lamanya hilang dan tergantikan. Baris umur = 18; tidak membuat variabel kedua, hanya menimpa isi kotak yang sudah ada. Angka 17 tidak bisa diambil lagi setelah itu.',
        'Nama variabel harus satu kata tanpa spasi, tidak diawali angka, dan huruf besar-kecilnya berbeda arti. umur, Umur, dan umur2 adalah tiga nama berbeda; salah besar-kecil seperti ini sering bikin program gagal karena variabelnya dianggap belum pernah dibuat.',
      ],
      trace: [
        {
          line: 'int umur = 17;',
          detail:
            'Sediakan satu ruang bernama umur bertipe angka bulat, isinya 17.',
        },
        {
          line: 'umur = 18;',
          detail:
            'Isi kotak yang sama ditimpa: sekarang umur berisi 18, angka 17 hilang.',
        },
        {
          line: 'int harga = 2500;',
          detail: 'Kotak baru bernama harga, terpisah dari umur, isinya 2500.',
        },
        {
          line: 'std::cout << "Umur: " << umur',
          detail:
            'Yang dicetak isi kotaknya (18), bukan namanya. Baris di layar jadi Umur: 18.',
        },
      ],
    },
    practice: [
      {
        title: 'Kartu data diri',
        goal: 'Bikin program yang menyimpan umur di satu variabel, mengubah isinya, lalu menampilkan hasil akhirnya.',
        steps: [
          'Buat file bernama data_diri.cpp.',
          'Buat variabel int umur, isi dengan umur kamu sekarang.',
          'Buat variabel int umur_besok = umur, lalu ganti umur jadi umur + 1.',
          'Tampilkan keduanya dengan std::cout, lalu compile dan jalankan.',
        ],
        expect: 'Umur: 18',
        extra:
          'tambah satu variabel std::string hobi, isi dengan hobimu, lalu tampilkan di baris baru.',
      },
    ],
    cautions: [
      'Nama variabel tidak boleh ada spasi atau diawali angka; pakai umur_saya, bukan umur saya atau 1umur.',
      'Huruf besar-kecil dibedakan: umur dan Umur dianggap dua variabel berbeda.',
    ],
  },

  '2.2': {
    summary:
      'Setiap data punya jenis: angka bulat, desimal, huruf, benar/salah, atau teks. Salah pilih jenis bikin hasil program keliru.',
    keywords: ['tipe data', 'int', 'double', 'bool', 'string'],
    parts: [
      {
        part: 'int',
        role: 'Untuk angka bulat, misal 3, 17, -5. Tidak bisa menyimpan koma.',
      },
      {
        part: 'double',
        role: 'Untuk angka desimal, misal 2.5 atau 3.14; pakai titik, bukan koma.',
      },
      {
        part: 'bool',
        role: 'Hanya berisi dua kemungkinan: true (benar) atau false (salah).',
      },
      {
        part: 'std::string',
        role: 'Untuk teks; isinya ditulis di antara kutip dua.',
      },
    ],
    examples: [
      {
        title: 'Memakai keempat jenis data dalam satu program.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <string>',
            note: 'Ambil alat teks supaya std::string bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int jumlah = 3;',
            note: 'int untuk angka bulat, misal umur atau jumlah.',
          },
          {
            code: '    double harga = 2.5;',
            note: 'double untuk angka desimal; pakai titik (2.5), bukan koma.',
          },
          {
            code: '    bool lulus = true;',
            note: 'bool hanya berisi true (benar) atau false (salah).',
          },
          {
            code: '    std::string nama = "Budi";',
            note: 'std::string untuk teks, ditulis di antara kutip dua.',
          },
          {
            code: '    std::cout << nama << " " << jumlah << " " << harga << " " << lulus << "\\n";',
            note: 'Semua isi dicetak berurutan; bool tampil 1 untuk true dan 0 untuk false.',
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
        output: 'Budi 3 2.5 1',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Tipe data menentukan dua hal sekaligus: bentuk nilai yang boleh masuk dan berapa besar ruang yang dipakai di memori. int untuk angka bulat, double untuk angka desimal, bool untuk benar atau salah, std::string untuk teks.',
        'Kalau nilainya tidak cocok dengan tipe, ada yang hilang tanpa peringatan. Menyimpan 2.5 ke int menghasilkan 2, bukan 2.5 dan bukan 3: bagian setelah titik dibuang, tidak dibulatkan.',
        'bool hanya punya dua keadaan, dan saat dicetak dengan std::cout tampil sebagai 1 (true) atau 0 (false). Inilah kenapa baris terakhir contoh menampilkan Budi 3 2.5 1.',
        'std::string dipakai untuk teks dan butuh #include <string>. char hanya muat satu huruf, jadi tidak bisa menyimpan nama seperti Budi. Untuk angka desimal, pemisahnya titik (2.5); menulis 2,5 membuat compiler membaca angka 2 lalu tersandung koma.',
      ],
      trace: [
        { line: 'int jumlah = 3;', detail: 'Ruang angka bulat berisi 3.' },
        {
          line: 'double harga = 2.5;',
          detail:
            'Ruang angka desimal berisi 2.5; titik adalah pemisah desimalnya.',
        },
        {
          line: 'bool lulus = true;',
          detail:
            'Ruang berisi keadaan benar. Nilainya bisa dicek, bukan dihitung.',
        },
        {
          line:
            'std::cout << nama << " " << jumlah << " " << harga << " " << lulus',
          detail:
            'Semua dicetak berurutan dengan pemisah spasi. bool tampil sebagai angka, jadi hasilnya Budi 3 2.5 1.',
        },
      ],
    },
    practice: [
      {
        title: 'Profil satu benda',
        goal: 'Pilih satu benda di meja kamu, lalu simpan datanya dalam empat variabel berbeda tipe.',
        steps: [
          'Buat file bernama profil_benda.cpp.',
          'Buat std::string nama, int jumlah, double berat, bool punya_sendiri.',
          'Isi semuanya dengan data benda pilihanmu.',
          'Tampilkan keempatnya dalam satu baris std::cout, lalu jalankan.',
        ],
        expect: 'Botol 2 1.5 1',
        extra:
          'tambah satu variabel bool lagi bernilai false, lalu tampilkan di baris terpisah.',
      },
    ],
    cautions: [
      'Angka desimal pakai titik (2.5), bukan koma (2,5); koma bikin program salah.',
      'Teks harus pakai std::string, bukan char; char hanya muat satu huruf.',
    ],
  },

  '2.3': {
    summary:
      'const adalah penanda bahwa isi variabel tidak boleh diubah. Cocok untuk nilai tetap seperti harga pajak atau phi.',
    keywords: ['const', 'konstanta', 'tetap'],
    parts: [
      {
        part: 'const double PI = 3.14;',
        role: 'Mengunci nilai PI sejak dibuat; tidak bisa diganti lagi.',
      },
      {
        part: 'const int BATAS_UMUR = 17;',
        role: 'Kebiasaan menulis nilai tetap dengan huruf besar semua supaya mudah dikenali.',
      },
    ],
    examples: [
      {
        title: 'Menyimpan nilai tetap dan memakainya untuk menghitung.',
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
            code: '    const double PI = 3.14;',
            note: 'const di depan berarti nilai PI dikunci sejak dibuat.',
          },
          {
            code: '    const int BATAS_UMUR = 17;',
            note: 'Kebiasaan rapi: nama nilai tetap ditulis huruf besar semua.',
          },
          {
            code: '    std::cout << "PI = " << PI << "\\n";',
            note: 'Tampilkan PI, hasilnya 3.14.',
          },
          {
            code: '    std::cout << "Batas umur = " << BATAS_UMUR << "\\n";',
            note: 'Tampilkan batas umur, hasilnya 17.',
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
        output: 'PI = 3.14\nBatas umur = 17',
      },
    ],
    walkthrough: {
      paragraphs: [
        'const menandai bahwa nilai tidak boleh diganti setelah diisi. Ini bukan sekadar catatan: kalau ada baris yang mencoba menimpanya, compiler menolak dan program tidak jadi dibuat sama sekali.',
        'Gunanya mencegah salah ketik yang merusak hitungan. Kalau tarif pajak 0.11 ditulis ulang di dua belas tempat lalu satu tempat salah jadi 0.10, hasilnya meleset dan susah dicari. Dengan const, nilai itu hanya ditulis sekali lalu dipakai lewat namanya.',
        'const harus langsung diberi nilai saat dibuat. Menulis const int batas; tanpa angka akan ditolak, karena setelah baris itu nilainya sudah tidak boleh diisi lagi, jadi tidak ada cara mengisinya.',
        'Kebiasaan penulisannya: nama nilai tetap memakai huruf besar semua, seperti PI dan BATAS_UMUR. Saat membaca kode, kamu langsung tahu itu angka yang tidak akan berubah di tengah program.',
      ],
      trace: [
        {
          line: 'const double PI = 3.14;',
          detail:
            'Nilai 3.14 dikunci pada nama PI. Setelah baris ini, PI tidak bisa diisi ulang.',
        },
        {
          line: 'const int BATAS_UMUR = 17;',
          detail: 'Nilai tetap kedua, terpisah dari PI.',
        },
        {
          line: 'std::cout << "PI = " << PI',
          detail: 'PI dibaca seperti variabel biasa, hasilnya 3.14.',
        },
        {
          line: 'PI = 3.15; (kalau dicoba)',
          detail:
            'Compiler menolak dengan pesan yang menyebut read-only variable. Karena batal dibuat, program tidak pernah berjalan dengan nilai yang salah.',
        },
      ],
    },
    practice: [
      {
        title: 'Kalkulator diskon tetap',
        goal: 'Buat program yang menghitung harga setelah diskon 10% memakai nilai diskon const.',
        steps: [
          'Buat file bernama diskon.cpp.',
          'Buat const double DISKON = 0.10; dan double harga = 50000;',
          'Hitung double bayar = harga - (harga * DISKON);',
          'Tampilkan bayar, lalu compile dan jalankan.',
        ],
        expect: 'Yang dibayar: 45000',
        extra:
          'coba ubah DISKON jadi 0.2, compile, lalu baca pesan error yang muncul.',
      },
    ],
    cautions: [
      'Mengubah nilai const bikin program gagal di-compile; ini disengaja agar nilai penting tidak rusak.',
      'Nilai const tetap diisi saat dibuat, jadi tulis const int batas = 70; bukan const int batas;',
    ],
  },

  '2.4': {
    summary:
      'std::cin mengambil data yang diketik pengguna ke dalam variabel. Untuk teks panjang yang ada spasinya, pakai std::getline.',
    keywords: ['cin', 'input', 'getline', 'ignore'],
    parts: [
      {
        part: 'std::cin >> umur',
        role: 'Menunggu pengguna mengetik lalu menyimpan angkanya ke variabel umur.',
      },
      {
        part: 'std::cin.ignore()',
        role: 'Membuang sisa Enter setelah angka supaya getline di bawahnya tidak kosong.',
      },
      {
        part: 'std::getline(std::cin, nama)',
        role: 'Membaca satu baris penuh, termasuk spasi, lalu menyimpannya ke variabel nama.',
      },
    ],
    examples: [
      {
        title: 'Membaca umur dan nama lengkap dari keyboard, lalu menampilkannya.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cin dan std::cout bisa dipakai.',
          },
          {
            code: '#include <string>',
            note: 'Ambil alat teks untuk std::string dan std::getline.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int umur;',
            note: 'Siapkan kotak angka bernama umur.',
          },
          {
            code: '    std::cin >> umur;',
            note: 'Tunggu ketikan pengguna lalu simpan angkanya ke umur.',
          },
          {
            code: '    std::cin.ignore();',
            note: 'Buang sisa Enter setelah angka supaya getline tidak membaca baris kosong.',
          },
          {
            code: '    std::string nama;',
            note: 'Siapkan kotak teks bernama nama.',
          },
          {
            code: '    std::getline(std::cin, nama);',
            note: 'Baca satu baris penuh, termasuk spasi, ke dalam nama.',
          },
          {
            code: '    std::cout << nama << " " << umur << "\\n";',
            note: 'Tampilkan nama lalu umur.',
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
        output: 'Budi Santoso 17',
      },
    ],
    walkthrough: {
      paragraphs: [
        'std::cin adalah jalur input standar. Saat baris ini dijalankan, program berhenti dan menunggu kamu mengetik lalu menekan Enter. Setelah itu, ketikanmu masuk ke variabel yang dituju dan program lanjut ke baris berikutnya.',
        'Operator >> membaca sampai bertemu spasi atau Enter. Akibatnya std::cin >> nama hanya mengambil kata pertama; kalau kamu mengetik Budi Santoso, yang tersimpan hanya Budi. Untuk teks yang ada spasinya, dipakai std::getline.',
        'std::getline membaca satu baris penuh sampai Enter, termasuk spasinya. Masalahnya, setelah std::cin >> umur, tombol Enter yang kamu tekan masih tertinggal di antrean. getline akan membaca sisa Enter itu sebagai baris kosong.',
        'std::cin.ignore() membuang sisa Enter tersebut. Urutannya harus begini: cin >> untuk angka, lalu cin.ignore(), lalu getline untuk teks. Kalau urutannya tertukar, nama jadi kosong dan biasanya bikin bingung karena programnya tidak error.',
      ],
      trace: [
        {
          line: 'std::cin >> umur;',
          detail:
            'Ketikan 17 diambil sebagai angka dan disimpan ke umur. Enter di ujung baris belum dibuang, masih menunggu di antrean.',
        },
        {
          line: 'std::cin.ignore();',
          detail:
            'Sisa Enter tadi dibuang, jadi baris berikutnya dibaca dari awal yang bersih.',
        },
        {
          line: 'std::getline(std::cin, nama);',
          detail:
            'Seluruh baris Budi Santoso masuk ke nama, spasinya ikut tersimpan.',
        },
        {
          line: 'std::cout << nama << " " << umur',
          detail: 'Hasil akhirnya Budi Santoso 17.',
        },
      ],
    },
    practice: [
      {
        title: 'Tanya nama lalu sapa',
        goal: 'Bikin program yang menanyakan nama lengkap pengguna, lalu menyapanya.',
        steps: [
          'Buat file bernama sapa.cpp.',
          'Tampilkan pertanyaan dulu: std::cout << "Nama kamu: ";',
          'Baca satu baris penuh dengan std::getline(std::cin, nama).',
          'Tampilkan "Halo " + nama, lalu jalankan dan coba ketik nama dua kata.',
        ],
        expect: 'Nama kamu: Budi Santoso\nHalo Budi Santoso',
        extra:
          'tambah satu pertanyaan lagi pakai std::cin >> untuk umur, jangan lupa cin.ignore() sebelum getline berikutnya.',
      },
    ],
    cautions: [
      'std::cin >> hanya mengambil sampai spasi; untuk nama lengkap pakai std::getline.',
      'Setelah std::cin >>, panggil std::cin.ignore() sebelum getline; kalau tidak, nama terbaca kosong.',
    ],
  },

  '2.5': {
    summary:
      'C++ bisa menghitung memakai +, -, *, /, dan % (sisa bagi). Pembagian dua angka bulat selalu membuang koma.',
    keywords: ['operator', 'aritmatika', 'modulo', 'pembagian'],
    parts: [
      {
        part: '+ - * /',
        role: 'Hitung tambah, kurang, kali, dan bagi seperti kalkulator.',
      },
      {
        part: '/ pada int',
        role: 'Pembagian angka bulat membuang koma: 7 / 2 hasilnya 3, bukan 3.5.',
      },
      {
        part: '%',
        role: 'Sisa bagi: 7 % 2 hasilnya 1. Hanya untuk angka bulat.',
      },
    ],
    examples: [
      {
        title: 'Menghitung tambah, bagi, sisa bagi, dan desimal.',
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
            code: '    int a = 7;',
            note: 'Simpan 7 di variabel a.',
          },
          {
            code: '    int b = 2;',
            note: 'Simpan 2 di variabel b.',
          },
          {
            code: '    std::cout << "Tambah: " << a + b << "\\n";',
            note: '7 + 2 = 9.',
          },
          {
            code: '    std::cout << "Bagi: " << a / b << "\\n";',
            note: '7 / 2 = 3, karena int membuang koma (bukan 3.5).',
          },
          {
            code: '    std::cout << "Sisa: " << a % b << "\\n";',
            note: '7 % 2 = 1, yaitu sisa pembagian.',
          },
          {
            code: '    double desimal = 7.0 / 2;',
            note: 'Pakai 7.0 (double) supaya hasilnya boleh desimal.',
          },
          {
            code: '    std::cout << "Desimal: " << desimal << "\\n";',
            note: 'Tampilkan hasil 3.5.',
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
        output: 'Tambah: 9\nBagi: 3\nSisa: 1\nDesimal: 3.5',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Operator +, -, *, dan / bekerja seperti di kalkulator, tapi hasilnya mengikuti tipe data yang dipakai. Kalau kedua angka int, hasilnya int; kalau salah satunya double, hasilnya double.',
        'Pembagian int membuang bagian desimal, bukan membulatkan: 7 / 2 hasilnya 3, bukan 3.5 dan bukan 4. Sisa pembagiannya bisa diambil dengan %, yaitu 7 % 2 = 1.',
        'Supaya hasil bagi keluar desimal, salah satu angkanya harus double. Menulis 7.0 / 2 membuat hasilnya 3.5 karena 7.0 sudah bertipe double, jadi seluruh pembagiannya ikut desimal.',
        'Dua hal yang sering jadi bug: % tidak bisa dipakai pada double, dan pembagian dengan angka 0 membuat program berhenti mendadak. Saat menghitung uang atau rata-rata, periksa dulu tipe dan pembaginya.',
      ],
      trace: [
        {
          line: 'a + b  →  7 + 2',
          detail: 'Hasilnya 9, tercetak sebagai Tambah: 9.',
        },
        {
          line: 'a / b  →  7 / 2',
          detail:
            'Keduanya int, jadi koma dibuang: hasilnya 3. Bukan 3.5, dan tidak dibulatkan jadi 4.',
        },
        {
          line: 'a % b  →  7 % 2',
          detail: 'Sisa pembagian: 7 = 3 × 2 + 1, jadi hasilnya 1.',
        },
        {
          line: '7.0 / 2',
          detail: 'Karena 7.0 double, pembagiannya ikut desimal: hasilnya 3.5.',
        },
      ],
    },
    practice: [
      {
        title: 'Hitung uang kembalian',
        goal: 'Bikin program yang menghitung berapa lembar uang 10.000 dan berapa sisa kembaliannya.',
        steps: [
          'Buat file bernama kembalian.cpp.',
          'Buat int uang = 45000; dan int pecahan = 10000;',
          'Hitung int lembar = uang / pecahan; dan int sisa = uang % pecahan;',
          'Tampilkan lembar dan sisa, lalu cek hasilnya.',
        ],
        expect: 'Lembar: 4\nSisa: 5000',
        extra:
          'coba bagikan dengan 7.0 dan dengan 7, bandingkan kedua hasilnya di layar.',
      },
    ],
    cautions: [
      'Pembagian dengan angka 0 bikin program crash; pastikan pembagi tidak nol.',
      '% hanya untuk angka bulat; memakai % pada double bikin gagal compile.',
    ],
  },
}

export const section: SectionModule = {
  id: 2,
  title: 'Menyimpan Data & Hitungan Dasar',
  summary: 'Menyimpan angka dan teks, menerima input, serta menghitung.',
  lessons: [
    {
      id: '2.1',
      slug: '2-1-variabel',
      title: 'Variabel',
      keywords: ['variabel', 'int', 'assignment'],
    },
    {
      id: '2.2',
      slug: '2-2-tipe-data',
      title: 'Tipe Data',
      keywords: ['tipe data', 'int', 'double', 'bool', 'string'],
    },
    {
      id: '2.3',
      slug: '2-3-const',
      title: 'Nilai Tetap (const)',
      keywords: ['const', 'konstanta'],
    },
    {
      id: '2.4',
      slug: '2-4-input-cin',
      title: 'Menerima Input (cin)',
      keywords: ['cin', 'input', 'getline'],
    },
    {
      id: '2.5',
      slug: '2-5-operator-hitung',
      title: 'Operator Hitung',
      keywords: ['operator', 'aritmatika', 'modulo'],
    },
  ],
  content,
}
