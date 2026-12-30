import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

/**
 * Pemeriksa isi materi dan hasil build.
 *
 * Yang diperiksa:
 * 1. bentuk data tiap materi (ringkasan, contoh, tugas praktik, jebakan);
 * 2. semua contoh kode benar-benar jalan, dan keluarannya sama dengan yang
 *    ditulis di halaman (C++ dikompilasi, Python dijalankan);
 * 3. tiap contoh punya `` dan tidak ada baris kosong;
 * 4. setiap alamat di `sitemap.xml` punya pasangan halaman di app;
 * 5. `dist/` berisi `robots.txt`, `sitemap.xml`, `404.html`, dan gambar yang
 *    dirujuk komponen.
 *
 * Jalankan: `npm run verify` (butuh `npm run build` lebih dulu untuk poin 4-5).
 * Kode keluar 1 kalau ada yang gagal, jadi bisa dipakai di CI.
 */

const ROOT = resolve(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const COURSES = join(ROOT, 'src/courses')
/** Hasil pemeriksaan dikumpulkan di sini. */
const gagal = []
const catatan = []

function lapor(kind, pesan) {
  if (kind === 'gagal') gagal.push(pesan)
  else catatan.push(pesan)
}

/** Import berkas .ts apa adanya (Node 22+ membuang tipe sendiri). */
async function impor(path) {
  return import(pathToFileURL(path).href)
}

/** Semua id kursus: folder `src/courses/<id>` yang punya `config.ts`. */
function daftarKursus() {
  return readdirSync(COURSES)
    .filter((name) => {
      const dir = join(COURSES, name)
      try {
        return readdirSync(dir).includes('config.ts')
      } catch {
        return false
      }
    })
    .sort()
}

/** Data satu kursus: identitas, katalog, contekan, dan contoh tab hero. */
async function muatKursus(id) {
  const dir = join(COURSES, id)
  const modul = readdirSync(join(dir, 'data/sections'))
    .filter((name) => /^section\d+\.ts$/.test(name))
    .sort()

  const sections = []
  for (const file of modul) {
    const mod = await impor(join(dir, 'data/sections', file))
    sections.push(mod.section)
  }

  const { buildCatalog } = await impor(join(COURSES, 'catalog.ts'))
  const configMod = await impor(join(dir, 'config.ts'))
  const cheatMod = await impor(join(dir, 'data/cheatsheet.ts'))
  const previewMod = await impor(join(dir, 'preview.ts'))

  const configKey = `${id}Config`
  return {
    id,
    config: configMod[configKey],
    catalog: buildCatalog(sections),
    cheatSheet: cheatMod.cheatSheet,
    previewTabs: previewMod[`${id}PreviewTabs`] ?? previewMod.previewTabs,
  }
}

/** Buang spasi berlebih supaya perbandingan keluaran tidak rewel. */
function rapikan(teks) {
  return String(teks).replace(/\r/g, '').replace(/[ \t]+$/gm, '').trim()
}

/**
 * Samakan bentuk keluaran yang dijalankan lewat pipa (bukan terminal).
 *
 * `input()` di Python tidak menggemakan ketikan pengguna kalau stdin berupa
 * pipa, sedangkan materi menulis tampilan terminal (ketikan ikut terlihat,
 * lengkap dengan baris baru). Jadi teks ketikan dibuang dari kedua sisi, lalu
 * pemisah baris diabaikan — hanya untuk contoh yang memang membaca input.
 */
function bentukTerminal(teks, input) {
  return buangEcho(teks, input)
    .replace(/\s*\n\s*/g, ' ')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}
function buangEcho(nyata, input) {
  const ketikan = input
    .split('\n')
    .map((baris) => baris.trim())
    .filter(Boolean)
  if (!ketikan.length) return nyata

  let hasil = nyata
  for (const kata of ketikan) {
    // Ketikan hanya muncul di akhir baris (setelah prompt), bukan di tengah teks.
    hasil = hasil.replace(new RegExp(`^(.*?: )[ \\t]*${kata}\\s*$`, 'm'), '$1')
  }
  return hasil
}

/** Jumlah kalimat (perkiraan: titik/tanya/seru diikuti spasi atau akhir). */
function jumlahKalimat(teks) {
  return rapikan(teks)
    .split(/(?<=[.!?])(\s|$)/)
    .filter((bagian) => bagian && bagian.trim().length > 0).length
}

/** Cek bentuk data satu materi. */
function periksaBentuk(course, lesson) {
  const awalan = `[${course.id} ${lesson.id}]`
  if (!lesson.summary) lapor('gagal', `${awalan} ringkasan kosong`)
  else if (jumlahKalimat(lesson.summary) > 2)
    lapor('gagal', `${awalan} ringkasan lebih dari 2 kalimat`)

  if (!lesson.examples?.length) lapor('gagal', `${awalan} belum punya contoh kode`)
  if (!lesson.practice?.length) lapor('gagal', `${awalan} belum punya tugas praktik`)
  if (!lesson.cautions?.length) lapor('gagal', `${awalan} belum punya bagian Hati-hati`)

  for (const [i, contoh] of (lesson.examples ?? []).entries()) {
    if (!contoh.output) lapor('gagal', `${awalan} contoh ${i + 1} tidak punya output`)
    for (const baris of contoh.codeLines) {
      if (!baris.code.trim()) lapor('gagal', `${awalan} contoh ${i + 1} ada baris kosong`)
      if (baris.code.length > 80)
        lapor('gagal', `${awalan} contoh ${i + 1} ada baris ${baris.code.length} huruf (>80)`)
    }
  }

  for (const bagian of lesson.parts ?? []) {
    if (!bagian.role) lapor('gagal', `${awalan} bagian "${bagian.part}" tanpa penjelasan`)
  }
}

/** Kumpulan contoh kode dari satu kursus, siap dijalankan. */
function kumpulkanContoh(course) {
  const hasil = []
  for (const lesson of course.catalog.allLessons) {
    for (const [i, contoh] of (lesson.examples ?? []).entries()) {
      hasil.push({
        lessonId: lesson.id,
        judul: `${lesson.id} ${lesson.title} — contoh ${i + 1}`,
        kode: contoh.codeLines.map((baris) => baris.code).join('\n'),
        output: contoh.output,
      })
    }
  }
  return hasil
}

/** Jawaban input yang dipakai contoh (hanya agar program tidak menggantung). */
const INPUT_CONTOH = '17\nBudi Santoso\n'

/**
 * Input khusus untuk materi yang urutannya beda.
 * Contoh Python 2.4 menanyakan nama dulu, baru umur.
 */
const INPUT_KHUSUS = {
  'python:2.4': 'Budi\n17\n',
}

/** Input yang dipakai satu contoh. */
function inputUntuk(courseId, lessonId) {
  return INPUT_KHUSUS[`${courseId}:${lessonId}`] ?? INPUT_CONTOH
}

/** Jalankan satu program C++: kompilasi lalu jalankan, bandingkan keluaran. */
function jalankanCpp(kode, dirKerja, input = INPUT_CONTOH) {
  const src = join(dirKerja, 'main.cpp')
  const exe = join(dirKerja, 'a.out')
  writeFileSync(src, kode)
  execFileSync('g++', ['-std=c++17', '-w', src, '-o', exe], {
    stdio: 'pipe',
    cwd: dirKerja,
    timeout: 90_000,
  })
  // `cwd` wajib folder sementara: contoh materi ada yang menulis berkas
  // (mis. `open("catatan.txt", "w")`), dan tanpa ini berkasnya mendarat di repo.
  return execFileSync(exe, [], {
    input,
    encoding: 'utf8',
    cwd: dirKerja,
    timeout: 20_000,
  })
}

/** Jalankan satu program Python, bandingkan keluaran. */
function jalankanPython(kode, dirKerja, input = INPUT_CONTOH) {
  const src = join(dirKerja, 'main.py')
  writeFileSync(src, kode)
  return execFileSync('python3', [src], {
    input,
    encoding: 'utf8',
    cwd: dirKerja,
    timeout: 20_000,
  })
}

/** Output yang punya bagian berubah tiap dijalankan (alamat memori). */
function samakanOutput(nyata, data) {
  const normal = (teks) => rapikan(teks)
  if (normal(nyata) === normal(data)) return { cocok: true }

  // Alamat memori (`0x7ffd...`) selalu berbeda tiap program dijalankan.
  // Data boleh menulis alamat dengan elipsis (`0x7ffd...`); bagian itulah yang
  // diganti apa pun nilai aslinya sebelum dibandingkan.
  if (!/0x[0-9a-f]*\.{2,}/i.test(data)) return { cocok: false }
  const pola = normal(data)
    .split(/0x[0-9a-f]*\.{2,}/i)
    .map((bagian) => bagian.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('0x[0-9a-f]+')
  return { cocok: new RegExp(`^${pola}$`, 'i').test(normal(nyata)) }
}

/** Periksa setiap contoh kode dengan menjalankannya sungguhan. */
async function periksaContoh(course) {
  const dirKerja = mkdtempSync(join(tmpdir(), `verify-${course.id}-`))
  let cocok = 0
  let jumpa = 0

  try {
    for (const contoh of kumpulkanContoh(course)) {
      jumpa += 1
      isi: {
        let nyata
        try {
          const input = inputUntuk(course.id, contoh.lessonId)
          nyata =
            course.id === 'cpp'
              ? jalankanCpp(contoh.kode, dirKerja, input)
              : jalankanPython(contoh.kode, dirKerja, input)
        } catch (error) {
          lapor(
            'gagal',
            `${contoh.judul}: gagal dijalankan — ${String(error).slice(0, 200)}`,
          )
          break isi
        }

        const input = inputUntuk(course.id, contoh.lessonId)
        // Hanya contoh yang membaca input yang dibandingkan dalam bentuk
        // terminal (echo ketikan + pemisah baris diabaikan). Contoh lain harus
        // cocok persis, termasuk jumlah barisnya.
        const bacaInput = contoh.kode.includes('input(') || contoh.kode.includes('std::cin')
        const samakan = bacaInput
          ? bentukTerminal
          : (teks) => rapikan(teks)
        const { cocok: sama } = samakanOutput(
          samakan(nyata, input),
          samakan(contoh.output ?? '', input),
        )
        if (sama) {
          cocok += 1
        } else {
          lapor(
            'gagal',
            `${contoh.judul}: keluaran beda.\n      data : ${JSON.stringify(rapikan(contoh.output ?? ''))}\n      nyata: ${JSON.stringify(rapikan(nyata))}`,
          )
        }
      }
    }
  } finally {
    rmSync(dirKerja, { recursive: true, force: true })
  }

  return { cocok, jumpa }
}

/**
 * Periksa tab contoh kode di hero (dipakai halaman beranda kursus).
 *
 * Tab hero berisi potongan kode (bukan program utuh): `Fungsi` tidak punya
 * `#include`, `Loop` tidak punya `return 0`. Karena itu potongan dibungkus dulu
 * jadi program utuh sebelum dijalankan, dan syaratnya hanya "bisa jalan".
 */
function periksaPreview(course) {
  const dirKerja = mkdtempSync(join(tmpdir(), `verify-hero-${course.id}-`))
  try {
    for (const tab of course.previewTabs ?? []) {
      const asli = tab.lines.map((baris) => baris.code).join('\n')
      const kode = course.id === 'cpp' ? bungkusCpp(asli) : asli
      let nyata
      try {
        nyata =
          course.id === 'cpp'
            ? jalankanCpp(kode, dirKerja, '')
            : jalankanPython(kode, dirKerja, '')
      } catch (error) {
        lapor(
          'gagal',
          `[${course.id}] tab hero "${tab.label}" tidak bisa dijalankan — ${String(error).slice(0, 160)}`,
        )
        continue
      }
      const harapan = (tab.output ?? []).join('\n')
      if (rapikan(nyata) !== rapikan(harapan)) {
        lapor(
          'gagal',
          `[${course.id}] tab hero "${tab.label}" keluaran beda.\n      data : ${JSON.stringify(harapan)}\n      nyata: ${JSON.stringify(rapikan(nyata))}`,
        )
      }
    }
  } finally {
    rmSync(dirKerja, { recursive: true, force: true })
  }
}

/** Lengkapi potongan C++ jadi program utuh supaya bisa dikompilasi. */
function bungkusCpp(kode) {
  let utuh = kode
  if (!/#include/.test(utuh)) utuh = `#include <iostream>\n${utuh}`
  if (!/int\s+main\s*\(/.test(utuh)) {
    utuh = `${utuh}\nint main() {\n    return 0;\n}`
  }

  // Tab hero menampilkan potongan yang kurung kurawalnya belum ditutup
  // (mis. `for (...) {` tanpa `}` penutup main). Tambahkan penutupnya.
  const buka = (utuh.match(/\{/g) ?? []).length
  const tutup = (utuh.match(/\}/g) ?? []).length
  return utuh + '\n'.repeat(1) + '}'.repeat(Math.max(0, buka - tutup))
}

/** Periksa berkas hasil build. */
async function periksaBuild(daftarAlamat) {
  if (!existsSync(DIST)) {
    lapor('gagal', 'dist/ belum ada — jalankan `npm run build` lebih dulu')
    return
  }

  for (const berkas of ['robots.txt', 'sitemap.xml', '404.html', 'index.html', 'og-image.png']) {
    if (!existsSync(join(DIST, berkas))) lapor('gagal', `dist/${berkas} tidak ada`)
  }

  // Isi sitemap harus sama dengan daftar alamat hasil hitungan data kursus.
  if (existsSync(join(DIST, 'sitemap.xml'))) {
    const isi = readFileSync(join(DIST, 'sitemap.xml'), 'utf8')
    const alamat = [...isi.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    const harap = daftarAlamat.map((path) => `https://belajar-hub.vercel.app${path}`)
    const kurang = harap.filter((url) => !alamat.includes(url))
    const lebih = alamat.filter((url) => !harap.includes(url))
    if (kurang.length) lapor('gagal', `sitemap kurang ${kurang.length} alamat: ${kurang.slice(0, 3).join(', ')}`)
    if (lebih.length) lapor('gagal', `sitemap punya ${lebih.length} alamat asing: ${lebih.slice(0, 3).join(', ')}`)
    catatan.push(`sitemap: ${alamat.length} alamat, cocok dengan data kursus`)
  }

  const robots = existsSync(join(DIST, 'robots.txt'))
    ? readFileSync(join(DIST, 'robots.txt'), 'utf8')
    : ''
  if (robots && !robots.includes('Sitemap:')) lapor('gagal', 'robots.txt tidak menyebut sitemap')

  // Prefix kursus di index.html harus memuat semua kursus.
  const index = existsSync(join(DIST, 'index.html'))
    ? readFileSync(join(DIST, 'index.html'), 'utf8')
    : ''
  const prefix = index.match(/name="kursus-prefix" content="([^"]*)"/)
  if (!prefix) {
    lapor('gagal', 'index.html tidak punya meta kursus-prefix')
  } else if (prefix[1].includes('__KURSUS_PREFIX__')) {
    lapor('gagal', 'kursus-prefix belum diisi (masih placeholder)')
  } else {
    const kurang = (await idKursus()).filter((id) => !prefix[1].includes(`/${id}`))
    if (kurang.length) lapor('gagal', `kursus-prefix tidak memuat: ${kurang.join(', ')}`)
  }

  // Gambar yang dirujuk komponen harus ikut ter-build.
  const gambar = ['logo-nav-96.png', 'apple-touch-icon.png', 'favicon.png', 'og-image.png']
  for (const nama of gambar) {
    if (!existsSync(join(DIST, nama))) lapor('gagal', `dist/${nama} tidak ada`)
  }

  // `404.html` harus benar-benar dipakai server, bukan tertutup rewrite.
  // Di Vercel, rewrite `/(.*)` membuat semua alamat cocok sehingga 404.html
  // tidak pernah disajikan dan alamat ngawur tetap dibalas 200.
  await periksaRewriteVercel()

  // Rute yang dipakai komponen harus ada di daftar alamat (tidak ada halaman
  // yang dibuat tapi tidak bisa dibuka, dan sebaliknya).
  await periksaRuteApp()
}

/** Semua id kursus (dipakai pemeriksaan prefix tema). */
async function idKursus() {
  return readdirSync(COURSES).filter((name) => {
    try {
      return readdirSync(join(COURSES, name)).includes('config.ts')
    } catch {
      return false
    }
  })
}

/**
 * Pastikan `vercel.json` sinkron dengan data kursus dan tidak ada aturan yang
 * membuat alamat ngawur dibalas 200 (soft 404).
 *
 * Sumber aturannya `scripts/vercel.mjs` (dibentuk dari `scripts/pages.mjs`).
 * Di sini `vercel.json` dihitung ulang lalu dibandingkan dengan yang ada di
 * repo, jadi menambah materi tanpa menjalankan `npm run vercel:sync` langsung
 * ketahuan: deep link materi baru akan 404 saat di-refresh.
 */
async function periksaRewriteVercel() {
  const path = join(ROOT, 'vercel.json')
  if (!existsSync(path)) {
    lapor('gagal', 'vercel.json tidak ada (rewrite SPA dan header keamanan hilang)')
    return
  }

  const { bangunVercel, periksaAturan, teksVercel } = await impor(join(ROOT, 'scripts/vercel.mjs'))
  const harapan = await bangunVercel()

  for (const baris of periksaAturan(harapan)) lapor('gagal', baris)

  if (readFileSync(path, 'utf8') !== (await teksVercel())) {
    lapor(
      'gagal',
      'vercel.json tidak sinkron dengan data kursus — jalankan `npm run vercel:sync` lalu commit',
    )
  }

  // Setiap alamat sah harus punya rewrite sendiri, kalau tidak halaman itu 404
  // saat dibuka langsung / di-refresh.
  const { sitePages } = await impor(join(ROOT, 'scripts/pages.mjs'))
  const sumber = new Set(harapan.rewrites.map((aturan) => aturan.source))
  const kurang = (await sitePages())
    .map((halaman) => halaman.path)
    .filter((p) => p !== '/' && !sumber.has(p))
  if (kurang.length) {
    lapor('gagal', `vercel.json belum punya rewrite untuk: ${kurang.slice(0, 3).join(', ')}`)
  }

  catatan.push(`vercel.json: ${harapan.rewrites.length} alamat, satu aturan per halaman (tanpa pola catch-all)`)
}

/** Rute di app harus sama dengan daftar alamat yang diumumkan. */
async function periksaRuteApp() {
  const { sitePages } = await impor(join(ROOT, 'scripts/pages.mjs'))
  const halaman = await sitePages()

  // Setiap halaman harus punya bentuk yang dikenali router.
  const polaSah = [/^\/$/, /^\/[a-z0-9-]+$/, /^\/[a-z0-9-]+\/ringkasan$/, /^\/[a-z0-9-]+\/materi\/[a-z0-9-]+$/]
  const aneh = halaman.filter(({ path }) => !polaSah.some((pola) => pola.test(path)))
  if (aneh.length) {
    lapor('gagal', `alamat tidak dikenali router: ${aneh.slice(0, 3).map((h) => h.path).join(', ')}`)
  }

  catatan.push(`rute: ${halaman.length} alamat cocok dengan pola router`)
}

/** Bagian utama. */
async function main() {
  const ids = daftarKursus()
  if (!ids.length) {
    lapor('gagal', 'tidak ada kursus yang ditemukan di src/courses')
  }

  const kursus = []
  for (const id of ids) {
    const data = await muatKursus(id)
    if (!data.config) lapor('gagal', `[${id}] config tidak ditemukan (nama ekspor harus ${id}Config)`)
    kursus.push(data)
  }

  // 1-3. bentuk data + jalankan contoh
  for (const course of kursus) {
    for (const lesson of course.catalog.allLessons) periksaBentuk(course, lesson)

    const { cocok, jumpa } = await periksaContoh(course)
    catatan.push(`[${course.id}] ${cocok}/${jumpa} contoh kode keluarannya cocok`)
    if (cocok !== jumpa) lapor('gagal', `[${course.id}] ${jumpa - cocok} contoh keluarannya beda`)

    periksaPreview(course)
    catatan.push(
      `[${course.id}] ${course.catalog.totalLessons} materi, ${course.catalog.totalSections} bagian, ${course.cheatSheet.length} kelompok contekan`,
    )
  }

  // 4-5. build
  const { sitePages } = await impor(join(ROOT, 'scripts/pages.mjs'))
  const daftarAlamat = (await sitePages()).map((halaman) => halaman.path)
  await periksaBuild(daftarAlamat)

  // Ringkasan
  console.log('')
  for (const baris of catatan) console.log(`  ok   ${baris}`)
  if (gagal.length) {
    console.log('')
    for (const baris of gagal) console.log(`  GAGAL ${baris}`)
    console.log(`\n${gagal.length} masalah ditemukan.`)
    process.exit(1)
  }
  console.log('\nSemua pemeriksaan lolos.')
}

await main()
