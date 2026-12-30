import type { CheatGroup } from '../../cheatsheet'

/**
 * Per-section (1-8) C++ syntax cheatsheet for CheatSheetPage.
 */
export const cheatSheet: CheatGroup[] = [
  {
    sectionId: 1,
    items: [
      {
        code: '#include <iostream>',
        note: 'Alat input-output untuk std::cout dan std::cin.',
      },
      {
        code: 'int main() {\n    ...\n}',
        note: 'Kerangka wajib; program mulai dijalankan dari main.',
      },
      {
        code: 'std::cout << "Halo\\n";',
        note: 'Tampilkan teks ke layar lalu pindah baris.',
      },
      {
        code: 'std::cout << "Halo " << "kamu";',
        note: 'Menyambung beberapa teks dalam satu perintah.',
      },
      {
        code: 'std::cout << "Halo" << std::endl;',
        note: 'Cara lain pindah baris memakai std::endl.',
      },
      {
        code: 'return 0;',
        note: 'Tanda program selesai dengan aman.',
      },
      {
        code: '// catatan',
        note: 'Komentar satu baris; diabaikan komputer.',
      },
      {
        code: '/* catatan */',
        note: 'Komentar panjang; wajib ditutup dengan */.',
      },
    ],
  },
  {
    sectionId: 2,
    items: [
      {
        code: 'int umur = 17;',
        note: 'Variabel angka bulat; isinya bisa diganti.',
      },
      {
        code: 'double harga = 2.5;',
        note: 'Variabel angka desimal; pakai titik, bukan koma.',
      },
      {
        code: "char nilai = 'A';",
        note: 'Satu huruf, ditulis di antara kutip tunggal.',
      },
      {
        code: 'bool lulus = true;',
        note: 'Benar/salah: isinya true atau false.',
      },
      {
        code: 'std::string nama = "Budi";',
        note: 'Teks berkutip ganda; butuh #include <string>.',
      },
      {
        code: 'const double PI = 3.14;',
        note: 'Nilai tetap yang tidak boleh diubah.',
      },
      {
        code: 'std::cin >> umur;',
        note: 'Baca ketikan pengguna lalu simpan ke variabel.',
      },
      {
        code: 'std::cin.ignore();',
        note: 'Buang sisa Enter sebelum memakai getline.',
      },
      {
        code: 'std::getline(std::cin, nama);',
        note: 'Baca satu baris teks lengkap dengan spasi.',
      },
      {
        code: 'a + b   a - b   a * b   a / b',
        note: 'Hitung tambah, kurang, kali, dan bagi.',
      },
      {
        code: 'a % b',
        note: 'Sisa bagi; hanya untuk angka bulat.',
      },
      {
        code: 'double hasil = 7.0 / 2;',
        note: 'Bagi desimal; 7 / 2 (int) membuang koma jadi 3.',
      },
    ],
  },
  {
    sectionId: 3,
    items: [
      {
        code: 'a == b   a != b',
        note: 'Bandingkan sama dengan dan tidak sama dengan.',
      },
      {
        code: 'a > b   a <= b',
        note: 'Bandingkan lebih dari dan kurang dari atau sama dengan.',
      },
      {
        code: 'kondisi1 && kondisi2',
        note: 'DAN: dua-duanya harus benar.',
      },
      {
        code: 'kondisi1 || kondisi2',
        note: 'ATAU: cukup salah satu benar.',
      },
      {
        code: '!kondisi',
        note: 'BUKAN: membalik true jadi false dan sebaliknya.',
      },
      {
        code: 'if (nilai >= 80) {\n    ...\n}',
        note: 'Jalankan blok hanya kalau syarat benar.',
      },
      {
        code: '} else if (nilai >= 60) {',
        note: 'Syarat kedua, dicek kalau syarat pertama salah.',
      },
      {
        code: '} else {',
        note: 'Blok cadangan kalau semua syarat salah.',
      },
      {
        code: 'switch (pilihan) {',
        note: 'Cocokkan satu nilai dengan beberapa pilihan case.',
      },
      {
        code: 'case 1: ... break;',
        note: 'Satu pilihan; break menghentikan switch.',
      },
      {
        code: 'default: ... break;',
        note: 'Cadangan kalau tidak ada case yang cocok.',
      },
    ],
  },
  {
    sectionId: 4,
    items: [
      {
        code: 'for (int i = 1; i <= 5; i++) {',
        note: 'Ulang 5 kali: mulai 1, selama <= 5, naik 1.',
      },
      {
        code: 'for (int i = 0; i < 3; i++) {',
        note: 'Versi mulai 0; ulangannya 0, 1, 2.',
      },
      {
        code: 'while (hitung <= 3) {',
        note: 'Ulang selama syarat benar; syarat dicek dulu.',
      },
      {
        code: 'do {\n    ...\n} while (syarat);',
        note: 'Jalan sekali dulu, baru cek syarat di akhir.',
      },
      {
        code: 'hitung++;',
        note: 'Naikkan penghitung supaya loop berhenti.',
      },
      {
        code: 'break;',
        note: 'Langsung keluar dari loop.',
      },
      {
        code: 'continue;',
        note: 'Lewati sisa putaran, lanjut ke putaran berikutnya.',
      },
      {
        code: 'for (...) {\n    for (...) {\n        ...\n    }\n}',
        note: 'Loop bersarang: luar untuk baris, dalam untuk isi.',
      },
    ],
  },
  {
    sectionId: 5,
    items: [
      {
        code: 'void sapa() {\n    ...\n}',
        note: 'Fungsi tanpa hasil; dipanggil dengan sapa();',
      },
      {
        code: 'int tambah(int a, int b) {\n    return a + b;\n}',
        note: 'Fungsi berhasil; return mengirim nilai ke pemanggil.',
      },
      {
        code: 'std::cout << tambah(2, 3);',
        note: 'Memanggil fungsi lalu memakai hasilnya.',
      },
      {
        code: 'salam("Budi", 17);',
        note: 'Argumen dikirim masuk ke parameter dengan urutan sama.',
      },
      {
        code: 'int skor = 10;',
        note: 'Di luar fungsi = global, bisa dipakai semua fungsi.',
      },
      {
        code: 'int bonus = 5;',
        note: 'Di dalam fungsi = lokal, hanya hidup di fungsi itu.',
      },
      {
        code: 'void ubah(int x)',
        note: 'Tanpa &, x salinan; variabel asli tidak berubah.',
      },
      {
        code: 'void ubah(int &x)',
        note: 'Dengan &, x variabel asli; perubahan ikut terbawa.',
      },
    ],
  },
  {
    sectionId: 6,
    items: [
      {
        code: 'int nilai[3] = {70, 85, 90};',
        note: 'Array ukuran tetap; indeks mulai dari 0.',
      },
      {
        code: 'nilai[1] = 100;',
        note: 'Mengganti isi indeks ke-1 (isi kedua).',
      },
      {
        code: 'for (int i = 0; i < 3; i++)',
        note: 'Cara aman membaca semua indeks array.',
      },
      {
        code: '#include <vector>',
        note: 'Wajib diambil sebelum memakai std::vector.',
      },
      {
        code: 'std::vector<int> angka = {3, 5};',
        note: 'Daftar dinamis; ukurannya bisa bertambah.',
      },
      {
        code: 'angka.push_back(7);',
        note: 'Menambah isi di bagian belakang.',
      },
      {
        code: 'angka.size()   angka.pop_back()',
        note: 'Jumlah isi sekarang dan buang isi terakhir.',
      },
      {
        code: 'for (int x : angka) {\n    ...\n}',
        note: 'Range-for: untuk setiap isi di angka, tanpa indeks.',
      },
      {
        code: '#include <string>',
        note: 'Wajib diambil sebelum memakai std::string.',
      },
      {
        code: 'nama.length()',
        note: 'Panjang teks dalam huruf.',
      },
      {
        code: 'nama[0]',
        note: 'Huruf pertama; indeks mulai dari 0.',
      },
      {
        code: '"Halo " + nama',
        note: 'Menggabung dua teks dengan tanda +.',
      },
      {
        code: 'nama.substr(0, 2)',
        note: 'Ambil 2 huruf mulai indeks 0.',
      },
    ],
  },
  {
    sectionId: 7,
    items: [
      {
        code: 'int umur = 17;',
        note: 'Variabel biasa; isinya ada di satu alamat memori.',
      },
      {
        code: 'int &alias = umur;',
        note: 'Reference: nama lain untuk umur, bukan variabel baru.',
      },
      {
        code: '&umur',
        note: 'Ambil alamat memori variabel umur.',
      },
      {
        code: 'int *p = &umur;',
        note: 'Pointer: variabel yang menyimpan alamat variabel lain.',
      },
      {
        code: '*p',
        note: 'Buka isi alamat yang ditunjuk p.',
      },
      {
        code: '*p = 20;',
        note: 'Ubah isi lewat pointer; variabel aslinya ikut berubah.',
      },
      {
        code: 'struct Siswa {\n    std::string nama;\n    int umur;\n};',
        note: 'Struct: beberapa data digabung jadi satu paket.',
      },
      {
        code: 'Siswa s = {"Budi", 17};',
        note: 'Mengisi paket sesuai urutan bagian struct.',
      },
      {
        code: 's.nama   s.umur',
        note: 'Isi struct diakses dengan tanda titik.',
      },
      {
        code: 'enum Warna { MERAH, KUNING, HIJAU };',
        note: 'Enum: daftar pilihan tetap, berurutan mulai 0.',
      },
      {
        code: 'Warna w = HIJAU;',
        note: 'Variabel enum hanya boleh diisi nama pilihannya.',
      },
    ],
  },
  {
    sectionId: 8,
    items: [
      {
        code: 'class Kotak {\n    ...\n};',
        note: 'Class = cetakan; penutupnya wajib pakai titik koma.',
      },
      {
        code: 'Kotak k;',
        note: 'Object = hasil jadinya; siap dipakai di program.',
      },
      {
        code: 'k.panjang = 4;',
        note: 'Isi object diakses dengan tanda titik.',
      },
      {
        code: 'void cetak() {\n    ...\n}',
        note: 'Fungsi di dalam class disebut method.',
      },
      {
        code: 's.cetak();',
        note: 'Memanggil method object; jangan lupa kurung.',
      },
      {
        code: 'public:',
        note: 'Bagian yang boleh dipakai dari luar class.',
      },
      {
        code: 'private:',
        note: 'Bagian yang hanya boleh dipakai di dalam class.',
      },
      {
        code: 'int saldo = 100;',
        note: 'Ditulis sebelum public berarti otomatis private.',
      },
      {
        code: 'Siswa(std::string n) {\n    nama = n;\n}',
        note: 'Constructor: nama sama dengan class, tanpa tipe kembalian.',
      },
      {
        code: 'Siswa s("Budi");',
        note: 'Argumen constructor dikirim lewat kurung saat object dibuat.',
      },
    ],
  },
]
