import type { LessonContent, SectionModule } from '../../../types'

/** Section 7: memory, pointers & structs. */
const content: Record<string, LessonContent> = {
  '7.1': {
    summary:
      'Setiap variabel disimpan di satu tempat di memori yang punya alamat. Reference (nama lain) memakai alamat yang sama, jadi mengubah reference sama dengan mengubah variabel aslinya.',
    keywords: ['reference', 'alamat', 'memori', '&'],
    parts: [
      {
        part: 'int umur = 17;',
        role: 'Variabel biasa; isinya disimpan di satu tempat di memori.',
      },
      {
        part: 'int &alias = umur;',
        role: 'Nama lain untuk umur; bukan variabel baru, alamatnya sama persis.',
      },
      {
        part: 'alias = 20;',
        role: 'Mengubah lewat alias sama dengan mengubah umur; isinya jadi 20.',
      },
      {
        part: '&umur',
        role: 'Membaca alamat memori variabel; angkanya beda tiap komputer dan tiap program.',
      },
    ],
    examples: [
      {
        title: 'Satu variabel dengan dua nama, lalu mencetak isi dan alamatnya.',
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
            note: 'Variabel biasa; isinya disimpan di satu tempat di memori.',
          },
          {
            code: '    int &alias = umur;',
            note: 'alias adalah nama lain untuk umur, bukan variabel baru.',
          },
          {
            code: '    alias = 20;',
            note: 'Mengubah lewat alias ikut mengubah umur, jadi umur sekarang 20.',
          },
          {
            code: '    std::cout << umur << "\\n";',
            note: 'Yang tampil 20 karena umur dan alias menunjuk tempat yang sama.',
          },
          {
            code: '    std::cout << &umur << "\\n";',
            note: 'Tanda & di depan nama memberi alamat memorinya; angkanya beda tiap komputer.',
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
        output: '20\n0x7ffd...',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Memori komputer itu seperti deretan kotak bernomor, dan nomor kotak itu disebut alamat. Setiap variabel menempati satu atau beberapa kotak. Alamatnya bisa dilihat dengan menaruh tanda & di depan nama variabel.',
        'Variabel int biasanya memakai 4 byte, dan alamat yang tercetak adalah alamat byte pertamanya. Angkanya panjang dan berbeda tiap kali program dijalankan, di Linux tampil seperti 0x7ffd..., karena sistem memberi tempat yang tidak selalu sama.',
        'Reference adalah nama lain untuk variabel yang sudah ada. int &alias = umur tidak membuat kotak baru; alias dan umur menunjuk alamat yang sama, jadi mengubah alias sama dengan mengubah umur.',
        'Reference harus langsung diisi saat dibuat, karena ia hanya nama kedua, bukan wadah baru. Kalau ditulis tanpa = umur, compiler menolak: nama itu mau menunjuk ke kotak yang mana?',
      ],
      trace: [
        {
          line: 'int umur = 17;',
          detail:
            'Beberapa byte dipesan dan nilainya diisi 17. Alamat byte pertama bisa dibaca dengan &umur.',
        },
        {
          line: 'int &alias = umur;',
          detail:
            'Tidak ada memori baru; alias hanya nama kedua untuk kotak yang sama.',
        },
        {
          line: 'alias = 20;',
          detail: '20 ditulis ke kotak itu, jadi umur juga terbaca 20.',
        },
        {
          line: 'std::cout << &umur',
          detail:
            'Yang tercetak alamat memorinya, misalnya 0x7ffd... Angka ini berubah tiap program dijalankan.',
        },
      ],
    },
    practice: [
      {
        title: 'Dua nama untuk satu angka',
        goal: 'Bikin variabel dengan dua nama, ubah lewat nama kedua, lalu buktikan nama pertama ikut berubah.',
        steps: [
          'Buat file bernama dua_nama.cpp.',
          'Buat int skor = 50; lalu int &nilai = skor;',
          'Ubah nilai = 80;',
          'Cetak skor dan cetak &skor untuk melihat alamatnya.',
        ],
        expect: '80\n0x...',
        extra:
          'cetak juga &nilai dan bandingkan: alamatnya harus sama persis dengan &skor.',
      },
    ],
    cautions: [
      'Reference wajib langsung diisi saat dibuat: int &alias = umur; bukan int &alias;',
      'Angka alamat memori berubah tiap program dijalankan; jangan dihafal.',
    ],
  },

  '7.2': {
    summary:
      'Pointer adalah variabel yang menyimpan alamat memori variabel lain. Ambil alamatnya dengan & dan baca isinya dengan tanda bintang (*).',
    keywords: ['pointer', 'alamat', 'dereference', '*', '&'],
    parts: [
      {
        part: 'int *ptr',
        role: 'Variabel pointer; isinya alamat dari sebuah angka int.',
      },
      {
        part: '&umur',
        role: 'Mengambil alamat memori umur untuk disimpan ke pointer.',
      },
      {
        part: '*ptr',
        role: 'Membuka isi di alamat itu; hasilnya nilai umur sendiri.',
      },
      {
        part: '*ptr = 20;',
        role: 'Mengubah isi di alamat itu; umur ikut berubah.',
      },
    ],
    examples: [
      {
        title: 'Pointer menunjuk umur, membaca isinya, lalu mengubahnya.',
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
            note: 'Variabel biasa berisi 17.',
          },
          {
            code: '    int *ptr = &umur;',
            note: 'ptr menyimpan alamat umur; tanda & berarti ambil alamatnya.',
          },
          {
            code: '    std::cout << *ptr << "\\n";',
            note: 'Tanda * membuka isi alamat itu, hasilnya 17.',
          },
          {
            code: '    *ptr = 20;',
            note: 'Mengubah isi lewat pointer sama dengan mengubah umur.',
          },
          {
            code: '    std::cout << umur << "\\n";',
            note: 'Yang tampil 20 karena umur sudah diubah lewat ptr.',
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
        output: '17\n20',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Pointer adalah variabel yang isinya alamat. Bedanya dengan reference: pointer punya kotak sendiri di memori, dan isinya boleh diganti untuk menunjuk variabel lain kapan saja.',
        'Dua tanda yang dipakai: & untuk mengambil alamat, dan * untuk membuka isi di alamat itu. int *ptr = &umur membuat ptr menyimpan alamat umur, sedangkan *ptr memberi nilai yang ada di alamat tersebut, yaitu 17.',
        'Menulis *ptr = 20 berarti "tulis 20 ke alamat yang kutunjuk". Karena alamat itu milik umur, umur ikut menjadi 20. Inilah cara kerja "ubah lewat alamat".',
        'Bahayanya: pointer yang belum diisi alamat tidak menunjuk ke tempat yang sah. Membukanya dengan * bisa menulis ke memori milik program lain dan membuat program crash, tanpa pesan error yang jelas.',
      ],
      trace: [
        {
          line: 'int umur = 17;',
          detail: 'Satu kotak berisi 17; alamatnya bisa diambil dengan &umur.',
        },
        {
          line: 'int *ptr = &umur;',
          detail: 'Kotak kedua (ptr) berisi alamat kotak umur, bukan angka 17.',
        },
        {
          line: 'std::cout << *ptr',
          detail: 'Tanda * membuka alamat itu → isinya 17.',
        },
        {
          line: '*ptr = 20;',
          detail:
            'Angka 20 ditulis ke alamat yang ditunjuk, jadi umur ikut berubah menjadi 20.',
        },
        {
          line: 'std::cout << umur',
          detail:
            'Yang tampil 20, bukti bahwa perubahan lewat pointer sampai ke variabel aslinya.',
        },
      ],
    },
    practice: [
      {
        title: 'Pointer menggandakan angka',
        goal: 'Bikin pointer yang menunjuk sebuah angka, lalu gandakan isinya lewat pointer itu.',
        steps: [
          'Buat file bernama gandakan.cpp.',
          'Buat int nilai = 25; dan int *p = &nilai;',
          'Tulis *p = *p * 2;',
          'Cetak nilai, lalu jalankan.',
        ],
        expect: '50',
        extra:
          'cetak p (alamat) dan &nilai, bandingkan bahwa keduanya sama.',
      },
    ],
    cautions: [
      'Pointer yang belum diisi alamat jangan langsung dibuka dengan *; program bisa crash.',
      'Tanda * punya dua arti: saat membuat pointer artinya "ini pointer", saat dipakai artinya "buka isinya".',
    ],
  },

  '7.3': {
    summary:
      'struct membungkus beberapa data berbeda tipe jadi satu paket. Isi tiap bagian diakses dengan tanda titik (.) seperti s.nama.',
    keywords: ['struct', 'paket data', 'dot', 'atribut'],
    parts: [
      {
        part: 'struct Siswa { ... };',
        role: 'Membuat cetakan paket data; penutupnya wajib pakai titik koma.',
      },
      {
        part: 'std::string nama; int umur;',
        role: 'Dua bagian di dalam paket; masing-masing punya tipe sendiri.',
      },
      {
        part: 'Siswa s = {"Budi", 17};',
        role: 'Membuat satu paket nyata; isinya diisi urut sesuai bagian struct.',
      },
      {
        part: 's.umur = 18;',
        role: 'Mengubah satu bagian saja lewat tanda titik.',
      },
    ],
    examples: [
      {
        title: 'Membuat satu paket siswa, mengganti umurnya, lalu mencetak isinya.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <string>',
            note: 'Ambil tipe std::string supaya teks bisa disimpan di dalam struct.',
          },
          {
            code: 'struct Siswa {',
            note: 'Cetakan paket data bernama Siswa.',
          },
          {
            code: '    std::string nama;',
            note: 'Bagian pertama bertipe teks untuk nama.',
          },
          {
            code: '    int umur;',
            note: 'Bagian kedua bertipe angka bulat untuk umur.',
          },
          {
            code: '};',
            note: 'Penutup struct wajib diakhiri titik koma.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    Siswa s = {"Budi", 17};',
            note: 'Membuat satu Siswa; isi di kurung kurawal urut sesuai bagian struct.',
          },
          {
            code: '    s.umur = 18;',
            note: 'Mengganti umur saja lewat tanda titik, nama tidak ikut berubah.',
          },
          {
            code: '    std::cout << s.nama << " " << s.umur << "\\n";',
            note: 'Menampilkan isi paket: Budi 18.',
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
        output: 'Budi 18',
      },
    ],
    walkthrough: {
      paragraphs: [
        'struct membungkus beberapa data yang berbeda tipe menjadi satu paket dengan satu nama. Pada contoh, satu Siswa berisi nama (teks) dan umur (angka) sekaligus, sehingga tidak perlu dua variabel terpisah.',
        'struct itu cetakan, bukan data. Baris struct Siswa { ... }; hanya mendefinisikan bentuknya. Paket nyata baru dibuat oleh Siswa s = {"Budi", 17}, dan isi kurung kurawal harus mengikuti urutan bagian struct: teks dulu, lalu angka.',
        'Isi bagiannya diakses dengan tanda titik: s.nama dan s.umur. Mengubah s.umur = 18 hanya menyentuh bagian umur, sedangkan nama tetap Budi.',
        'Penutup struct wajib diakhiri titik koma, jadi ditulis }; bukan }. Titik koma ini sering terlupa karena kurung kurawal biasa (seperti pada if) tidak memakainya, dan pesan errornya jadi membingungkan.',
      ],
      trace: [
        {
          line: 'struct Siswa { ... };',
          detail:
            'Bentuk paket didefinisikan. Belum ada data yang dibuat, hanya cetakannya.',
        },
        {
          line: 'Siswa s = {"Budi", 17};',
          detail:
            'Satu paket nyata dibuat: nama = Budi, umur = 17, sesuai urutan bagiannya.',
        },
        {
          line: 's.umur = 18;',
          detail: 'Hanya bagian umur yang diubah; nama tetap Budi.',
        },
        {
          line: 'std::cout << s.nama << " " << s.umur',
          detail: 'Hasilnya Budi 18.',
        },
      ],
    },
    practice: [
      {
        title: 'Paket data buku',
        goal: 'Bikin struct Buku berisi judul dan halaman, lalu buat satu buku dan tampilkan datanya.',
        steps: [
          'Buat file bernama buku.cpp.',
          'Tulis struct Buku dengan std::string judul; dan int halaman; lalu tutup dengan };',
          'Di main, buat Buku b = {"C++ Dasar", 120};',
          'Tampilkan b.judul dan b.halaman, lalu jalankan.',
        ],
        expect: 'C++ Dasar (120 halaman)',
        extra:
          'tambah bagian baru double harga, isi sesuai keinginan, lalu cetak juga.',
      },
    ],
    cautions: [
      'Lupa titik koma setelah } penutup struct bikin error compile yang agak membingungkan.',
      'Isi kurung kurawal harus sesuai urutan bagian struct; kalau tertukar, tipe datanya salah.',
    ],
  },

  '7.4': {
    summary:
      'enum membuat daftar nama pilihan tetap supaya kode mudah dibaca. Isinya hanya boleh dipilih dari nama yang sudah ditulis.',
    keywords: ['enum', 'pilihan tetap', 'konstanta'],
    parts: [
      {
        part: 'enum Warna { MERAH, KUNING, HIJAU };',
        role: 'Membuat daftar pilihan tetap; penutupnya juga pakai titik koma.',
      },
      {
        part: 'Warna w = HIJAU;',
        role: 'Variabel w hanya boleh diisi salah satu nama dari enum.',
      },
      {
        part: 'w == HIJAU',
        role: 'Membandingkan pilihan pakai ==, sama seperti angka biasa.',
      },
      {
        part: 'nomor enum',
        role: 'Tiap nama punya nomor mulai 0; MERAH = 0, KUNING = 1, HIJAU = 2.',
      },
    ],
    examples: [
      {
        title: 'Memilih satu warna dari daftar enum, lalu mengeceknya dengan if.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'enum Warna { MERAH, KUNING, HIJAU };',
            note: 'Daftar pilihan tetap; penutupnya juga pakai titik koma.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    Warna w = HIJAU;',
            note: 'Variabel w hanya boleh diisi salah satu nama di enum.',
          },
          {
            code: '    if (w == HIJAU) {',
            note: 'Membandingkan pilihan pakai ==, sama seperti angka biasa.',
          },
          {
            code: '        std::cout << "Jalan!\\n";',
            note: 'Blok ini jalan karena w memang HIJAU.',
          },
          {
            code: '    }',
            note: 'Penutup blok if.',
          },
          {
            code: '    std::cout << MERAH << "\\n";',
            note: 'Enum punya nomor mulai 0, jadi MERAH dicetak sebagai 0.',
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
        output: 'Jalan!\n0',
      },
    ],
    walkthrough: {
      paragraphs: [
        'enum memberi nama untuk daftar pilihan yang tetap. Daripada menulis angka 0, 1, 2 dan menghafal artinya di kepala, kode memakai nama seperti MERAH, KUNING, HIJAU yang langsung terbaca.',
        'Setiap nama tetap punya nomor mulai 0 sesuai urutan penulisannya. MERAH = 0, KUNING = 1, HIJAU = 2. Ini alasannya std::cout << MERAH mencetak 0: enum dicetak sebagai nomornya, bukan sebagai namanya.',
        'Variabel bertipe enum hanya menerima nama dari daftar itu. Ini yang membuat kode lebih aman daripada memakai int biasa, karena salah pilih nilai langsung ditolak compiler.',
        'Perbandingannya memakai == seperti angka biasa. Menulis w == HIJAU lebih jelas maksudnya daripada if (w == 2) yang mengharuskan pembaca mengingat arti angka 2.',
      ],
      trace: [
        {
          line: 'enum Warna { MERAH, KUNING, HIJAU };',
          detail:
            'Nomor otomatis: MERAH 0, KUNING 1, HIJAU 2, mengikuti urutan penulisan.',
        },
        {
          line: 'Warna w = HIJAU;',
          detail:
            'w menyimpan 2, tapi kode tetap menulis namanya supaya mudah dibaca.',
        },
        {
          line: 'if (w == HIJAU)',
          detail: '2 == 2 benar, jadi Jalan! tercetak.',
        },
        {
          line: 'std::cout << MERAH',
          detail:
            'Yang tercetak 0, karena cout mencetak nilai enum sebagai angka.',
        },
      ],
    },
    practice: [
      {
        title: 'Status lampu',
        goal: 'Bikin enum Status berisi OFF dan ON, lalu tampilkan pesan sesuai status yang dipilih.',
        steps: [
          'Buat file bernama lampu.cpp.',
          'Tulis enum Status { OFF, ON };',
          'Buat Status s = ON;',
          'Pakai if untuk mencetak "Nyala" kalau ON dan "Mati" kalau OFF, lalu jalankan.',
        ],
        expect: 'Nyala',
        extra:
          'cetak juga nilai angka dari OFF dan ON untuk melihat keduanya bernomor 0 dan 1.',
      },
    ],
    cautions: [
      'enum tidak bisa diisi angka sembarang; hanya nama yang tertulis di daftarnya.',
      'Saat mencetak enum dengan cout, yang keluar nomornya (0, 1, ...), bukan namanya.',
    ],
  },
}

export const section: SectionModule = {
  id: 7,
  title: 'Memori, Pointer, Struct',
  summary: 'Mengerti tempat data disimpan dan cara membungkus beberapa data.',
  lessons: [
    {
      id: '7.1',
      slug: '7-1-reference',
      title: 'Alamat Memori & Reference',
      keywords: ['reference', 'alamat', 'memori'],
    },
    {
      id: '7.2',
      slug: '7-2-pointer',
      title: 'Pointer',
      keywords: ['pointer', 'dereference'],
    },
    {
      id: '7.3',
      slug: '7-3-struct',
      title: 'struct',
      keywords: ['struct', 'paket data'],
    },
    {
      id: '7.4',
      slug: '7-4-enum',
      title: 'enum',
      keywords: ['enum', 'pilihan tetap'],
    },
  ],
  content,
}
