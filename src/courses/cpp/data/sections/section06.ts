import type { LessonContent, SectionModule } from '../../../types'

/** Section 6: arrays, vectors & strings. */
const content: Record<string, LessonContent> = {
  '6.1': {
    summary:
      'Array menyimpan banyak data bertipe sama dalam satu nama, dan ukurannya tetap. Isinya diakses dengan nomor indeks yang dimulai dari 0.',
    keywords: ['array', 'indeks', 'banyak data'],
    parts: [
      {
        part: 'int nilai[3]',
        role: 'Membuat array berisi 3 angka bulat; ukurannya tetap 3 selamanya.',
      },
      {
        part: '{70, 85, 90}',
        role: 'Isi awal array; angka pertama menempati indeks 0.',
      },
      {
        part: 'nilai[0]',
        role: 'Mengambil isi indeks 0, yaitu 70. Indeks selalu mulai dari 0, bukan 1.',
      },
      {
        part: 'for (int i = 0; i < 3; i++)',
        role: 'Cara mencetak semua isi: indeks 0 sampai 2 dilewati loop.',
      },
    ],
    examples: [
      {
        title: 'Menyimpan 3 nilai, mengubah satu isi, lalu mencetak semuanya dengan loop.',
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
            code: '    int nilai[3] = {70, 85, 90};',
            note: 'Array berisi 3 angka; angka di kurung kurawal mengisi mulai indeks 0.',
          },
          {
            code: '    std::cout << nilai[0] << "\\n";',
            note: 'Indeks 0 adalah isi pertama, jadi yang tampil 70.',
          },
          {
            code: '    std::cout << nilai[2] << "\\n";',
            note: 'Indeks 2 adalah isi terakhir, jadi yang tampil 90.',
          },
          {
            code: '    nilai[1] = 100;',
            note: 'Mengganti isi kedua (85) menjadi 100.',
          },
          {
            code: '    for (int i = 0; i < 3; i++) {',
            note: 'Loop dari 0 sampai 2 supaya semua indeks terlewati.',
          },
          {
            code: '        std::cout << nilai[i] << "\\n";',
            note: 'Mencetak isi array sesuai nomor i, hasilnya 70, 100, 90.',
          },
          {
            code: '    }',
            note: 'Penutup blok for.',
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
        output: '70\n90\n70\n100\n90',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Array menyimpan banyak nilai bertipe sama dengan satu nama. Bedanya dengan beberapa variabel terpisah: ukurannya dikunci saat dibuat, jadi int nilai[3] memesan tepat tiga slot dan tidak bisa berubah menjadi empat.',
        'Setiap slot diakses dengan nomornya, dan nomor itu dimulai dari 0. Pada contoh, index 0 berisi 70, index 1 berisi 85, dan index 2 berisi 90. Tidak ada index 3.',
        'Mengubah satu isi cukup dengan menyebut index-nya: nilai[1] = 100 menimpa slot kedua saja, slot lain tidak tersentuh. Karena itu urutan isi array setelah perubahan adalah 70, 100, 90.',
        'C++ tidak memeriksa batas array. Mengambil nilai[3] tetap di-compile, tapi yang dibaca adalah memori di luar array, hasilnya angka acak atau program crash. Kesalahan ini tidak muncul saat compile, hanya saat program berjalan.',
      ],
      trace: [
        {
          line: 'int nilai[3] = {70, 85, 90};',
          detail:
            'Tiga slot dipesan: index 0 = 70, index 1 = 85, index 2 = 90.',
        },
        {
          line: 'nilai[0] dan nilai[2]',
          detail: 'Membaca slot pertama (70) dan slot terakhir (90).',
        },
        {
          line: 'nilai[1] = 100;',
          detail: 'Slot kedua ditimpa: isi array sekarang 70, 100, 90.',
        },
        {
          line: 'for (int i = 0; i < 3; i++)',
          detail:
            'i berjalan 0, 1, 2 sehingga ketiga slot tercetak: 70, 100, 90.',
        },
      ],
    },
    practice: [
      {
        title: 'Rata-rata tiga nilai',
        goal: 'Bikin array berisi 3 nilai, lalu hitung dan tampilkan rata-ratanya.',
        steps: [
          'Buat file bernama rata_rata.cpp.',
          'Buat int nilai[3] = {80, 90, 70};',
          'Jumlahkan dengan loop memakai variabel int total = 0;',
          'Tampilkan total / 3.0 memakai double supaya desimalnya benar.',
        ],
        expect: 'Rata-rata: 80',
        extra:
          'ganti salah satu isi array, lalu pastikan nilai rata-ratanya ikut berubah.',
      },
    ],
    cautions: [
      'Indeks mulai dari 0; mengambil nilai[3] pada array berukuran 3 adalah salah dan bisa bikin crash.',
      'Ukuran array tidak bisa bertambah; kalau isi mau dinamis, pakai std::vector.',
    ],
  },

  '6.2': {
    summary:
      'std::vector adalah daftar yang ukurannya bisa bertambah atau menyusut saat program jalan. Pakai push_back untuk menambah isi di bagian belakang.',
    keywords: ['vector', 'dynamic', 'push_back', 'pop_back', 'size'],
    parts: [
      {
        part: 'std::vector<int> angka',
        role: 'Membuat daftar angka bulat yang ukurannya boleh berubah.',
      },
      {
        part: 'push_back(7)',
        role: 'Menambah isi baru di bagian paling belakang.',
      },
      {
        part: 'pop_back()',
        role: 'Membuang isi paling belakang; ukurannya berkurang satu.',
      },
      {
        part: 'size()',
        role: 'Memberi tahu berapa banyak isi yang sedang tersimpan.',
      },
    ],
    examples: [
      {
        title: 'Menambah, membaca, dan membuang isi vector sambil mengecek jumlahnya.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <vector>',
            note: 'Ambil alat std::vector supaya daftar dinamis bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    std::vector<int> angka = {3, 5};',
            note: 'Vector berisi angka bulat (int), awalnya 2 isi.',
          },
          {
            code: '    angka.push_back(7);',
            note: 'Menambah 7 di belakang; isinya sekarang 3, 5, 7.',
          },
          {
            code: '    std::cout << angka[0] << "\\n";',
            note: 'Isi pertama diakses dengan indeks seperti array, hasilnya 3.',
          },
          {
            code: '    std::cout << angka.size() << "\\n";',
            note: 'size() memberi jumlah isi sekarang, yaitu 3.',
          },
          {
            code: '    angka.pop_back();',
            note: 'Membuang isi terakhir (7); isinya kembali 3, 5.',
          },
          {
            code: '    std::cout << angka.size() << "\\n";',
            note: 'Jumlah isinya sekarang 2.',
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
        output: '3\n3\n2',
      },
    ],
    walkthrough: {
      paragraphs: [
        'std::vector adalah daftar yang ukurannya bisa bertambah atau menyusut saat program berjalan. Ini yang membuatnya lebih praktis daripada array ketika kamu tidak tahu berapa banyak data yang akan masuk.',
        'Tiga perintah utamanya: push_back menambah isi di belakang, pop_back membuang isi terakhir, dan size memberi tahu jumlah isi saat ini. vector juga butuh #include <vector>.',
        'Pada contoh, vector dimulai dengan dua isi {3, 5}. Setelah push_back(7) isinya menjadi 3, 5, 7 dan size() melaporkan 3. Setelah pop_back(), isi terakhir dibuang sehingga size() menjadi 2.',
        'Isi vector tetap diakses dengan index seperti array: angka[0] adalah isi pertama. Bedanya, index terakhir selalu size() - 1, jadi pakai angka.size() - 1 kalau ingin isi paling belakang tanpa menghitung manual.',
      ],
      trace: [
        {
          line: 'std::vector<int> angka = {3, 5};',
          detail: 'Vector berisi dua angka; ukurannya sekarang 2.',
        },
        {
          line: 'angka.push_back(7);',
          detail:
            'Isi baru masuk di belakang → 3, 5, 7. Ukuran bertambah jadi 3 tanpa kamu atur sendiri.',
        },
        {
          line: 'angka[0] dan angka.size()',
          detail: 'Isi pertama tetap 3, dan jumlah isi sekarang 3.',
        },
        {
          line: 'angka.pop_back();',
          detail: 'Isi terakhir (7) dibuang → 3, 5. Ukuran turun jadi 2.',
        },
      ],
    },
    practice: [
      {
        title: 'Daftar belanja dinamis',
        goal: 'Bikin program yang menambah tiga barang ke vector, lalu menampilkan jumlah dan isi terakhirnya.',
        steps: [
          'Buat file bernama belanja.cpp.',
          'Buat std::vector<std::string> barang; lalu push_back tiga nama barang.',
          'Tampilkan barang.size() dan barang[barang.size() - 1].',
          'Buang yang terakhir dengan pop_back(), lalu tampilkan jumlahnya lagi.',
        ],
        expect: 'Jumlah: 3\nTerakhir: roti\nJumlah sekarang: 2',
        extra:
          'pakai variabel std::string untuk membaca nama barang baru dari keyboard dengan std::cin >> lalu push_back.',
      },
    ],
    cautions: [
      'Jangan memakai push_back tanpa #include <vector>; compiler tidak kenal std::vector.',
      'Isi vector diakses mulai indeks 0; angka.size() - 1 adalah indeks isi terakhir.',
    ],
  },

  '6.3': {
    summary:
      'Range-based for menulis loop tanpa indeks: untuk setiap isi di dalam daftar. Cocok kalau semua isi mau dibaca dari awal sampai akhir.',
    keywords: ['range-based for', 'foreach', 'for each'],
    parts: [
      {
        part: 'for (int x : angka)',
        role: 'Ambil satu isi angka per putaran, simpan salinannya di x.',
      },
      {
        part: 'for (int &x : angka)',
        role: 'Dengan &, x adalah isi aslinya; mengubah x ikut mengubah isi vector.',
      },
      {
        part: 'total = total + x',
        role: 'Hitung jumlah semua isi; hasilnya disimpan di variabel total.',
      },
    ],
    examples: [
      {
        title: 'Mencetak semua isi vector dan menjumlahkannya dengan range-for.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <vector>',
            note: 'Ambil alat std::vector supaya daftar dinamis bisa dipakai.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    std::vector<int> angka = {4, 8, 12};',
            note: 'Daftar berisi 3 angka.',
          },
          {
            code: '    for (int x : angka) {',
            note: 'Untuk setiap isi di angka, salin satu per satu ke x.',
          },
          {
            code: '        std::cout << x << "\\n";',
            note: 'Mencetak 4, 8, 12 karena x berganti tiap putaran.',
          },
          {
            code: '    }',
            note: 'Penutup blok range-for.',
          },
          {
            code: '    int total = 0;',
            note: 'Tempat menyimpan jumlah, mulai dari 0.',
          },
          {
            code: '    for (int x : angka) total = total + x;',
            note: 'Versi satu baris; semua isi dijumlahkan sehingga total jadi 24.',
          },
          {
            code: '    std::cout << total << "\\n";',
            note: 'Yang tampil 24.',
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
        output: '4\n8\n12\n24',
      },
      {
        title: 'Mengubah isi vector lewat range-for dengan tanda &.',
        codeLines: [
          {
            code: '#include <iostream>',
            note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
          },
          {
            code: '#include <vector>',
            note: 'Ambil alat std::vector untuk menyimpan daftar angka.',
          },
          {
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    std::vector<int> angka = {1, 2, 3};',
            note: 'Daftar berisi tiga angka.',
          },
          {
            code: '    for (int &x : angka) {',
            note: 'Tanda & membuat x menunjuk isi aslinya, bukan salinan.',
          },
          {
            code: '        x = x * 2;',
            note: 'Karena x adalah isi asli, vector ikut berubah jadi 2, 4, 6.',
          },
          {
            code: '    }',
            note: 'Penutup blok range-for.',
          },
          {
            code: '    for (int x : angka) std::cout << x << "\\n";',
            note: 'Cetak isi vector yang sudah dikali dua.',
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
        output: '2\n4\n6',
      },
    ],
    walkthrough: {
      paragraphs: [
        'Range-based for menulis loop tanpa penghitung: for (int x : angka) berarti "ambil satu isi angka per putaran, simpan salinannya di x". Bentuk ini lebih pendek daripada for dengan index saat semua isi hanya perlu dibaca.',
        'Karena x hanya salinan, mengubah x tidak mengubah vector. Menulis x = x * 2 di dalam loop hanya mengubah salinan sementara yang hilang setelah putaran selesai.',
        'Kalau memang ingin mengubah isi aslinya, tambahkan tanda & menjadi for (int &x : angka). Dengan begitu x adalah isi vector itu sendiri, sehingga x = x * 2 mengubah 1, 2, 3 menjadi 2, 4, 6.',
        'Isi dibaca berurutan dari awal sampai akhir, dan loop berhenti sendiri saat isinya habis. Kalau kamu butuh nomor index-nya, tetap pakai for biasa dengan i.',
      ],
      trace: [
        {
          line: 'for (int x : angka)',
          detail:
            'x diisi salinan tiap isi: 4, lalu 8, lalu 12, dan tiap nilai dicetak.',
        },
        {
          line: 'int total = 0;',
          detail: 'Penampung jumlah, dimulai dari 0 sebelum loop.',
        },
        {
          line: 'for (int x : angka) total = total + x;',
          detail: 'total menjadi 0+4 = 4, lalu 12, lalu 24.',
        },
        {
          line: 'for (int &x : angka) x = x * 2;',
          detail:
            'Kali ini x adalah isi aslinya, jadi vector berubah menjadi 2, 4, 6.',
        },
      ],
    },
    practice: [
      {
        title: 'Cari nilai terbesar',
        goal: 'Bikin vector berisi 5 angka, lalu cari dan tampilkan angka terbesarnya memakai range-for.',
        steps: [
          'Buat file bernama terbesar.cpp.',
          'Buat std::vector<int> angka = {12, 45, 7, 30, 19};',
          'Buat int terbesar = 0; lalu di loop for (int x : angka), kalau x > terbesar ganti isinya.',
          'Tampilkan terbesar, lalu jalankan.',
        ],
        expect: 'Terbesar: 45',
        extra:
          'pakai for (int &x : angka) untuk menaikkan semua isi sebesar 1, lalu cetak ulang isinya.',
      },
    ],
    cautions: [
      'Tanpa &, mengubah x tidak mengubah isi vector; pakai for (int &x : angka) kalau mau mengubah.',
      'Ukuran vector tidak bisa dikurang di dalam range-for; pakai loop dengan indeks kalau perlu.',
    ],
  },

  '6.4': {
    summary:
      'std::string menyimpan teks dan bisa diolah: dicek panjangnya, digabung, atau diambil potongannya. Huruf di dalamnya juga punya indeks mulai 0 seperti array.',
    keywords: ['string', 'length', 'substr', 'teks'],
    parts: [
      {
        part: 'nama.length()',
        role: 'Memberi panjang teks dalam jumlah huruf.',
      },
      {
        part: 'nama[0]',
        role: 'Mengambil satu huruf berdasarkan indeks; indeks 0 adalah huruf pertama.',
      },
      {
        part: '"Halo " + nama',
        role: 'Menggabungkan dua teks jadi satu dengan tanda +.',
      },
      {
        part: 'nama.substr(0, 2)',
        role: 'Mengambil 2 huruf mulai indeks 0; hasilnya potongan teks.',
      },
    ],
    examples: [
      {
        title: 'Melihat panjang, huruf pertama, gabungan, dan potongan sebuah nama.',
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
            code: 'int main() {',
            note: 'Pintu masuk program.',
          },
          {
            code: '    std::string nama = "Budi";',
            note: 'Teks ditulis di antara kutip ganda.',
          },
          {
            code: '    std::cout << nama.length() << "\\n";',
            note: 'length() memberi panjang teks dalam huruf; "Budi" panjangnya 4.',
          },
          {
            code: '    std::cout << nama[0] << "\\n";',
            note: 'Huruf pertama ada di indeks 0, yaitu B.',
          },
          {
            code: '    std::string halo = "Halo " + nama;',
            note: 'Dua teks digabung dengan tanda +, hasilnya "Halo Budi".',
          },
          {
            code: '    std::cout << halo << "\\n";',
            note: 'Menampilkan hasil gabungan tadi.',
          },
          {
            code: '    std::cout << nama.substr(0, 2) << "\\n";',
            note: 'substr(0, 2) mengambil 2 huruf mulai indeks 0, hasilnya Bu.',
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
        output: '4\nB\nHalo Budi\nBu',
      },
    ],
    walkthrough: {
      paragraphs: [
        'std::string menyimpan teks, dan butuh #include <string>. Isinya bisa diolah dengan beberapa perintah siap pakai: dicek panjangnya, digabung, atau dipotong.',
        'Huruf di dalam teks juga punya index mulai 0, sama seperti array. Pada nama = "Budi", nama[0] adalah B, dan length() memberi 4 karena ada empat huruf.',
        'Tanda + menyambung dua teks menjadi satu: "Halo " + nama menghasilkan "Halo Budi". substr(mulai, jumlah) mengambil potongan teks, jadi substr(0, 2) mengambil dua huruf mulai index 0 sehingga hasilnya Bu.',
        'Teks dan angka tidak bisa dijumlahkan langsung dengan +. Kalau angkanya ingin ikut dalam teks, ubah dulu memakai std::to_string(angka); ini sering terlupa saat menampilkan hasil hitungan dalam satu kalimat.',
      ],
      trace: [
        {
          line: 'std::string nama = "Budi";',
          detail: 'Empat huruf tersimpan: B, u, d, i di index 0 sampai 3.',
        },
        { line: 'nama.length()', detail: 'Menghitung jumlah huruf → 4.' },
        { line: 'nama[0]', detail: 'Huruf pertama → B.' },
        { line: '"Halo " + nama', detail: 'Dua teks disambung → Halo Budi.' },
        {
          line: 'nama.substr(0, 2)',
          detail: 'Ambil 2 huruf mulai index 0 → Bu.',
        },
      ],
    },
    practice: [
      {
        title: 'Inisial nama',
        goal: 'Bikin program yang membaca satu nama, lalu menampilkan inisialnya (huruf pertama) dan panjang namanya.',
        steps: [
          'Buat file bernama inisial.cpp.',
          'Buat std::string nama = "Budi Santoso";',
          'Tampilkan nama[0] dan nama.length() dengan std::cout.',
          'Lalu tampilkan nama.substr(0, 4) untuk melihat potongannya.',
        ],
        expect: 'B\n12\nBudi',
        extra:
          'coba gabungkan nama dengan "!" memakai + dan cetak hasilnya dalam satu perintah.',
      },
    ],
    cautions: [
      'Huruf dalam teks juga mulai indeks 0; nama[1] adalah huruf kedua, bukan pertama.',
      'Jangan menjumlahkan teks dengan angka secara langsung; ubah dulu angkanya atau pakai std::to_string.',
    ],
  },
}

export const section: SectionModule = {
  id: 6,
  title: 'Array, Vector, String',
  summary: 'Menyimpan banyak data sekaligus dan mengolah teks.',
  lessons: [
    {
      id: '6.1',
      slug: '6-1-array',
      title: 'Array',
      keywords: ['array', 'indeks'],
    },
    {
      id: '6.2',
      slug: '6-2-vector',
      title: 'std::vector',
      keywords: ['vector', 'push_back', 'size'],
    },
    {
      id: '6.3',
      slug: '6-3-range-for',
      title: 'Range-based for',
      keywords: ['range-for', 'foreach'],
    },
    {
      id: '6.4',
      slug: '6-4-string',
      title: 'std::string',
      keywords: ['string', 'length', 'substr'],
    },
  ],
  content,
}
