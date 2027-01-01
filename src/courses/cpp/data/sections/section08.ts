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
        role: 'Membuat cetakan bernama Kotak dan penutupnya wajib pakai titik koma. Seperti cetakan kue yang bisa dipakai berkali-kali.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Titik koma setelah } sering terlupa.',
          },
        ],
      },
      {
        part: 'public:',
        role: 'Menandai bagian yang boleh dipakai dari luar class. Seperti pintu depan yang terbuka untuk umum.',
      },
      {
        part: 'int panjang = 4;',
        role: 'Data milik object dengan nilai awal 4 saat object dibuat. Seperti isian bawaan pada sebuah formulir.',
      },
      {
        part: 'Kotak k;',
        role: 'Membuat satu object nyata dari cetakan Kotak. Seperti mencetak satu kue dari cetakannya.',
      },
      {
        part: 'k.panjang',
        role: 'Mengakses data milik object memakai tanda titik. Seperti memeriksa satu bagian pada kue yang sudah jadi.',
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
        role: 'Data milik object yang bisa langsung dipakai method di dalam class. Seperti isi lemari yang hanya bisa dibuka dari dalam ruangan.',
      },
      {
        part: 'void cetak() { ... }',
        role: 'Method, yaitu fungsi di dalam class yang bisa membaca data miliknya sendiri. Seperti kemampuan yang menempel pada object.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Method ditulis di dalam class, bukan di dalam main.',
          },
        ],
      },
      {
        part: 's.cetak();',
        role: 'Memanggil method milik object s memakai tanda titik. Seperti meminta object melakukan kemampuannya.',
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
        role: 'Tanpa penanda, isi class otomatis private dan hanya bisa dipakai di dalam class. Seperti laci pribadi yang tidak bisa dibuka tamu.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Bagian setelah public: tetap public sampai ada penanda lain.',
          },
        ],
      },
      {
        part: 'public:',
        role: 'Bagian di bawahnya boleh dipakai dari luar class, misalnya di main. Seperti pintu depan yang sengaja dibuka.',
      },
      {
        part: 'void tambah(int x)',
        role: 'Method public yang jadi cara resmi mengubah data private dari luar. Seperti petugas yang menerima titipan lewat loket.',
      },
      {
        part: 'int lihat()',
        role: 'Method public yang jadi cara resmi membaca data private dari luar. Seperti melihat isi laci lewat petugas, bukan membukanya sendiri.',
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
        role: 'Constructor yang namanya sama dengan class dan tidak punya tipe kembalian. Seperti penyiapan awal saat barang baru keluar dari cetakan.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Jangan menulis tipe kembalian di depan constructor.',
          },
        ],
      },
      {
        part: '{ nama = n; }',
        role: 'Mengisi data milik object dengan nilai yang dikirim saat object dibuat. Seperti mengisi formulir tepat setelah barang jadi.',
      },
      {
        part: 'Siswa s("Budi");',
        role: 'Membuat object sekaligus mengirim nilai ke constructor. Seperti memesan kue dengan tulisan nama langsung saat dipesan.',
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
