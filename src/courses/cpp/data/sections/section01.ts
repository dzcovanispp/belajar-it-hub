import type { LessonContent, SectionModule } from '../../../types'

/** Section 1: first contact & the first program. */
const content: Record<string, LessonContent> = {
  '1.1': {
    summary:
      'C++ adalah bahasa untuk memberi perintah ke komputer. Kode yang kita tulis diubah dulu oleh compiler menjadi program yang bisa dijalankan.',
    keywords: ['cpp', 'compiler', 'source code', 'bahasa mesin', 'pengertian'],
    parts: [
      {
        part: '#include <iostream>',
        role: 'Mengambil alat input-output supaya program bisa menampilkan teks ke layar.',
      },
      {
        part: 'int main()',
        role: 'Pintu masuk program; komputer mulai membaca perintah dari sini.',
      },
      {
        part: 'std::cout << "..."',
        role: 'Perintah untuk mencetak tulisan ke layar.',
      },
      {
        part: 'return 0;',
        role: 'Tanda program selesai dengan aman tanpa error.',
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
    walkthrough: {
      paragraphs: [
        'Komputer tidak mengerti kata Halo, kurung kurawal, atau titik koma. Isi file .cpp itu hanya teks biasa, sama seperti catatan di Notepad. Supaya bisa dijalankan, teks itu harus diterjemahkan dulu menjadi deretan instruksi mesin. Penerjemahnya bernama compiler, dan di kursus ini compiler-nya adalah g++.',
        'Compiler bekerja sekali jalan untuk seluruh file: ia membaca halo.cpp dari baris pertama sampai baris terakhir, memeriksa apakah semuanya masuk akal, lalu menghasilkan satu file program yang benar-benar bisa dijalankan komputer. Kalau ada satu saja kesalahan, misalnya titik koma tertinggal di baris 5, compiler berhenti dan melaporkan nomor barisnya. Program tidak jadi dibuat setengah-setengah.',
        'Karena diterjemahkan penuh lebih dulu, program C++ berjalan cepat saat dipakai. Konsekuensinya, setiap kali kamu mengubah kode, ada dua langkah yang harus diulang: compile dengan g++, lalu jalankan hasilnya. Menekan tombol Save saja tidak mengubah apa pun pada program yang sudah jadi.',
        'Hasil terjemahan itu file terpisah dari kode sumbernya. Di Linux dan Mac namanya bebas (di contoh ini halo), di Windows berakhiran .exe. File halo.cpp tetap tinggal sebagai teks yang bisa kamu buka dan edit; file halo adalah versi jadi yang dibaca komputer.',
      ],
      trace: [
        {
          line: 'g++ halo.cpp -o halo',
          detail:
            'Compiler membaca seluruh halo.cpp. Kalau bersih, ia menulis file baru bernama halo di folder yang sama. Opsi -o artinya "namai hasilnya begini".',
        },
        {
          line: 'halo.cpp masih utuh, halo baru muncul',
          detail:
            'Sekarang ada dua file: sumber yang bisa diedit, dan program jadi yang bisa dijalankan. Keduanya tidak saling memperbarui sendiri.',
        },
        {
          line: './halo',
          detail:
            'Yang dijalankan adalah file halo, bukan halo.cpp. Di layar muncul Halo! lalu program selesai. Tidak ada penerjemahan lagi di tahap ini.',
        },
        {
          line: 'ubah teks jadi "Halo, Budi!", lalu ./halo lagi',
          detail:
            'Yang tercetak masih Halo! karena file halo belum dibuat ulang. Jalankan g++ sekali lagi, baru perubahanmu ikut masuk ke program.',
        },
      ],
    },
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
      'Setiap program C++ wajib punya kerangka yang sama. Kerangka ini terdiri dari include, fungsi main, kurung kurawal, dan titik koma.',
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
        role: 'Mengambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        part: 'int main() { ... }',
        role: 'Blok utama program; semua perintah yang mau dijalankan ditulis di dalam sini.',
      },
      {
        part: '{ }',
        role: 'Kurung kurawal menandai awal dan akhir sebuah blok; harus selalu berpasangan.',
      },
      {
        part: ';',
        role: 'Titik koma menandai satu perintah sudah selesai, seperti tanda titik di akhir kalimat.',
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
    walkthrough: {
      paragraphs: [
        'Komputer selalu mulai menjalankan program dari fungsi bernama main. Kalau file tidak punya main, compiler tidak tahu harus mulai dari mana, jadi program ditolak. Nama itu tidak boleh diganti jadi Main atau utama.',
        'Baris #include <iostream> bukan perintah yang dijalankan, tapi pesan untuk compiler: "alat tampilan layar dipakai di file ini, sediakan di sini". Tanpa baris itu, std::cout tidak dikenal dan muncul error.',
        'Kurung kurawal { } menandai batas blok. Semua perintah di antara keduanya adalah isi main. Kurung kurawal harus berpasangan: setiap { butuh satu } penutup, sama seperti tanda buka-tutup kurung.',
        'Titik koma bukan penutup baris, tapi pemisah perintah. C++ tidak peduli baris baru; yang penting setiap perintah berakhir dengan ;. Karena itu satu baris panjang berisi dua perintah tanpa titik koma di tengah akan gagal di-compile.',
      ],
      trace: [
        {
          line: '#include <iostream>',
          detail:
            'Compiler menyiapkan definisi std::cout. Baris ini tidak menjadi perintah saat program berjalan.',
        },
        {
          line: 'int main() {',
          detail:
            'Titik mulai eksekusi. int berarti main mengembalikan bilangan bulat ke sistem, sedangkan () berarti main tidak menerima data dari luar.',
        },
        {
          line: 'std::cout << "Halo, dunia!" << "\\n";',
          detail:
            'Tiga bagian: tujuan (std::cout), tanda kirim (<<), lalu teks dalam kutip. \\n memindahkan kursor ke baris berikutnya, titik koma menutup perintah.',
        },
        {
          line: 'return 0;',
          detail:
            'Program berhenti dan melaporkan kode 0 ke sistem operasi. Kode 0 artinya selesai tanpa masalah.',
        },
        {
          line: '}',
          detail:
            'Kurung kurawal penutup main. Setelah ini tidak ada perintah lain yang dijalankan.',
        },
      ],
    },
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
      'Perintah std::cout menampilkan teks ke layar. Simbol \\n dipakai untuk pindah ke baris berikutnya.',
    keywords: ['cout', 'std', 'endl', 'pindah baris', 'print'],
    parts: [
      {
        part: 'std::cout',
        role: 'Alat untuk mengirim teks ke layar; tiap perintahnya diakhiri titik koma.',
      },
      {
        part: '<<',
        role: 'Tanda "masukkan ke": teks di kanannya dikirim ke layar.',
      },
      {
        part: '"..."',
        role: 'Tanda kutip dua adalah pembatas teks; yang dicetak hanya isinya.',
      },
      {
        part: '\\n',
        role: 'Perintah pindah baris; ditulis di dalam teks dan tidak ikut tercetak.',
      },
      {
        part: 'std::endl',
        role: 'Alternatif pindah baris; hasilnya sama dengan \\n, hanya lebih panjang ditulis.',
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
    walkthrough: {
      paragraphs: [
        'std::cout adalah jalur keluaran standar: tempat program menulis karakter yang nanti muncul di terminal. Kamu tidak perlu membuka jendela apa pun; terminal yang menjalankan program itulah yang menampilkan tulisannya.',
        'Tanda << bisa dipakai berkali-kali dalam satu perintah. Semua potongan ditulis berurutan dari kiri ke kanan, tanpa spasi tambahan yang disisipkan sendiri. Karena itu "Halo, " lalu "kamu!" menghasilkan Halo, kamu! dengan satu spasi, karena spasinya memang kamu tulis di dalam teks.',
        'Teks di dalam kutip ganda dicetak apa adanya. Yang di luar kutip dianggap perintah, bukan teks. Sedangkan "\\n" bukan dua huruf, melainkan satu karakter khusus yang artinya pindah ke baris berikutnya.',
        'std::endl juga memindahkan baris, sekaligus memaksa isi layar langsung dikirim keluar. Untuk belajar, cukup pakai "\\n" karena hasil tampilannya sama dan lebih pendek ditulis.',
      ],
      trace: [
        {
          line: 'std::cout << "Halo, " << "kamu!" << "\\n";',
          detail:
            'Tiga potongan ditulis berurutan menjadi Halo, kamu!, lalu \\n memindahkan kursor ke baris berikutnya.',
        },
        {
          line: 'std::cout << "Sekarang di baris kedua\\n";',
          detail:
            'Karena perintah sebelumnya sudah pindah baris, kalimat ini mulai di baris kedua, lalu pindah lagi.',
        },
        {
          line: 'std::cout << "Pakai endl" << std::endl;',
          detail:
            'Baris ketiga tercetak, lalu std::endl memindahkan kursor ke baris keempat yang kosong.',
        },
      ],
    },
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
      'Komentar adalah catatan untuk manusia, bukan perintah untuk komputer. Komputer mengabaikan semua tulisan setelah // atau di dalam /* */.',
    keywords: ['komentar', 'comment', 'catatan'],
    parts: [
      {
        part: '//',
        role: 'Membuat sisa baris itu jadi komentar; hanya berlaku sampai akhir baris.',
      },
      {
        part: '/* ... */',
        role: 'Membuat komentar panjang; bisa beberapa baris sekaligus.',
      },
      {
        part: '// komentar di ujung baris',
        role: 'Perintah di kirinya tetap jalan; komentar di kanannya diabaikan.',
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
    walkthrough: {
      paragraphs: [
        'Komentar adalah teks yang sengaja diabaikan compiler. Isinya untuk manusia: menjelaskan kenapa sebuah baris ada, bukan mengulang apa yang sudah terbaca dari kodenya.',
        'Dua garis miring // membuat sisa baris itu jadi komentar. Kalau ditaruh di ujung perintah, perintah di kirinya tetap dijalankan dan hanya bagian kanannya yang dibuang.',
        'Komentar /* */ bisa lebih dari satu baris. Begitu /* dibuka, semua teks sampai */ penutup diabaikan, termasuk baris baru di dalamnya. Kalau penutupnya lupa ditulis, semua kode di bawahnya ikut dianggap komentar dan compiler mengeluh karena main tidak lengkap.',
        'Compiler membuang komentar saat menerjemahkan, jadi komentar tidak memperlambat program dan tidak mengubah hasil. Program yang sama dengan atau tanpa komentar menghasilkan keluaran yang persis sama.',
      ],
      trace: [
        {
          line: '// Komentar satu baris: tidak dijalankan',
          detail:
            'Seluruh baris ini dibuang sebelum proses terjemahan; tidak ada jejaknya di program jadi.',
        },
        {
          line: 'std::cout << "Halo\\n"; // komentar di ujung',
          detail:
            'Yang diterjemahkan hanya perintah cout; tulisan setelah // diabaikan, jadi layar tetap menampilkan Halo.',
        },
        {
          line: '/* Komentar',
          detail:
            'Pembuka komentar panjang. Sejak titik ini compiler berhenti membaca kode dan hanya menunggu penutup.',
        },
        {
          line: '   lebih dari satu baris */',
          detail:
            'Penutup mengembalikan compiler ke mode kode, jadi baris berikutnya dijalankan seperti biasa.',
        },
        {
          line: 'return 0;',
          detail: 'Tidak berada di dalam komentar, jadi tetap ikut dijalankan.',
        },
      ],
    },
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
