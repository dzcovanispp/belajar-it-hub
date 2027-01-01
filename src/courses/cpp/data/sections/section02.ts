import type { LessonContent, SectionModule } from '../../../types'

/** Section 2: storing data & basic arithmetic. */
const content: Record<string, LessonContent> = {
  '2.1': {
    summary:
      'Variabel adalah kotak berlabel untuk menyimpan data. Isinya bisa dibaca dan diganti kapan saja saat program berjalan.',
    keywords: ['variabel', 'variable', 'int', 'assignment'],
    parts: [
      {
        part: 'int umur = 17;',
        role: 'Membuat kotak bernama umur bertipe angka bulat, lalu mengisinya 17. Seperti menyiapkan satu kotak berlabel dan langsung mengisinya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Isi harus cocok dengan tipenya, int untuk angka bulat.',
          },
        ],
      },
      {
        part: 'umur = 18;',
        role: 'Mengganti isi umur jadi 18, nilai lama langsung tertimpa. Sama seperti menukar isi kotak, isi lama tidak tersimpan lagi.',
      },
      {
        part: '<< umur',
        role: 'Mencetak isi variabel ke layar, bukan namanya. Seperti membaca isi kotak, bukan tulisan di labelnya.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Tanpa tanda kutip, yang tampil isi variabelnya.',
          },
        ],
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
      'Setiap data punya jenis: angka bulat, desimal, benar/salah, atau teks. Salah pilih jenis bikin hasil program keliru.',
    keywords: ['tipe data', 'int', 'double', 'bool', 'string'],
    parts: [
      {
        part: 'int',
        role: 'Untuk angka bulat seperti 3, 17, atau -5, tanpa koma. Anggap ini jenis kotak yang hanya menerima bilangan utuh.',
      },
      {
        part: 'double',
        role: 'Untuk angka desimal seperti 2.5 atau 3.14, memakai titik bukan koma. Seperti kotak khusus untuk angka pecahan.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pakai titik (2.5), bukan koma (2,5).',
          },
        ],
      },
      {
        part: 'bool',
        role: 'Hanya berisi dua kemungkinan: true atau false. Mirip saklar lampu, posisinya cuma nyala atau mati.',
      },
      {
        part: 'std::string',
        role: 'Untuk teks, isinya ditulis di antara kutip dua. Seperti kotak untuk menyimpan tulisan.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Butuh #include <string> supaya bisa dipakai.',
          },
        ],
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
      'const adalah penanda bahwa isi variabel tidak boleh diubah. Cocok untuk nilai tetap yang dipakai berulang, seperti pajak atau phi.',
    keywords: ['const', 'konstanta', 'tetap'],
    parts: [
      {
        part: 'const double PI = 3.14;',
        role: 'Mengunci nilai PI sejak dibuat, jadi tidak bisa diganti lagi. Seperti menulis dengan spidol permanen, bukan pensil.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Nilai const harus langsung diisi saat dibuat.',
          },
        ],
      },
      {
        part: 'const int BATAS_UMUR = 17;',
        role: 'Menulis nilai tetap dengan huruf besar semua supaya mudah dikenali. Kebiasaan ini bukan aturan wajib, tapi bikin kode lebih rapi.',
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
      'std::cin mengambil data yang diketik pengguna lalu menyimpannya ke variabel. Untuk teks yang ada spasinya, pakai std::getline.',
    keywords: ['cin', 'input', 'getline', 'ignore'],
    parts: [
      {
        part: 'std::cin >> umur',
        role: 'Menunggu pengguna mengetik lalu menyimpan angkanya ke umur. Seperti kotak surat yang menerima kiriman dari keyboard.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Hanya mengambil sampai spasi pertama.',
          },
        ],
      },
      {
        part: 'std::cin.ignore()',
        role: 'Membuang sisa Enter setelah angka supaya getline di bawahnya tidak kosong. Seperti membersihkan sisa antrean sebelum menerima kiriman berikutnya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Panggil sebelum getline setelah memakai cin >>.',
          },
        ],
      },
      {
        part: 'std::getline(std::cin, nama)',
        role: 'Membaca satu baris penuh termasuk spasi, lalu menyimpannya ke nama. Beda dengan cin >> yang berhenti di spasi pertama.',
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
      'C++ bisa menghitung memakai +, -, *, /, dan % untuk sisa bagi. Pembagian dua angka bulat selalu membuang koma.',
    keywords: ['operator', 'aritmatika', 'modulo', 'pembagian'],
    parts: [
      {
        part: '+ - * /',
        role: 'Hitung tambah, kurang, kali, dan bagi seperti kalkulator. Bedanya, hasil bagi bergantung pada jenis angkanya.',
      },
      {
        part: '/ pada int',
        role: 'Pembagian angka bulat membuang koma, jadi 7 / 2 hasilnya 3. Seperti membagi permen utuh, sisanya tidak ikut dihitung.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pakai 7.0 / 2 kalau mau hasil desimal.',
          },
        ],
      },
      {
        part: '%',
        role: 'Sisa bagi, misalnya 7 % 2 hasilnya 1. Berguna untuk tahu apakah sebuah angka habis dibagi.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Hanya untuk angka bulat.',
          },
        ],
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
