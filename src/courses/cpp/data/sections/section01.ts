import type { LessonContent, SectionModule } from '../../../types'

/** Section 1: first contact & the first program. */
const content: Record<string, LessonContent> = {
  '1.1': {
    summary:
      'C++ adalah bahasa untuk memberi perintah ke komputer. Sebelum program bisa jalan, kode C++ diterjemahkan dulu oleh compiler jadi bahasa yang dimengerti mesin.',
    keywords: ['cpp', 'compiler', 'source code', 'bahasa mesin', 'pengertian'],
    parts: [
      {
        part: '#include <iostream>',
        role: 'Menyuruh compiler menyiapkan perlengkapan input-output bawaan C++, jadi cout dan cin sudah dikenal. Ibarat menyiapkan kotak peralatan dulu sebelum mulai kerja.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Ada di baris paling atas program.',
          },
          {
            label: 'Perhatikan',
            text: 'Tidak pakai titik koma. Baris ini cuma instruksi ke compiler sebelum program jalan, bukan perintah yang dieksekusi saat program berjalan.',
          },
        ],
      },
      {
        part: 'int main()',
        role: 'Titik mulai program: saat dijalankan, komputer masuk lewat main() lalu menjalankan isinya dari atas ke bawah. Anggap saja pintu depan rumah, semua kegiatan dimulai dari situ.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Hanya ada satu main dalam satu program.',
          },
          {
            label: 'Perhatikan',
            text: 'int berarti main mengembalikan angka ke sistem, biasanya 0. Kurung () itu tempat masukan; kalau kosong, main tidak minta masukan apa pun.',
          },
        ],
      },
      {
        part: 'std::cout << "..."',
        role: 'Perintah untuk menampilkan teks ke layar lewat keluaran standar (stdout). Bayangkan cout sebagai pengeras suara, dan << adalah panah yang mengirim teks masuk ke sana.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Teks yang mau dicetak selalu diapit kutip ganda, lalu barisnya ditutup titik koma.',
          },
          {
            label: 'Perhatikan',
            text: 'Yang di dalam kutip dianggap teks biasa, yang di luar kutip dianggap kode. Tulisan \\n dipakai buat pindah ke baris berikutnya.',
          },
        ],
      },
      {
        part: 'return 0;',
        role: 'Memberi laporan ke sistem bahwa program selesai dengan lancar lewat angka 0. Kalau angkanya bukan 0, artinya program berhenti karena ada masalah.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Ada di baris paling akhir, tepat sebelum kurung kurawal } penutup.',
          },
          {
            label: 'Perhatikan',
            text: 'Hasilnya bisa dicek dari terminal: echo $? di Linux/Mac, atau echo %ERRORLEVEL% di Windows.',
          },
        ],
      },
    ],
    examples: [
      {
        title: 'Program pertama: menampilkan satu baris teks ke layar.',
        codeLines: [
          {
            code: '// file: halo.cpp',
            note: 'Kode yang kita tulis disimpan di file berakhiran .cpp.',
          },
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output; detailnya kita bahas di materi 1.2.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program: komputer mulai membaca dari sini.',
          },
          {
            code: '    std::cout << "Halo!\\n";',
            note: 'Perintah untuk menampilkan Halo ke layar.',
          },
          {
            code: '    return 0;',
            note: 'Tanda program selesai dengan aman.',
          },
          {
            code: '}',
            note: 'Kurung kurawal penutup blok main.',
          },
        ],
        output: 'Halo!',
      },
    ],
    practice: [
      {
        title: 'Compile dan jalankan program pertama',
        goal: 'Bikin file halo.cpp, isi dengan kode Contoh 1, lalu jalankan sampai tulisannya muncul di layar.',
        steps: [
          'Buat file baru bernama halo.cpp di editor kode kamu.',
          'Salin semua baris dari Contoh 1 ke dalam file itu, lalu simpan.',
          'Buka terminal di folder yang sama, lalu ketik: g++ halo.cpp -o halo',
          'Jalankan hasilnya: ./halo (Linux/Mac) atau halo.exe (Windows).',
        ],
        expect: 'Halo!',
        extra:
          'ganti teks Halo! jadi nama kamu sendiri, compile ulang, lalu jalankan lagi.',
      },
    ],
    cautions: [
      'File .cpp belum bisa dijalankan langsung; harus di-compile dulu oleh compiler.',
      'Salah ketik sedikit saja, misal huruf besar-kecil, bisa bikin compiler menolak program.',
    ],
  },

  '1.2': {
    summary:
      'Setiap program C++ berdiri di atas kerangka yang sama. Isinya include, fungsi main, kurung kurawal, dan titik koma.',
    keywords: [
      'include',
      'iostream',
      'main',
      'int main',
      'kerangka',
      'titik koma',
    ],
    parts: [
      {
        part: '#include <iostream>',
        role: 'Menyiapkan alat input-output supaya cout bisa dipakai. Ibarat membawa kotak alat dulu sebelum mulai bekerja.',
        notes: [
          {
            label: 'Kalau lupa',
            text: 'Compiler berhenti dengan pesan std::cout was not declared karena perintahnya belum dikenal.',
          },
        ],
      },
      {
        part: 'int main() { ... }',
        role: 'Tempat semua perintah ditulis, karena komputer mulai membaca dari sini. Ruang kerja utama, semua pekerjaan terjadi di dalamnya.',
      },
      {
        part: '{ }',
        role: 'Penanda awal dan akhir satu blok perintah, jadi harus selalu berpasangan. Mirip tutup dan buka kotak, kalau satu hilang isinya tidak terbungkus.',
      },
      {
        part: ';',
        role: 'Penanda bahwa satu perintah sudah selesai. Sama seperti tanda titik yang menutup kalimat.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Lupa titik koma bikin program gagal di-compile.',
          },
        ],
      },
    ],
    examples: [
      {
        title: 'Kerangka lengkap program yang mencetak satu kalimat.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya program bisa memakai std::cout.',
          },
          {
            code: 'int main() {',
            note: 'Titik awal program: komputer mulai membaca dari fungsi main.',
          },
          {
            code: '    std::cout << "Halo, dunia!\\n";',
            note: 'Tampilkan teks ke layar, lalu pindah baris dengan \\n.',
          },
          {
            code: '    return 0;',
            note: 'Tanda program selesai dengan aman, tanpa error.',
          },
          {
            code: '}',
            note: 'Kurung kurawal penutup untuk blok main tadi.',
          },
        ],
        output: 'Halo, dunia!',
      },
    ],
    practice: [
      {
        title: 'Tulis kerangka dari nol',
        goal: 'Ketik ulang kerangka program tanpa menyalin, lalu ganti teksnya jadi Halo dari saya!',
        steps: [
          'Buat file baru bernama kerangka.cpp.',
          'Ketik lima baris kerangka: include, int main(), cout, return 0, lalu kurung kurawal penutup.',
          'Ganti isi tanda kutip jadi Halo dari saya!',
          'Compile dan jalankan: g++ kerangka.cpp -o kerangka lalu ./kerangka',
        ],
        expect: 'Halo dari saya!',
        extra:
          'hapus titik koma di baris cout, compile lagi, lalu baca pesan error dari compiler.',
      },
    ],
    cautions: [
      'Lupa titik koma (;) di akhir baris perintah bikin program gagal di-compile.',
      'Nama main harus huruf kecil semua; Main() dengan M besar tidak dijalankan.',
    ],
  },

  '1.3': {
    summary:
      'Perintah std::cout menampilkan teks ke layar. Tambahkan \\n di ujung teks kalau mau pindah ke baris berikutnya.',
    keywords: ['cout', 'std', 'endl', 'pindah baris', 'print'],
    parts: [
      {
        part: 'std::cout',
        role: 'Alat untuk mengirim teks ke layar. Anggap saja pengeras suara yang menyiarkan tulisan ke terminal.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Tiap perintah cout ditutup titik koma.',
          },
        ],
      },
      {
        part: '<<',
        role: 'Tanda panah yang mengarahkan teks ke cout. Arahnya selalu ke cout, bukan sebaliknya.',
      },
      {
        part: '"..."',
        role: 'Pembatas teks, yang dicetak hanya tulisan di dalamnya. Seperti label nama, yang dibaca isinya, bukan tanda kutipnya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tanpa kutip, compiler mengira itu nama variabel.',
          },
        ],
      },
      {
        part: '\\n',
        role: 'Penanda pindah baris, ditulis di dalam teks dan tidak ikut tercetak. Seperti menekan Enter di tengah kalimat.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tulis \\n di dalam kutip, bukan di luarnya.',
          },
        ],
      },
      {
        part: 'std::endl',
        role: 'Alternatif pindah baris dengan hasil sama seperti \\n, hanya tulisannya lebih panjang. Untuk latihan, cukup pakai \\n.',
      },
    ],
    examples: [
      {
        title: 'Mencetak beberapa baris dan menggabungkan teks dalam satu perintah.',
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
            code: '    std::cout << "Halo, " << "kamu!" << "\\n";',
            note: 'Tanda << menyambung teks: "Halo, " lalu "kamu!", lalu pindah baris.',
          },
          {
            code: '    std::cout << "Sekarang di baris kedua\\n";',
            note: 'Perintah berikutnya mencetak di baris baru.',
          },
          {
            code: '    std::cout << "Pakai endl" << std::endl;',
            note: 'std::endl juga pindah baris; untuk pemula cukup pakai \\n.',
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
        output: 'Halo, kamu!\nSekarang di baris kedua\nPakai endl',
      },
    ],
    practice: [
      {
        title: 'Cetak kartu nama tiga baris',
        goal: 'Bikin program yang menampilkan nama, kelas, dan hobi kamu di tiga baris berbeda.',
        steps: [
          'Buat file baru bernama kartu.cpp.',
          'Pakai satu perintah std::cout untuk tiap baris, jangan lupa \\n di ujung teks.',
          'Baris pertama nama, baris kedua kelas, baris ketiga hobi.',
          'Compile lalu jalankan, cek apakah hasilnya benar tiga baris.',
        ],
        expect: 'Budi\nXII RPL 1\nMain gitar',
        extra:
          'cetak nama dan kelas dalam satu perintah std::cout memakai dua tanda <<.',
      },
    ],
    cautions: [
      'Teks wajib di antara kutip dua ("..."); tanpa itu compiler mengira itu nama variabel.',
      'Menulis satu < saja (bukan <<) bikin program gagal di-compile.',
    ],
  },

  '1.4': {
    summary:
      'Komentar adalah catatan untuk manusia, bukan perintah untuk komputer. Semua tulisan setelah // atau di dalam /* */ diabaikan saat program jalan.',
    keywords: ['komentar', 'comment', 'catatan'],
    parts: [
      {
        part: '//',
        role: 'Mengubah sisa baris jadi catatan sampai akhir baris. Seperti menulis pesan di margin buku yang tidak ikut dibaca mesin.',
      },
      {
        part: '/* ... */',
        role: 'Catatan panjang yang bisa memuat beberapa baris sekaligus. Cocok untuk penjelasan di awal file.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Wajib ditutup dengan */, kalau tidak semua kode di bawahnya ikut jadi komentar.',
          },
        ],
      },
      {
        part: '// komentar di ujung baris',
        role: 'Perintah di kirinya tetap jalan, catatan di kanannya diabaikan. Seperti menempel catatan kecil di ujung baris kerja.',
      },
    ],
    examples: [
      {
        title: 'Menaruh catatan di dalam program tanpa mengubah hasilnya.',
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
            code: '    // Komentar satu baris: tidak dijalankan',
            note: 'Dua garis miring // membuat sisa baris itu jadi komentar.',
          },
          {
            code: '    std::cout << "Halo\\n"; // komentar di ujung baris',
            note: 'Perintah tetap jalan; komentar di ujung baris diabaikan.',
          },
          {
            code: '    /* Komentar',
            note: 'Tanda pembuka komentar panjang; bisa lebih dari satu baris.',
          },
          {
            code: '       lebih dari satu baris */',
            note: 'Tanda penutup komentar panjang tadi.',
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
        output: 'Halo',
      },
    ],
    practice: [
      {
        title: 'Beri catatan pada program sendiri',
        goal: 'Ambil program kartu nama dari materi 1.3, lalu tambahkan komentar di atas tiap baris perintah.',
        steps: [
          'Buka file kartu.cpp yang tadi kamu buat.',
          'Tambahkan satu komentar // di atas setiap perintah std::cout, isinya penjelasan singkat.',
          'Tambah satu komentar panjang /* ... */ di paling atas file, isi nama dan tanggal kamu belajar.',
          'Compile dan jalankan; hasilnya harus sama persis dengan sebelum ditambah komentar.',
        ],
        expect: 'Budi\nXII RPL 1\nMain gitar',
        extra:
          'tulis komentar yang isinya kode palsu seperti // std::cout << "salah"; lalu buktikan itu tidak ikut jalan.',
      },
    ],
    cautions: [
      'Komentar /* wajib ditutup dengan */; kalau lupa, semua kode di bawahnya dianggap komentar.',
      'Tulisan di dalam kutip dua tetap dicetak, walau di dalamnya ada tanda //.',
    ],
  },
}

export const section: SectionModule = {
  id: 1,
  title: 'Kenalan & Program Pertama',
  summary: 'Mengerti cara kerja C++ dan bisa menampilkan tulisan di layar.',
  lessons: [
    {
      id: '1.1',
      slug: '1-1-apa-itu-cpp',
      title: 'Apa itu C++ & Compiler?',
      keywords: ['compiler', 'pengertian'],
    },
    {
      id: '1.2',
      slug: '1-2-kerangka-program',
      title: 'Kerangka Wajib Program C++',
      keywords: ['include', 'iostream', 'main', 'int main'],
    },
    {
      id: '1.3',
      slug: '1-3-menampilkan-teks',
      title: 'Menampilkan Teks ke Layar',
      keywords: ['cout', 'std', 'endl', 'pindah baris', 'print'],
    },
    {
      id: '1.4',
      slug: '1-4-komentar',
      title: 'Menulis Catatan di Kode',
      keywords: ['komentar', 'comment', 'catatan'],
    },
  ],
  content,
}
