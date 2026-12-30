import type { PreviewTab } from '../preview'

/** Short code samples + what each line means (wording as plain as the lessons). */
export const cppPreviewTabs: PreviewTab[] = [
  {
    id: 'output',
    label: 'Output',
    output: ['Halo, dunia!'],
    lines: [
      {
        code: '#include <iostream>',
        note: 'Mengambil alat input/output dari pustaka C++.',
      },
      {
        code: 'int main() {',
        note: 'Program C++ selalu mulai jalan dari fungsi main.',
      },
      {
        code: '    std::cout << "Halo, dunia!";',
        note: 'std::cout menampilkan tulisan ke layar.',
      },
      {
        code: '    return 0;',
        note: 'return 0 tanda program selesai dengan baik.',
      },
      {
        code: '}',
        note: 'Kurung kurawal penutup menandai akhir main.',
      },
    ],
  },
  {
    id: 'loop',
    label: 'Loop',
    output: ['1 2 3'],
    lines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input/output supaya bisa mencetak.',
      },
      {
        code: 'int main() {',
        note: 'Titik mulai program.',
      },
      {
        code: '    for (int i = 1; i <= 3; i++) {',
        note: 'for mengulang dari i = 1 sampai 3.',
      },
      {
        code: '        std::cout << i << " ";',
        note: 'Tiap putaran, angka i dicetak ke layar.',
      },
      {
        code: '    }',
        note: 'Kurung ini menutup isi loop.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan rapi.',
      },
    ],
  },
  {
    id: 'fungsi',
    label: 'Fungsi',
    output: ['Halo!'],
    lines: [
      {
        code: 'void sapa() {',
        note: 'void artinya fungsi ini tidak mengembalikan nilai.',
      },
      {
        code: '    std::cout << "Halo!";',
        note: 'Isi fungsi: mencetak satu kata.',
      },
      {
        code: '}',
        note: 'Akhir dari fungsi sapa.',
      },
      {
        code: 'int main() {',
        note: 'Program tetap mulai dari main.',
      },
      {
        code: '    sapa();',
        note: 'Memanggil fungsi sapa supaya jalan.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan baik.',
      },
    ],
  },
]
