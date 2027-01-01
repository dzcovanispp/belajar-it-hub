import type { LessonContent, SectionModule } from '../../../types'

/** Section 5: functions. */
const content: Record<string, LessonContent> = {
  '5.1': {
    summary:
      'Fungsi membungkus beberapa baris kode dan memberinya nama supaya bisa dipanggil berulang. Fungsi void tidak memberi hasil, sedangkan fungsi dengan return mengembalikan nilai.',
    keywords: ['fungsi', 'function', 'void', 'return', 'panggil'],
    parts: [
      {
        part: 'void sapa() { ... }',
        role: 'Fungsi yang hanya menjalankan perintah dan tidak mengembalikan nilai apa pun. Seperti alat yang langsung bekerja, tanpa memberi hasil untuk disimpan.',
      },
      {
        part: 'int tambah(int a, int b)',
        role: 'Fungsi yang mengembalikan angka bertipe int memakai return. Seperti mesin hitung yang menyerahkan hasilnya ke pemakai.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tipe di depan nama harus sama dengan tipe nilai yang di-return.',
          },
        ],
      },
      {
        part: 'return a + b;',
        role: 'Mengirim hasil hitungan ke bagian yang memanggil fungsi. Seperti menyerahkan jawaban setelah soal selesai dikerjakan.',
      },
      {
        part: 'tambah(2, 3)',
        role: 'Memanggil fungsi, hasilnya 5 dan bisa langsung dicetak atau disimpan. Seperti menekan tombol alat dan langsung memakai keluarannya.',
      },
    ],
    examples: [
      {
        title: 'Dua fungsi: satu mencetak teks, satu mengembalikan hasil hitungan.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'void sapa() {',
            note: 'Fungsi bernama sapa yang tidak mengembalikan hasil apa pun.',
          },
          {
            code: '    std::cout << "Halo\\n";',
            note: 'Perintah ini baru jalan saat sapa() dipanggil.',
          },
          {
            code: '}',
            note: 'Penutup fungsi sapa.',
          },
          {
            code: 'int tambah(int a, int b) { return a + b; }',
            note: 'Fungsi ini mengembalikan angka int; return mengirim hasil a + b ke pemanggil.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    sapa();',
            note: 'Memanggil fungsi sapa; kode di dalamnya langsung dijalankan.',
          },
          {
            code: '    std::cout << tambah(2, 3) << "\\n";',
            note: 'tambah(2, 3) dihitung dulu jadi 5, lalu dicetak.',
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
        output: 'Halo\n5',
      },
    ],
    practice: [
      {
        title: 'Fungsi luas dan keliling persegi',
        goal: 'Bikin dua fungsi yang mengembalikan luas dan keliling dari sisi persegi, lalu panggil keduanya.',
        steps: [
          'Buat file bernama persegi.cpp.',
          'Tulis int luas(int s) yang berisi return s * s;',
          'Tulis int keliling(int s) yang berisi return 4 * s;',
          'Di main, panggil keduanya dengan angka 5 lalu cetak hasilnya.',
        ],
        expect: 'Luas: 25\nKeliling: 20',
        extra:
          'tambah fungsi void garis() yang mencetak 10 tanda =, lalu panggil di antara judul dan hasil.',
      },
    ],
    cautions: [
      'Fungsi harus ditulis di luar main, bukan di dalam main.',
      'Fungsi bertipe int wajib punya return; kalau tidak, compiler memberi peringatan atau error.',
    ],
  },

  '5.2': {
    summary:
      'Parameter adalah kotak isian di fungsi, sedangkan argumen adalah nilai yang dikirim saat memanggilnya. Nilai argumen disalin ke parameter, jadi fungsi bisa bekerja dengan data berbeda tiap dipanggil.',
    keywords: ['parameter', 'argumen', 'input fungsi'],
    parts: [
      {
        part: '(std::string nama, int umur)',
        role: 'Dua parameter, nama menerima teks dan umur menerima angka. Seperti dua slot isian pada formulir pendaftaran.',
      },
      {
        part: 'salam("Budi", 17)',
        role: 'Argumen yang dikirim, "Budi" masuk ke nama dan 17 masuk ke umur. Seperti mengisi slot formulir dengan data yang sebenarnya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Jumlah argumen harus cocok dengan jumlah parameter.',
          },
        ],
      },
      {
        part: 'urutan argumen',
        role: 'Harus sama dengan urutan parameter, teks dulu baru angka. Seperti mengisi nama di kolom nama, bukan di kolom umur.',
      },
    ],
    examples: [
      {
        title: 'Mencetak salam untuk dua orang berbeda memakai satu fungsi.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <string>',
            note: 'Ambil tipe std::string supaya teks bisa disimpan di variabel.',
          },
          {
            code: 'void salam(std::string nama, int umur) {',
            note: 'Parameter nama menerima teks dan parameter umur menerima angka.',
          },
          {
            code: '    std::cout << "Halo " << nama << ", " << umur << "\\n";',
            note: 'Mencetak gabungan teks dengan isi parameter.',
          },
          {
            code: '}',
            note: 'Penutup fungsi salam.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    salam("Budi", 17);',
            note: 'Argumen "Budi" masuk ke nama dan 17 masuk ke umur.',
          },
          {
            code: '    salam("Sari", 20);',
            note: 'Pemanggilan kedua mengisi parameter dengan data berbeda.',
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
        output: 'Halo Budi, 17\nHalo Sari, 20',
      },
    ],
    practice: [
      {
        title: 'Fungsi harga total',
        goal: 'Bikin fungsi yang menerima harga dan jumlah barang, lalu mengembalikan total bayar.',
        steps: [
          'Buat file bernama total_harga.cpp.',
          'Tulis int total(int harga, int jumlah) yang berisi return harga * jumlah;',
          'Di main, panggil total(5000, 3) lalu cetak hasilnya.',
          'Panggil lagi dengan angka lain, misal total(2000, 5), dan cetak juga.',
        ],
        expect: '15000\n10000',
        extra:
          'tambah parameter ketiga double diskon, lalu hitung total - (total * diskon).',
      },
    ],
    cautions: [
      'Urutan argumen harus sama dengan urutan parameter; menukar teks dan angka bikin error compile.',
      'Jumlah argumen harus pas: dua parameter butuh dua argumen.',
    ],
  },

  '5.3': {
    summary:
      'Variabel lokal dibuat di dalam fungsi dan hanya hidup di situ. Variabel global ditulis di luar semua fungsi sehingga bisa dibaca fungsi mana pun.',
    keywords: ['lokal', 'global', 'scope', 'jangkauan'],
    parts: [
      {
        part: 'int skor = 10; (di luar main)',
        role: 'Variabel global yang bisa dibaca dan diubah semua fungsi di file itu. Seperti papan tulis di ruang bersama.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Terlalu banyak variabel global bikin kode susah dilacak.',
          },
        ],
      },
      {
        part: 'int bonus = 5; (di dalam fungsi)',
        role: 'Variabel lokal yang hanya hidup selama fungsi itu jalan lalu hilang. Seperti catatan di ruangan pribadi yang tidak terbawa keluar.',
      },
      {
        part: 'skor = skor + bonus;',
        role: 'Mengubah variabel global dari dalam fungsi, nilainya ikut berubah di main. Seperti menulis tambahan di papan tulis bersama.',
      },
    ],
    examples: [
      {
        title: 'Satu variabel global yang diubah oleh fungsi, lalu dibaca di main.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'int skor = 10;',
            note: 'Variabel global; ditulis di luar fungsi dan bisa dilihat semua fungsi.',
          },
          {
            code: 'void tambahSkor() {',
            note: 'Fungsi yang mengubah skor global.',
          },
          {
            code: '    int bonus = 5;',
            note: 'Variabel lokal; hanya hidup di dalam tambahSkor.',
          },
          {
            code: '    skor = skor + bonus;',
            note: 'skor global dipakai dan ditambah bonus lokal, hasilnya 15.',
          },
          {
            code: '}',
            note: 'Setelah keluar dari fungsi, bonus hilang.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    tambahSkor();',
            note: 'Memanggil fungsi; skor global ikut berubah jadi 15.',
          },
          {
            code: '    std::cout << skor << "\\n";',
            note: 'Yang tampil 15 karena skor bisa dibaca dari main.',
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
        output: '15',
      },
    ],
    practice: [
      {
        title: 'Penghitung sederhana',
        goal: 'Buat program yang memakai satu variabel global dan satu fungsi untuk menambah nilainya, lalu panggil tiga kali.',
        steps: [
          'Buat file bernama penghitung.cpp.',
          'Tulis int hitung = 0; di luar semua fungsi.',
          'Tulis void tambah() { hitung++; }',
          'Di main, panggil tambah() tiga kali lalu cetak hitung.',
        ],
        expect: '3',
        extra:
          'coba simpan variabel yang sama di dalam main (lokal), lalu buktikan isinya tidak ikut berubah.',
      },
    ],
    cautions: [
      'Variabel lokal yang dipakai di luar fungsinya bikin error; variabel itu sudah hilang.',
      'Terlalu banyak variabel global bikin kode susah dilacak; pakai hanya kalau memang perlu.',
    ],
  },

  '5.4': {
    summary:
      'Tanpa tanda &, fungsi menerima salinan sehingga variabel asli tidak berubah. Dengan tanda &, fungsi memakai variabel aslinya sehingga perubahannya ikut terbawa.',
    keywords: ['reference', 'pass by reference', 'salinan', 'alamat'],
    parts: [
      {
        part: 'void ubahSalinan(int x)',
        role: 'Tanpa &, x hanya salinan sehingga mengubah x tidak menyentuh variabel asli. Seperti mengedit fotokopi dokumen, aslinya tetap utuh.',
      },
      {
        part: 'void ubahAsli(int &x)',
        role: 'Dengan &, x adalah nama lain dari variabel asli pemanggil. Seperti memberi nama panggilan untuk orang yang sama.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tanda & ditulis di parameter, bukan saat memanggil fungsi.',
          },
        ],
      },
      {
        part: 'ubahAsli(a)',
        role: 'Mengirim variabel asli, jadi perubahan di dalam fungsi ikut terbawa ke a. Seperti mengubah dokumen asli, bukan fotokopinya.',
      },
    ],
    examples: [
      {
        title: 'Fungsi yang menerima salinan dan fungsi yang menerima variabel asli.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: 'void ubahSalinan(int x) { x = 99; }',
            note: 'Tanpa &, x hanya salinan; mengubah x tidak menyentuh variabel asli.',
          },
          {
            code: 'void ubahAsli(int &x) { x = 99; }',
            note: 'Dengan &, x adalah nama lain dari variabel asli pemanggil.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    int a = 1;',
            note: 'Variabel asli yang akan dicoba dikirim ke dua fungsi.',
          },
          {
            code: '    ubahSalinan(a);',
            note: 'Mengirim salinan a; nilai a tetap 1.',
          },
          {
            code: '    std::cout << a << "\\n";',
            note: 'Yang tampil 1 karena salinan tidak mengubah aslinya.',
          },
          {
            code: '    ubahAsli(a);',
            note: 'Mengirim variabel asli a; a sekarang jadi 99.',
          },
          {
            code: '    std::cout << a << "\\n";',
            note: 'Yang tampil 99 karena fungsi tadi mengubah a langsung.',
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
        output: '1\n99',
      },
    ],
    practice: [
      {
        title: 'Fungsi tukar dua angka',
        goal: 'Bikin fungsi yang menukar isi dua variabel, lalu buktikan nilainya benar-benar bertukar.',
        steps: [
          'Buat file bernama tukar.cpp.',
          'Tulis void tukar(int &a, int &b) berisi int temp = a; a = b; b = temp;',
          'Di main, buat int x = 1; int y = 2; lalu panggil tukar(x, y);',
          'Cetak x dan y, lalu jalankan.',
        ],
        expect: '2 1',
        extra:
          'hapus kedua tanda & lalu jalankan lagi; lihat bahwa nilainya tidak bertukar.',
      },
    ],
    cautions: [
      'Tanpa &, perubahan di dalam fungsi hilang begitu fungsi selesai; ini yang sering bikin bingung.',
      'Tanda & pada parameter berarti memakai variabel asli, bukan mengambil alamat seperti di pointer.',
    ],
  },
}

export const section: SectionModule = {
  id: 5,
  title: 'Fungsi',
  summary: 'Membungkus kode jadi fungsi yang bisa dipanggil berulang.',
  lessons: [
    {
      id: '5.1',
      slug: '5-1-fungsi-dasar',
      title: 'Fungsi & return',
      keywords: ['fungsi', 'void', 'return'],
    },
    {
      id: '5.2',
      slug: '5-2-parameter-argumen',
      title: 'Parameter & Argumen',
      keywords: ['parameter', 'argumen'],
    },
    {
      id: '5.3',
      slug: '5-3-lokal-global',
      title: 'Variabel Lokal & Global',
      keywords: ['lokal', 'global', 'scope'],
    },
    {
      id: '5.4',
      slug: '5-4-reference',
      title: 'Reference (&)',
      keywords: ['reference', 'salinan'],
    },
  ],
  content,
}
