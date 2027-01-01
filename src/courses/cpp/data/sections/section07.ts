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
        role: 'Variabel biasa yang isinya disimpan di satu tempat di memori. Seperti barang yang ditaruh di satu kotak dengan alamat tetap.',
      },
      {
        part: 'int &alias = umur;',
        role: 'Nama lain untuk umur, bukan variabel baru, dan alamatnya sama persis. Seperti memberi nama panggilan untuk orang yang sama.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Alias harus langsung diisi saat dibuat.',
          },
        ],
      },
      {
        part: 'alias = 20;',
        role: 'Mengubah lewat alias sama dengan mengubah umur, jadi isinya jadi 20. Seperti memanggil orang dengan nama panggilannya, orangnya tetap sama.',
      },
      {
        part: '&umur',
        role: 'Membaca alamat memori variabel, dan angkanya beda tiap komputer dan tiap program. Seperti melihat nomor rumah dari sebuah alamat.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Alamatnya tidak perlu dihafal, cukup dipakai lewat &.',
          },
        ],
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
        role: 'Variabel pointer yang isinya alamat dari sebuah angka int. Seperti kertas kecil yang bertuliskan alamat rumah.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pointer harus diisi alamat yang valid sebelum dipakai.',
          },
        ],
      },
      {
        part: '&umur',
        role: 'Mengambil alamat memori umur untuk disimpan ke pointer. Seperti mencatat alamat rumah di kertas tadi.',
      },
      {
        part: '*ptr',
        role: 'Membuka isi di alamat itu, hasilnya nilai umur sendiri. Seperti mendatangi rumah di alamat itu dan melihat isinya.',
      },
      {
        part: '*ptr = 20;',
        role: 'Mengubah isi di alamat itu sehingga umur ikut berubah. Seperti mengganti isi rumah yang alamatnya tercatat.',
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
        role: 'Membuat cetakan paket data dan penutupnya wajib pakai titik koma. Seperti menyiapkan formulir dengan beberapa kolom.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Titik koma setelah } sering terlupa.',
          },
        ],
      },
      {
        part: 'std::string nama; int umur;',
        role: 'Dua bagian di dalam paket dan masing-masing punya tipe sendiri. Seperti kolom nama dan kolom umur di formulir.',
      },
      {
        part: 'Siswa s = {"Budi", 17};',
        role: 'Membuat satu paket nyata yang isinya diisi urut sesuai bagian struct. Seperti mengisi formulir sesuai urutan kolom.',
      },
      {
        part: 's.umur = 18;',
        role: 'Mengubah satu bagian saja lewat tanda titik. Seperti memperbaiki satu kolom di formulir tanpa menulis ulang semuanya.',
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
        role: 'Membuat daftar pilihan tetap dan penutupnya juga pakai titik koma. Seperti palet warna yang isinya sudah ditentukan.',
      },
      {
        part: 'Warna w = HIJAU;',
        role: 'Variabel w hanya boleh diisi salah satu nama dari enum. Seperti memilih satu warna dari palet yang tersedia.',
      },
      {
        part: 'w == HIJAU',
        role: 'Membandingkan pilihan pakai ==, sama seperti angka biasa. Seperti mengecek apakah warna yang dipilih memang hijau.',
      },
      {
        part: 'nomor enum',
        role: 'Tiap nama punya nomor mulai 0, jadi MERAH = 0, KUNING = 1, HIJAU = 2. Seperti nomor urut pada daftar pilihan.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Pakai nama enumnya langsung, jangan bergantung pada nomornya.',
          },
        ],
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
