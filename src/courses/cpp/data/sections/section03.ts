import type { LessonContent, SectionModule } from '../../../types'

/** Section 3: branching. */
const content: Record<string, LessonContent> = {
  '3.1': {
    summary:
      'Perbandingan menghasilkan nilai benar (true) atau salah (false). Nilai inilah yang dipakai program untuk menentukan arah.',
    keywords: ['perbandingan', 'operator', 'boolean', 'sama dengan'],
    parts: [
      {
        part: '==',
        role: 'Mengecek apakah dua nilai sama persis. Seperti menimbang dua benda, hasilnya cuma sama atau tidak.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Jangan tertukar dengan = yang artinya mengisi.',
          },
        ],
      },
      {
        part: '!=',
        role: 'Mengecek apakah dua nilai berbeda. Kebalikan dari ==, seperti bertanya apakah dua benda tidak sama.',
      },
      {
        part: '> < >= <=',
        role: 'Membandingkan besar-kecil, seperti lebih dari, kurang dari, minimal, atau maksimal. Mirip mengukur tinggi badan di pintu masuk wahana.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Hasilnya benar atau salah, lalu dipakai untuk memilih.',
          },
        ],
      },
    ],
    examples: [
      {
        title: 'Mencetak hasil empat perbandingan: 1 artinya benar, 0 artinya salah.',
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
            code: '    int umur = 20;',
            note: 'Simpan angka 20 di variabel umur.',
          },
          {
            code: '    std::cout << (umur == 20) << "\\n";',
            note: 'Cek apakah umur sama dengan 20; karena benar, hasilnya 1.',
          },
          {
            code: '    std::cout << (umur != 20) << "\\n";',
            note: 'Cek apakah umur tidak sama dengan 20; karena salah, hasilnya 0.',
          },
          {
            code: '    std::cout << (umur > 18) << "\\n";',
            note: 'Cek apakah umur lebih dari 18; hasilnya 1.',
          },
          {
            code: '    std::cout << (umur <= 20) << "\\n";',
            note: 'Cek apakah umur kurang dari atau sama dengan 20; hasilnya 1.',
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
        output: '1\n0\n1\n1',
      },
    ],
    practice: [
      {
        title: 'Uji bilangan genap',
        goal: 'Bikin program yang mengecek apakah sebuah angka habis dibagi 2.',
        steps: [
          'Buat file bernama cek_genap.cpp.',
          'Buat int angka = 14;',
          'Cetak (angka % 2 == 0) dengan std::cout.',
          'Ganti angka jadi 15, compile ulang, dan lihat hasilnya berubah.',
        ],
        expect: '1',
        extra:
          'coba juga cetak (angka > 10), (angka != 0), dan (angka <= 100) di baris terpisah.',
      },
    ],
    cautions: [
      'Menulis = (satu sama dengan) berarti mengisi, bukan membandingkan; salah ini bikin logika kacau.',
      'Tanda kurung di sekitar perbandingan penting: std::cout << (umur > 18) lebih aman dibaca.',
    ],
  },

  '3.2': {
    summary:
      'Dua kondisi bisa digabung dengan && untuk DAN dan || untuk ATAU. Operator BUKAN (!) membalik hasilnya jadi true atau false.',
    keywords: ['and', 'or', 'not', 'logika', 'kondisi ganda'],
    parts: [
      {
        part: '&&',
        role: 'DAN: hasilnya benar hanya kalau kedua sisi sama-sama benar. Seperti syarat masuk wahana, tinggi cukup dan usia cukup harus terpenuhi dua-duanya.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Pakai && dan ||, bukan & atau |.',
          },
        ],
      },
      {
        part: '||',
        role: 'ATAU: hasilnya benar kalau cukup salah satu sisi benar. Seperti boleh masuk lewat pintu depan atau pintu samping, salah satu saja cukup.',
      },
      {
        part: '!',
        role: 'BUKAN: membalik nilai, true jadi false dan false jadi true. Seperti tombol saklar yang mengubah nyala jadi mati.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Dipakai untuk membalik syarat, misalnya !sudah_login.',
          },
        ],
      },
    ],
    examples: [
      {
        title: 'Menggabungkan dua kondisi: umur cukup dan punya tiket.',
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
            code: '    int umur = 20;',
            note: 'Simpan umur 20 di variabel umur.',
          },
          {
            code: '    bool punya_tiket = true;',
            note: 'Variabel bool bernilai benar (punya tiket).',
          },
          {
            code: '    std::cout << (umur >= 18 && punya_tiket) << "\\n";',
            note: '&& butuh dua-duanya benar; di sini keduanya benar, jadi hasilnya 1.',
          },
          {
            code: '    std::cout << (umur < 18 || punya_tiket) << "\\n";',
            note: '|| cukup salah satu benar; punya_tiket benar, jadi hasilnya 1.',
          },
          {
            code: '    std::cout << (!punya_tiket) << "\\n";',
            note: '! membalik nilai; punya_tiket true jadi hasilnya 0.',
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
        output: '1\n1\n0',
      },
    ],
    practice: [
      {
        title: 'Syarat masuk klub',
        goal: 'Bikin program yang mengecek syarat masuk: umur minimal 16 DAN punya kartu anggota.',
        steps: [
          'Buat file bernama syarat_klub.cpp.',
          'Buat int umur = 17; dan bool kartu = true;',
          'Cetak hasil (umur >= 16 && kartu).',
          'Ganti kartu jadi false, compile ulang, lalu lihat hasilnya.',
        ],
        expect: '1',
        extra:
          'tambah satu baris yang mengecek (umur < 16 || !kartu), lalu tebak dulu hasilnya sebelum dijalankan.',
      },
    ],
    cautions: [
      'Tanda & tunggal dan | tunggal adalah operasi lain; untuk kondisi selalu pakai && dan ||.',
      'Kondisi di kiri dan kanan harus berupa perbandingan utuh: umur >= 18 && kartu, bukan 18 <= umur && kartu.',
    ],
  },

  '3.3': {
    summary:
      'if menjalankan blok kode hanya kalau kondisinya benar. Kalau salah, program memeriksa else if berikutnya dan berhenti di else.',
    keywords: ['if', 'else', 'percabangan', 'kondisi'],
    parts: [
      {
        part: 'if (syarat) { ... }',
        role: 'Blok ini jalan hanya kalau syaratnya benar. Seperti gerbang dengan penjaga, isi blok baru terbuka saat syaratnya terpenuhi.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Jangan tulis titik koma setelah if (syarat).',
          },
        ],
      },
      {
        part: 'else if (syarat) { ... }',
        role: 'Dicek hanya kalau syarat di atasnya salah, dan boleh ditulis berkali-kali. Seperti antrean pintu alternatif kalau pintu pertama tertutup.',
      },
      {
        part: 'else { ... }',
        role: 'Jalan kalau semua syarat di atasnya salah, jadi tidak perlu syarat lagi. Seperti pintu terakhir yang selalu terbuka.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Else hanya boleh satu dalam satu rangkaian if.',
          },
        ],
      },
    ],
    examples: [
      {
        title: 'Menentukan nilai huruf dari angka: bagus, lulus, atau belum lulus.',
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
            code: '    int nilai = 75;',
            note: 'Simpan angka 75 untuk diuji.',
          },
          {
            code: '    if (nilai >= 80) {',
            note: 'Kalau nilai 80 ke atas, jalankan blok ini.',
          },
          {
            code: '        std::cout << "Bagus\\n";',
            note: 'Tampil hanya kalau syarat pertama benar.',
          },
          {
            code: '    } else if (nilai >= 60) {',
            note: 'Kalau syarat pertama salah, program mengecek syarat kedua ini.',
          },
          {
            code: '        std::cout << "Lulus\\n";',
            note: 'Untuk nilai 75, baris inilah yang tampil.',
          },
          {
            code: '    } else {',
            note: 'Kalau semua syarat di atas salah, blok ini yang jalan.',
          },
          {
            code: '        std::cout << "Belum lulus\\n";',
            note: 'Tampil untuk nilai di bawah 60.',
          },
          {
            code: '    }',
            note: 'Penutup blok if.',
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
        output: 'Lulus',
      },
    ],
    practice: [
      {
        title: 'Penentu harga tiket',
        goal: 'Bikin program yang menentukan harga tiket berdasarkan umur: di bawah 5 gratis, 5 sampai 17 sepuluh ribu, di atas 17 dua puluh ribu.',
        steps: [
          'Buat file bernama tiket.cpp.',
          'Buat int umur = 12;',
          'Tulis if / else if / else untuk tiga kelompok umur, isi tiap blok dengan std::cout harga.',
          'Jalankan, lalu coba ganti umur ke 4 dan 25 untuk memastikan tiap cabang jalan.',
        ],
        expect: 'Harga: 10000',
        extra:
          'tambah kelompok baru untuk umur di atas 60 dengan harga lima ribu.',
      },
    ],
    cautions: [
      'Urutan syarat penting: if (nilai >= 60) dulu lalu else if (nilai >= 80) bikin nilai 90 kena "lulus" duluan.',
      'Jangan tulis titik koma setelah if (syarat); itu langsung menutup if dan blok di bawahnya selalu jalan.',
    ],
  },

  '3.4': {
    summary:
      'switch memilih satu blok berdasarkan nilai yang cocok dengan case. Cocok untuk banyak pilihan dari satu variabel, misalnya menu angka 1 sampai 4.',
    keywords: ['switch', 'case', 'break', 'default', 'menu'],
    parts: [
      {
        part: 'switch (pilihan)',
        role: 'Program mencocokkan isi pilihan dengan tiap case di bawahnya. Seperti memilih menu di layar, satu nomor membuka satu halaman.',
      },
      {
        part: 'case 1:',
        role: 'Blok yang jalan kalau isi pilihan sama dengan 1. Seperti nomor menu yang membuka halaman tertentu.',
        notes: [
          {
            label: 'Biasanya',
            text: 'Tiap case diakhiri break, kecuali memang ingin lanjut.',
          },
        ],
      },
      {
        part: 'break;',
        role: 'Menghentikan switch, tanpa ini program lanjut ke case berikutnya. Seperti menutup halaman sebelum pindah ke menu lain.',
        notes: [
          {
            label: 'Perhatikan',
            text: 'Lupa break bikin program lanjut ke case berikutnya.',
          },
        ],
      },
      {
        part: 'default:',
        role: 'Blok cadangan kalau tidak ada case yang cocok. Seperti menu "lainnya" saat nomor yang dipilih tidak ada.',
      },
    ],
    examples: [
      {
        title: 'Menu sederhana: mencetak nama pilihan dari nomor yang disimpan.',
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
            code: '    int pilihan = 2;',
            note: 'Pilihan yang mau diuji, misal nomor menu 2.',
          },
          {
            code: '    switch (pilihan) {',
            note: 'Program mencocokkan isi pilihan dengan tiap case di bawahnya.',
          },
          {
            code: '    case 1: std::cout << "Tambah\\n"; break;',
            note: 'Kalau pilihan 1: cetak Tambah, lalu break menghentikan switch.',
          },
          {
            code: '    case 2: std::cout << "Hapus\\n"; break;',
            note: 'Kalau pilihan 2: cetak Hapus, lalu break menghentikan switch.',
          },
          {
            code: '    default: std::cout << "Salah\\n"; break;',
            note: 'Blok cadangan kalau tidak ada case yang cocok.',
          },
          {
            code: '    }',
            note: 'Penutup blok switch.',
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
        output: 'Hapus',
      },
    ],
    practice: [
      {
        title: 'Nama hari dari nomor',
        goal: 'Bikin program yang mengubah angka 1 sampai 3 jadi nama hari memakai switch.',
        steps: [
          'Buat file bernama hari.cpp.',
          'Buat int hari = 2;',
          'Tulis switch (hari) dengan case 1 Senin, case 2 Selasa, case 3 Rabu, dan default untuk angka lain.',
          'Jangan lupa break di tiap case, lalu jalankan.',
        ],
        expect: 'Selasa',
        extra:
          'coba hapus break di case 1 lalu jalankan lagi dengan hari = 1, lihat hasilnya jadi aneh.',
      },
    ],
    cautions: [
      'Lupa break bikin program tetap jalan ke case berikutnya (disebut fallthrough) dan mencetak dua hal.',
      'switch hanya bisa mencocokkan angka atau huruf, bukan rentang seperti nilai >= 60.',
    ],
  },
}

export const section: SectionModule = {
  id: 3,
  title: 'Percabangan',
  summary: 'Program bisa memilih jalan berbeda memakai if, else, dan switch.',
  lessons: [
    {
      id: '3.1',
      slug: '3-1-perbandingan',
      title: 'Perbandingan',
      keywords: ['perbandingan', 'operator', 'boolean'],
    },
    {
      id: '3.2',
      slug: '3-2-logika',
      title: 'Operasi Logika (&&, ||, !)',
      keywords: ['and', 'or', 'not', 'logika'],
    },
    {
      id: '3.3',
      slug: '3-3-if-else',
      title: 'if, else if, else',
      keywords: ['if', 'else', 'percabangan'],
    },
    {
      id: '3.4',
      slug: '3-4-switch',
      title: 'switch',
      keywords: ['switch', 'case', 'break', 'default'],
    },
  ],
  content,
}
