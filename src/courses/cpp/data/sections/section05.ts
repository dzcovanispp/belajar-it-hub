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
        role: 'Fungsi yang hanya menjalankan perintah, tidak mengembalikan nilai apa pun.',
      },
      {
        part: 'int tambah(int a, int b)',
        role: 'Fungsi yang mengembalikan angka bertipe int memakai return.',
      },
      {
        part: 'return a + b;',
        role: 'Mengirim hasil hitungan ke bagian yang memanggil fungsi.',
      },
      {
        part: 'tambah(2, 3)',
        role: 'Memanggil fungsi; hasilnya 5 dan bisa langsung dicetak atau disimpan.',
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
    walkthrough: {
      paragraphs: [
        'Fungsi adalah blok kode bernama yang baru dijalankan saat dipanggil. Kodenya ditulis sekali di luar main, tapi boleh dipanggil berkali-kali dari mana saja. Tujuannya menghindari menyalin perintah yang sama.',
        'Ada dua jenis. void berarti fungsi itu hanya melakukan sesuatu (misalnya mencetak) dan tidak memberi nilai. Tipe lain seperti int berarti fungsi wajib mengembalikan nilai lewat return; nilai itulah yang bisa dicetak atau disimpan.',
        'Saat tambah(2, 3) dipanggil, program melompat ke dalam fungsi, menjalankan isinya dengan a = 2 dan b = 3, lalu kembali ke baris pemanggilnya sambil membawa hasil 5. Setelah itu baris berikutnya di main diproses.',
        'Fungsi ditulis di luar main, biasanya di atasnya, supaya sudah dikenal saat dipanggil. Perhatikan juga: fungsi bertipe int yang lupa menulis return akan memberi hasil tidak pasti dan biasanya ditolak compiler.',
      ],
      trace: [
        {
          line: 'sapa();',
          detail:
            'Program melompat ke fungsi sapa, menjalankan cout di dalamnya, lalu kembali ke baris setelah pemanggilan.',
        },
        {
          line: 'tambah(2, 3)',
          detail:
            'Argumen 2 dan 3 disalin ke parameter a dan b. Isi fungsi mengembalikan 2 + 3 = 5.',
        },
        {
          line: 'std::cout << tambah(2, 3) << "\\n";',
          detail: 'Nilai 5 yang dikembalikan itulah yang dicetak.',
        },
        {
          line: 'return 0;',
          detail:
            'main selesai; program berhenti dan memberi kode 0 ke sistem.',
        },
      ],
    },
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
        role: 'Dua parameter: nama menerima teks, umur menerima angka.',
      },
      {
        part: 'salam("Budi", 17)',
        role: 'Argumen yang dikirim; "Budi" masuk ke nama dan 17 masuk ke umur.',
      },
      {
        part: 'urutan argumen',
        role: 'Harus sama dengan urutan parameter: teks dulu, baru angka.',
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
    walkthrough: {
      paragraphs: [
        'Parameter adalah nama kotak di definisi fungsi; argumen adalah nilai yang dikirim saat memanggilnya. Nama parameter boleh berbeda dari nama variabel di pemanggil karena isinya disalin, bukan dibagi.',
        'Penyalinan mengikuti urutan. salam("Budi", 17) berarti parameter nama diisi Budi dan umur diisi 17. Panggilan kedua salam("Sari", 20) mengisi ulang keduanya; panggilan pertama tidak terpengaruh sama sekali.',
        'Karena tipenya ditentukan di parameter, urutan dan jenis argumen harus cocok. Menukar posisi teks dan angka membuat compiler menolak, karena int tidak bisa menampung teks.',
        'Fungsi yang sama bisa dipanggil dengan data berbeda berapa kali pun. Inilah keuntungan utamanya: satu rumus ditulis sekali, lalu dipakai untuk seratus data tanpa mengubah isi fungsinya.',
      ],
      trace: [
        {
          line: 'salam("Budi", 17);',
          detail: 'nama = Budi, umur = 17 → tercetak Halo Budi, 17.',
        },
        {
          line: 'isi fungsi selesai',
          detail:
            'Parameter hilang setelah fungsi selesai; tidak ada nilainya yang tertinggal di main.',
        },
        {
          line: 'salam("Sari", 20);',
          detail: 'Parameter diisi ulang dengan data kedua → Halo Sari, 20.',
        },
        {
          line: 'jumlah argumen',
          detail:
            'Dua parameter butuh dua argumen. Kurang satu atau lebih satu sama-sama ditolak compiler.',
        },
      ],
    },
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
        role: 'Variabel global; bisa dibaca dan diubah semua fungsi di file itu.',
      },
      {
        part: 'int bonus = 5; (di dalam fungsi)',
        role: 'Variabel lokal; hanya hidup selama fungsi itu jalan lalu hilang.',
      },
      {
        part: 'skor = skor + bonus;',
        role: 'Mengubah variabel global dari dalam fungsi; nilainya ikut berubah di main.',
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
    walkthrough: {
      paragraphs: [
        'Variabel lokal dibuat di dalam fungsi dan hanya hidup di situ. Begitu fungsinya selesai, isinya hilang dan tidak bisa dipakai di tempat lain. Pada contoh, bonus hanya ada selama tambahSkor dijalankan.',
        'Variabel global ditulis di luar semua fungsi, jadi bisa dibaca dan diubah dari fungsi mana pun. skor = 10 yang ditulis di atas main bisa diubah oleh tambahSkor dan hasilnya ikut terlihat di main.',
        'Kemudahan itu juga bahayanya: kalau banyak fungsi mengubah satu variabel global, sumber perubahan nilainya susah dilacak saat kode membesar. Untuk belajar cukup tahu, tapi biasakan memakai variabel lokal dan parameter.',
        'Karena lokal otomatis hilang, perubahan di dalam fungsi tidak bocor ke luar. Ini yang membuat fungsi bisa dipakai berkali-kali dengan aman: tiap pemanggilan mulai dari keadaan bersih.',
      ],
      trace: [
        {
          line: 'int skor = 10; di luar fungsi',
          detail:
            'Dibuat sebelum main berjalan dan bisa diakses semua fungsi di file itu.',
        },
        {
          line: 'tambahSkor() dipanggil',
          detail:
            'Di dalamnya bonus lokal dibuat bernilai 5, lalu skor = 10 + 5 = 15.',
        },
        {
          line: 'fungsi selesai',
          detail:
            'bonus hilang; main tidak bisa memakainya lagi, tapi skor tetap 15 karena disimpan di variabel global.',
        },
        { line: 'std::cout << skor', detail: 'Yang tampil 15.' },
      ],
    },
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
        role: 'Tanpa &: x hanya salinan; mengubah x tidak menyentuh variabel asli.',
      },
      {
        part: 'void ubahAsli(int &x)',
        role: 'Dengan &: x adalah nama lain dari variabel asli pemanggil.',
      },
      {
        part: 'ubahAsli(a)',
        role: 'Mengirim variabel asli; perubahan di dalam fungsi ikut terbawa ke a.',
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
    walkthrough: {
      paragraphs: [
        'Secara bawaan C++ mengirim salinan: nilai variabel disalin ke parameter, dan fungsi bekerja dengan salinan itu. Mengubah salinan tidak menyentuh variabel asli di pemanggil.',
        'Tanda & pada parameter mengubah aturan itu. Parameter bukan lagi salinan, melainkan nama lain dari variabel asli, sehingga mengubah parameter sama dengan mengubah variabel pemanggilnya.',
        'Contohnya jelas: ubahSalinan(a) mengubah salinan x menjadi 99, tapi a tetap 1. ubahAsli(a) membuat x menunjuk a sehingga a ikut menjadi 99.',
        'Kegunaannya dua: fungsi bisa benar-benar mengubah data pemanggil (misalnya tukar dua nilai), dan data besar tidak perlu disalin ulang (misalnya teks panjang) sehingga lebih hemat. Ingat saja: & berarti memakai variabel aslinya.',
      ],
      trace: [
        { line: 'int a = 1;', detail: 'Variabel asli di main berisi 1.' },
        {
          line: 'ubahSalinan(a)',
          detail:
            'Nilai 1 disalin ke x. Fungsi mengubah x jadi 99, tapi a tetap 1.',
        },
        {
          line: 'std::cout << a',
          detail: 'Yang tampil 1, bukti bahwa salinan tidak mengubah aslinya.',
        },
        {
          line: 'ubahAsli(a)',
          detail:
            'Kali ini x adalah nama lain dari a, jadi x = 99 langsung mengubah a.',
        },
        { line: 'std::cout << a', detail: 'Yang tampil 99.' },
      ],
    },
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
