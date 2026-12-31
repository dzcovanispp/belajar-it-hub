import type { LessonContent, SectionModule } from '../../../types'

/** Section 8: class & object basics (OOP). */
const content: Record<string, LessonContent> = {
  '8.1': {
    summary:
      'class adalah cetakan, sedangkan object adalah hasil jadinya yang benar-benar dipakai. Satu class bisa membuat banyak object dengan isi berbeda.',
    keywords: ['class', 'object', 'oop', 'cetakan'],
    parts: [
      {
        part: 'class Kotak { ... };',
        role: 'Membuat cetakan bernama Kotak; penutupnya wajib pakai titik koma.',
      },
      {
        part: 'public:',
        role: 'Menandai bagian yang boleh dipakai dari luar class.',
      },
      {
        part: 'int panjang = 4;',
        role: 'Data milik object; nilainya awal 4 saat object dibuat.',
      },
      {
        part: 'Kotak k;',
        role: 'Membuat satu object nyata dari cetakan Kotak.',
      },
      {
        part: 'k.panjang',
        role: 'Mengakses data milik object memakai tanda titik.',
      },
    ],
    examples: [
      {
        title: 'Class Kotak dengan dua data, lalu membuat satu object dan menghitung luasnya.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'class Kotak {',
            note: 'Cetakan bernama Kotak; huruf pertamanya biasanya besar.',
          },
          {
            code: 'public:',
            note: 'Bagian ini boleh dipakai dari luar class.',
          },
          {
            code: '    int panjang = 4;',
            note: 'Data milik Kotak, nilainya awal 4.',
          },
          {
            code: '    int lebar = 3;',
            note: 'Data kedua milik Kotak, nilainya awal 3.',
          },
          {
            code: '};',
            note: 'Penutup class wajib diakhiri titik koma.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    Kotak k;',
            note: 'Membuat satu object k dari cetakan Kotak.',
          },
          {
            code: '    std::cout << k.panjang * k.lebar << "\\n";',
            note: 'Isi object diakses dengan titik, hasilnya 12.',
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
        output: '12',
      },
    ],
    walkthrough: {
      paragraphs: [
        'class adalah cetakan, dan object adalah hasil jadinya. Cetakan hanya menjelaskan bentuk datanya; object adalah barang nyata yang benar-benar dipakai program dan punya isi sendiri.',
        'Pada contoh, Kotak punya panjang dan lebar. Saat baris Kotak k; dijalankan, satu object nyata dibuat dan kedua data itu ikut dibuat dengan nilai awalnya, panjang 4 dan lebar 3.',
        'Satu class boleh membuat banyak object. Setiap object menyimpan datanya sendiri, jadi mengubah k1.panjang tidak menyentuh k2.panjang sama sekali.',
        'Isi object diakses dengan tanda titik, seperti k.panjang. Bagian yang boleh dipakai dari luar ditandai public: dan penutup class wajib ditulis }; — tanpa public:, semua isinya dianggap private.',
      ],
      trace: [
        {
          line: 'class Kotak { ... };',
          detail:
            'Cetakan dibuat: bentuknya panjang dan lebar. Belum ada data nyata.',
        },
        {
          line: 'Kotak k;',
          detail:
            'Satu object k dibuat. Datanya langsung terisi nilai awal 4 dan 3.',
        },
        {
          line: 'k.panjang * k.lebar',
          detail: 'Mengambil kedua data dari object yang sama → 4 × 3 = 12.',
        },
        { line: 'std::cout << ... << "\\n";', detail: 'Yang tercetak 12.' },
      ],
    },
    practice: [
      {
        title: 'Dua object dari satu class',
        goal: 'Bikin class Buku berisi judul dan halaman, lalu buat dua object buku dengan isi berbeda.',
        steps: [
          'Buat file bernama dua_buku.cpp.',
          'Tulis class Buku dengan public: std::string judul; int halaman; lalu tutup dengan };',
          'Di main, buat Buku b1 dan Buku b2, isi judul dan halamannya masing-masing.',
          'Tampilkan data kedua buku, lalu jalankan.',
        ],
        expect: 'C++ Dasar 120\nPython Dasar 200',
        extra:
          'ubah halaman b1 jadi 150 lalu tampilkan lagi; b2 harus tetap sama.',
      },
    ],
    cautions: [
      'Tanpa kata public:, isi class dianggap private dan tidak bisa dipakai dari main.',
      'Class diakhiri }; seperti struct; lupa titik koma bikin error compile.',
    ],
  },

  '8.2': {
    summary:
      'class bisa berisi data dan fungsi sekaligus. Fungsi di dalam class disebut method dan bisa langsung memakai data miliknya sendiri.',
    keywords: ['method', 'atribut', 'class', 'fungsi dalam class'],
    parts: [
      {
        part: 'int nilai = 80;',
        role: 'Data milik object; bisa langsung dipakai method di dalam class.',
      },
      {
        part: 'void cetak() { ... }',
        role: 'Method: fungsi di dalam class yang bisa membaca data miliknya sendiri.',
      },
      {
        part: 's.cetak();',
        role: 'Memanggil method milik object s memakai tanda titik.',
      },
    ],
    examples: [
      {
        title: 'Class Siswa dengan data nilai dan method untuk mencetaknya.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'class Siswa {',
            note: 'Cetakan bernama Siswa.',
          },
          {
            code: 'public:',
            note: 'Semua isi di bawah ini boleh dipakai dari luar class.',
          },
          {
            code: '    int nilai = 80;',
            note: 'Data milik Siswa, nilainya awal 80.',
          },
          {
            code: '    void cetak() { std::cout << nilai << "\\n"; }',
            note: 'Method yang langsung memakai data nilai tanpa parameter.',
          },
          {
            code: '};',
            note: 'Penutup class wajib diakhiri titik koma.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    Siswa s;',
            note: 'Membuat satu object s dari cetakan Siswa.',
          },
          {
            code: '    s.cetak();',
            note: 'Memanggil method cetak milik s; hasilnya 80.',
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
        output: '80',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Fungsi yang ditulis di dalam class disebut method. Bedanya dengan fungsi biasa: method otomatis tahu object mana yang sedang dipakai, sehingga bisa langsung membaca datanya tanpa dikirimi parameter.',
        'Itu sebabnya cetak() cukup menulis std::cout << nilai, bukan menerima nilai lewat parameter. Saat s.cetak() dipanggil, method itu membaca nilai milik s.',
        'Karena method berada di dalam class, ia harus ditulis di antara kurung kurawal class. Pemanggilannya tetap di main, dengan tanda titik: s.cetak().',
        'Pola ini yang membuat class berguna: data dan cara mengolahnya disimpan di satu tempat. Kalau aturan pengolahan berubah, kamu hanya mengubah method-nya, bukan setiap tempat yang memakainya.',
      ],
      trace: [
        {
          line: 'class Siswa { ... };',
          detail: 'Class berisi data nilai dan method cetak.',
        },
        { line: 'Siswa s;', detail: 'Satu object s dibuat; nilai awalnya 80.' },
        {
          line: 's.cetak();',
          detail:
            'Program masuk ke method cetak milik s, membaca nilai = 80, lalu mencetaknya.',
        },
        {
          line: 'method selesai',
          detail:
            'Kendali kembali ke main; tidak ada lagi perintah, jadi program selesai.',
        },
      ],
    },
    practice: [
      {
        title: 'Class Nilai dengan method naik',
        goal: 'Bikin class Nilai berisi skor, dengan method naik yang menambahkan angka ke skor lalu mengembalikan totalnya.',
        steps: [
          'Buat file bernama class_nilai.cpp.',
          'Tulis class Nilai dengan public: int skor = 60;',
          'Tambah method int naik(int x) { return skor + x; }',
          'Di main, buat Nilai n; lalu tampilkan n.naik(20).',
        ],
        expect: '80',
        extra:
          'tambah method kedua void ulang() yang mengembalikan skor ke 0, lalu panggil dan cetak skornya.',
      },
    ],
    cautions: [
      'Method ditulis di dalam class, bukan di main; memanggilnya tetap di main.',
      'Method yang didefinisikan di dalam class tidak perlu diberi std:: untuk data miliknya sendiri.',
    ],
  },

  '8.3': {
    summary:
      'public berarti boleh dipakai dari luar class, sedangkan private hanya boleh dipakai dari dalam class. Tanpa ditulis, isi class di C++ otomatis private.',
    keywords: ['public', 'private', 'akses', 'enkapsulasi'],
    parts: [
      {
        part: 'int saldo = 100; (sebelum public)',
        role: 'Tanpa penanda, isi class otomatis private; hanya bisa dipakai di dalam class.',
      },
      {
        part: 'public:',
        role: 'Bagian di bawahnya boleh dipakai dari luar class, misal di main.',
      },
      {
        part: 'void tambah(int x)',
        role: 'Method public; cara resmi mengubah data private dari luar.',
      },
      {
        part: 'int lihat()',
        role: 'Method public; cara resmi membaca data private dari luar.',
      },
    ],
    examples: [
      {
        title: 'Saldo disimpan private, diubah dan dibaca lewat method public.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'class Tabungan {',
            note: 'Cetakan yang menyimpan saldo.',
          },
          {
            code: '    int saldo = 100;',
            note: 'Ditulis sebelum public, jadi ini private (hanya untuk dalam class).',
          },
          {
            code: 'public:',
            note: 'Semua isi di bawah ini boleh dipakai dari luar class.',
          },
          {
            code: '    void tambah(int x) { saldo = saldo + x; }',
            note: 'Method ini boleh dipakai main dan tetap bisa mengubah saldo private.',
          },
          {
            code: '    int lihat() { return saldo; }',
            note: 'Cara resmi membaca saldo dari luar tanpa membukanya langsung.',
          },
          {
            code: '};',
            note: 'Penutup class wajib diakhiri titik koma.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    Tabungan t;',
            note: 'Membuat satu object Tabungan.',
          },
          {
            code: '    t.tambah(50);',
            note: 'Menambah saldo lewat method public, jadi saldo jadi 150.',
          },
          {
            code: '    std::cout << t.lihat() << "\\n";',
            note: 'Membaca saldo lewat method public; yang tampil 150.',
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
        output: '150',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Di dalam class, akses data diatur dengan public dan private. Tanpa ditulis, isi class di C++ otomatis private, artinya hanya bisa dipakai dari dalam class itu sendiri.',
        'Tujuannya melindungi data dari perubahan sembarangan. saldo = 100 ditulis sebelum public:, jadi main tidak boleh mengubahnya langsung; satu-satunya jalan adalah lewat method tambah() dan lihat().',
        'Kalau kamu mencoba t.saldo = 999 dari main, compiler menolak dan menyebut bahwa saldo tidak bisa diakses karena private. Penolakan ini memang disengaja, bukan kerusakan.',
        'Ini yang disebut enkapsulasi: data dikunci, aksesnya lewat pintu resmi. Pintu itu nanti bisa diberi aturan, misalnya menolak penambahan yang membuat saldo minus.',
      ],
      trace: [
        {
          line: 'int saldo = 100; (sebelum public)',
          detail:
            'Karena ditulis sebelum public:, sifatnya private: hanya class Tabungan yang boleh menyentuhnya.',
        },
        {
          line: 'public:',
          detail:
            'Semua yang ditulis setelah baris ini boleh dipakai dari main.',
        },
        {
          line: 't.tambah(50);',
          detail:
            'Method public dijalankan, dan dari dalam class ia sah mengubah saldo: 100 + 50 = 150.',
        },
        {
          line: 't.lihat()',
          detail: 'Method public mengembalikan isi saldo → 150 tercetak.',
        },
        {
          line: 't.saldo = 999; (kalau dicoba)',
          detail:
            'Ditolak compiler karena saldo private; program tidak jadi dibuat.',
        },
      ],
    },
    practice: [
      {
        title: 'Class Kotak dengan sisi private',
        goal: 'Bikin class Kotak dengan sisi private, lalu sediakan method public untuk menghitung luasnya.',
        steps: [
          'Buat file bernama kotak_private.cpp.',
          'Tulis class Kotak dengan int sisi = 3; di bagian private.',
          'Tambah public: lalu method int luas() { return sisi * sisi; }',
          'Di main, buat Kotak k; lalu tampilkan k.luas().',
        ],
        expect: '9',
        extra:
          'coba tulis k.sisi = 5; di main lalu compile; baca pesan error yang muncul.',
      },
    ],
    cautions: [
      'Mengakses data private dari main langsung bikin error compile; itu memang disengaja.',
      'Tanpa kata public: semua isi class otomatis private, jadi method tidak bisa dipanggil dari main.',
    ],
  },

  '8.4': {
    summary:
      'Constructor adalah fungsi khusus yang otomatis jalan sekali saat object dibuat. Namanya sama dengan nama class dan tidak punya tipe kembalian.',
    keywords: ['constructor', 'inisialisasi', 'object baru'],
    parts: [
      {
        part: 'Siswa(std::string n)',
        role: 'Constructor: nama sama dengan class, tidak punya tipe kembalian.',
      },
      {
        part: '{ nama = n; }',
        role: 'Mengisi data milik object dengan nilai yang dikirim saat object dibuat.',
      },
      {
        part: 'Siswa s("Budi");',
        role: 'Membuat object sekaligus mengirim nilai ke constructor.',
      },
    ],
    examples: [
      {
        title: 'Class Siswa yang langsung mengisi nama saat object dibuat.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <string>',
            note: 'Ambil tipe std::string supaya teks bisa disimpan.',
          },
          {
            code: 'class Siswa {',
            note: 'Cetakan bernama Siswa.',
          },
          {
            code: 'public:',
            note: 'Semua isi di bawah ini boleh dipakai dari luar class.',
          },
          {
            code: '    std::string nama;',
            note: 'Data untuk menyimpan nama.',
          },
          {
            code: '    Siswa(std::string n) { nama = n; }',
            note: 'Constructor: nama sama dengan class dan langsung mengisi nama.',
          },
          {
            code: '};',
            note: 'Penutup class wajib diakhiri titik koma.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    Siswa s("Budi");',
            note: 'Membuat object s; argumen "Budi" masuk ke constructor.',
          },
          {
            code: '    std::cout << s.nama << "\\n";',
            note: 'Yang tampil Budi karena constructor sudah mengisinya.',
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
        output: 'Budi',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Constructor adalah fungsi khusus yang otomatis dijalankan sekali saat object dibuat. Namanya harus sama persis dengan nama class, dan ia tidak punya tipe kembalian.',
        'Gunanya memastikan object tidak pernah lahir dalam keadaan kosong. Pada contoh, nama langsung terisi saat object dibuat, jadi tidak ada saat di mana Siswa ada tanpa nama.',
        'Menulis Siswa s("Budi") membuat object sekaligus mengirim Budi ke constructor. Constructor menyalin nilai itu ke data nama milik object tersebut.',
        'Constructor bukan void. Menulis void Siswa(...) membuatnya dianggap fungsi biasa, sehingga Siswa s("Budi"); tidak lagi memanggilnya dan program gagal atau nama tetap kosong.',
      ],
      trace: [
        {
          line: 'Siswa(std::string n) { nama = n; }',
          detail:
            'Constructor didefinisikan di dalam class, nama sama dengan class.',
        },
        {
          line: 'Siswa s("Budi");',
          detail:
            'Object dibuat, lalu constructor langsung dijalankan dengan n = "Budi".',
        },
        {
          line: 'nama = n;',
          detail:
            'Data nama milik object s terisi Budi sebelum baris berikutnya dijalankan.',
        },
        {
          line: 'std::cout << s.nama',
          detail:
            'Yang tercetak Budi, bukti constructor sudah mengisi datanya.',
        },
      ],
    },
    practice: [
      {
        title: 'Class Buku dengan constructor',
        goal: 'Bikin class Buku yang langsung mengisi halaman saat object dibuat, lalu tampilkan isinya.',
        steps: [
          'Buat file bernama buku_ctor.cpp.',
          'Tulis class Buku dengan public: int halaman; dan constructor Buku(int h) { halaman = h; }',
          'Di main, buat Buku b(120);',
          'Tampilkan b.halaman, lalu jalankan.',
        ],
        expect: '120',
        extra:
          'buat object kedua Buku b2(250); lalu tampilkan juga, buktikan tiap object simpan nilainya sendiri.',
      },
    ],
    cautions: [
      'Constructor tidak punya tipe kembalian, jadi tulis Siswa(std::string n), bukan void Siswa(...).',
      'Nama constructor harus sama persis dengan nama class, termasuk huruf besar-kecilnya.',
    ],
  },
}

export const section: SectionModule = {
  id: 8,
  title: 'Dasar Class & Object (OOP)',
  summary: 'Mengenal cara penulisan C++ modern untuk bikin kode besar lebih teratur.',
  lessons: [
    {
      id: '8.1',
      slug: '8-1-class-object',
      title: 'Apa itu class dan object?',
      keywords: ['class', 'object', 'oop'],
    },
    {
      id: '8.2',
      slug: '8-2-data-dan-fungsi-class',
      title: 'Data & Fungsi di Dalam class',
      keywords: ['method', 'atribut', 'class'],
    },
    {
      id: '8.3',
      slug: '8-3-public-private',
      title: 'Akses public dan private',
      keywords: ['public', 'private', 'akses', 'enkapsulasi'],
    },
    {
      id: '8.4',
      slug: '8-4-constructor',
      title: 'Constructor',
      keywords: ['constructor', 'inisialisasi'],
    },
  ],
  content,
}
