import type { LessonContent, SectionModule } from '../../../types'

/** Section 6: arrays, vectors & strings. */
const content: Record<string, LessonContent> = {
  '6.1': {
    summary:
      'Array menyimpan banyak data bertipe sama dalam satu nama, dan ukurannya tetap sejak dibuat. Isinya diakses dengan nomor indeks yang dimulai dari 0.',
    keywords: ['array', 'indeks', 'banyak data'],
    parts: [
      {
        part: 'int nilai[3]',
        role: 'Membuat array berisi 3 angka bulat dan ukurannya tetap 3 selamanya. Seperti menyiapkan tiga loker dengan nomor tetap.',
      },
      {
        part: '{70, 85, 90}',
        role: 'Isi awal array, angka pertama menempati indeks 0. Seperti mengisi loker berurutan mulai dari nomor 0.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Jumlah isi tidak boleh melebihi ukuran array.',
          },
        ],
      },
      {
        part: 'nilai[0]',
        role: 'Mengambil isi indeks 0, yaitu 70, karena indeks selalu mulai dari 0. Seperti membuka loker nomor 0, bukan nomor 1.',
      },
      {
        part: 'for (int i = 0; i < 3; i++)',
        role: 'Mencetak semua isi karena indeks 0 sampai 2 dilewati loop. Seperti memeriksa loker satu per satu dari nomor 0.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Indeks terakhir adalah ukuran dikurangi satu.',
          },
        ],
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
        role: 'Membuat daftar angka bulat yang ukurannya boleh berubah. Seperti rak memanjang yang bisa ditambah atau dikurangi.',
      },
      {
        part: 'push_back(7)',
        role: 'Menambah isi baru di bagian paling belakang. Seperti menaruh buku baru di ujung rak.',
      },
      {
        part: 'pop_back()',
        role: 'Membuang isi paling belakang sehingga ukurannya berkurang satu. Seperti mengambil buku paling ujung dari rak.',
      },
      {
        part: 'size()',
        role: 'Memberi tahu berapa banyak isi yang sedang tersimpan. Seperti menghitung jumlah buku di rak.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Indeks yang aman dari 0 sampai size() - 1.',
          },
        ],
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
      'Range-based for menulis loop tanpa indeks, yaitu untuk setiap isi di dalam daftar. Cocok kalau semua isi mau dibaca dari awal sampai akhir.',
    keywords: ['range-based for', 'foreach', 'for each'],
    parts: [
      {
        part: 'for (int x : angka)',
        role: 'Mengambil satu isi angka per putaran dan menyimpan salinannya di x. Seperti mengambil satu buku dari rak lalu melihatnya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Tanpa &, mengubah x tidak mengubah isi vector.',
          },
        ],
      },
      {
        part: 'for (int &x : angka)',
        role: 'Dengan &, x adalah isi aslinya sehingga mengubah x ikut mengubah isi vector. Seperti mengedit buku langsung di rak, bukan di fotokopinya.',
      },
      {
        part: 'total = total + x',
        role: 'Menghitung jumlah semua isi dan menyimpannya di variabel total. Seperti menjumlahkan harga belanja satu per satu.',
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
      'std::string menyimpan teks dan bisa diolah, misalnya dicek panjangnya, digabung, atau diambil potongannya. Huruf di dalamnya juga punya indeks mulai 0 seperti array.',
    keywords: ['string', 'length', 'substr', 'teks'],
    parts: [
      {
        part: 'nama.length()',
        role: 'Memberi panjang teks dalam jumlah huruf. Seperti menghitung kotak jawaban saat mengisi teka-teki silang.',
      },
      {
        part: 'nama[0]',
        role: 'Mengambil satu huruf berdasarkan indeks, dan indeks 0 adalah huruf pertama. Seperti menunjuk huruf pertama di sebuah kata.',
      },
      {
        part: '"Halo " + nama',
        role: 'Menggabungkan dua teks jadi satu dengan tanda +. Seperti menyambung dua potong pita jadi satu.',
      },
      {
        part: 'nama.substr(0, 2)',
        role: 'Mengambil 2 huruf mulai indeks 0 dan hasilnya potongan teks. Seperti memotong sebagian pita untuk diambil.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Angka kedua adalah jumlah huruf, bukan indeks akhir.',
          },
        ],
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
