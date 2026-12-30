import type { PreviewTab } from '../preview'

/** Short code samples + what each line means (wording as plain as the lessons). */
export const pythonPreviewTabs: PreviewTab[] = [
  {
    id: 'output',
    label: 'Output',
    lines: [
      {
        code: '# Program Python pertama',
        note: 'Tulisan setelah # cuma catatan, tidak dijalankan.',
      },
      {
        code: 'print("Halo, dunia!")',
        note: 'print() menampilkan tulisan ke layar.',
      },
      {
        code: 'nama = "Budi"',
        note: 'nama adalah variabel (kotak penyimpan) berisi teks.',
      },
      {
        code: 'print("Hai,", nama)',
        note: 'Isi variabel nama diambil lalu ikut dicetak.',
      },
    ],
    output: ['Halo, dunia!', 'Hai, Budi'],
  },
  {
    id: 'loop',
    label: 'Loop',
    lines: [
      {
        code: '# Ulangi 3 kali',
        note: 'Komentar ini menjelaskan maksud kode di bawahnya.',
      },
      {
        code: 'for i in range(1, 4):',
        note: 'for mengulang perintah; i berjalan dari 1 sampai 3.',
      },
      {
        code: '    print("Putaran", i)',
        note: 'Isi loop ditulis 4 spasi lebih masuk dari for.',
      },
      {
        code: 'print("Selesai")',
        note: 'Setelah loop usai, baris ini jalan sekali saja.',
      },
    ],
    output: ['Putaran 1', 'Putaran 2', 'Putaran 3', 'Selesai'],
  },
  {
    id: 'fungsi',
    label: 'Fungsi',
    lines: [
      {
        code: 'def sapa(nama):',
        note: 'def membuat fungsi (perintah yang dikemas) bernama sapa.',
      },
      {
        code: '    print("Halo,", nama)',
        note: 'Isi fungsi: mencetak sapaan sesuai nama.',
      },
      {
        code: 'sapa("Budi")',
        note: 'Memanggil fungsi sapa supaya benar-benar jalan.',
      },
    ],
    output: ['Halo, Budi'],
  },
]
