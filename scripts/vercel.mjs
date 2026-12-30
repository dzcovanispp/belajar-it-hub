import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { rewriteKursus } from './pages.mjs'

/**
 * Pembuat `vercel.json`.
 *
 * Satu-satunya sumber aturan rewrite adalah data kursus (`scripts/pages.mjs`),
 * bukan tulisan tangan. Tiap alamat sah dapat satu aturan rewrite sendiri, jadi
 * alamat yang tidak terdaftar tidak cocok dengan apa pun dan Vercel menyajikan
 * `404.html` dengan status 404 (bukan 200 berisi halaman "tidak ditemukan").
 *
 * `vercel.json` tetap harus ada di repo karena Vercel membacanya sebelum build.
 * Karena itu berkasnya dihasilkan lalu di-commit, dan `npm run build` memeriksa
 * kecocokannya (`--periksa`) supaya tidak pernah tertinggal dari data materi.
 *
 * Jalankan:
 *   node scripts/vercel.mjs            tulis ulang vercel.json
 *   node scripts/vercel.mjs --periksa  gagal kalau vercel.json tidak sinkron
 */

const ROOT = resolve(import.meta.dirname, '..')
const BERKAS = join(ROOT, 'vercel.json')

/** Header keamanan dan cache. Bagian ini tidak bergantung pada data materi. */
const HEADERS = [
  {
    source: '/(.*)',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()',
      },
    ],
  },
  {
    source: '/assets/(.*)',
    headers: [
      {
        key: 'Cache-Control',
        value: 'public, max-age=31536000, immutable',
      },
    ],
  },
]

/** Isi `vercel.json` sebagai objek. */
export async function bangunVercel() {
  return {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    // Alamat dengan garis miring di akhir dibuang dulu (308) supaya aturan
    // rewrite per alamat tetap kena. Tanpa ini `/cpp/materi/x/` tidak cocok.
    trailingSlash: false,
    headers: HEADERS,
    rewrites: await rewriteKursus(),
  }
}

/** Isi `vercel.json` sebagai teks siap tulis. */
export async function teksVercel() {
  return `${JSON.stringify(await bangunVercel(), null, 2)}\n`
}

/** Alamat ngawur ini tidak boleh cocok dengan aturan apa pun. */
const CONTOH_NGAWUR = [
  '/aku-ngawur',
  '/cpp/ngawur',
  '/python/ngawur',
  '/cpp/materi/slug-ngawur',
  '/python/materi/slug-ngawur',
  '/cpp/materi/1-1-apa-itu-cpp/tambahan',
  '/cpp/ringkasan/tambahan',
]

/**
 * Periksa aturan rewrite: semua alamat sah harus punya aturan (kalau tidak,
 * deep link mati saat di-refresh), dan alamat ngawur tidak boleh punya aturan
 * (kalau punya, jadinya soft 404 lagi).
 *
 * Ini bukan mesin Vercel, hanya pencocokan sumber aturan persis — cukup untuk
 * menangkap salah tulis dan aturan pola `/(.*)` yang tidak diinginkan.
 */
export function periksaAturan(config) {
  const masalah = []
  const sumber = (config.rewrites ?? []).map((aturan) => aturan.source)

  for (const pattern of sumber) {
    if (/[*()]/.test(pattern)) {
      masalah.push(`rewrite berpola "${pattern}" membuat alamat ngawur ikut cocok (soft 404)`)
    }
  }

  for (const path of CONTOH_NGAWUR) {
    if (sumber.includes(path)) masalah.push(`alamat ngawur "${path}" justru punya rewrite`)
  }

  for (const aturan of config.rewrites ?? []) {
    if (aturan.destination !== '/index.html') {
      masalah.push(`rewrite "${aturan.source}" tidak menuju /index.html`)
    }
  }

  return masalah
}

/** Bagian utama: hanya jalan kalau berkas ini yang dipanggil, bukan di-import. */
const dijalankanLangsung =
  process.argv[1] !== undefined && resolve(process.argv[1]) === resolve(import.meta.filename)

if (dijalankanLangsung) {
  const target = await teksVercel()
  const sekarang = (() => {
    try {
      return readFileSync(BERKAS, 'utf8')
    } catch {
      return ''
    }
  })()

  const config = JSON.parse(target)
  const masalahAturan = periksaAturan(config)
  if (masalahAturan.length) {
    for (const baris of masalahAturan) console.error(`  GAGAL ${baris}`)
    process.exit(1)
  }

  if (process.argv.includes('--periksa')) {
    if (sekarang !== target) {
      console.error('  GAGAL vercel.json tidak sinkron dengan data kursus')
      console.error('        jalankan: npm run vercel:sync lalu commit hasilnya')
      process.exit(1)
    }
    console.log(
      `  ok   vercel.json sinkron: ${config.rewrites.length} alamat, tanpa pola catch-all`,
    )
  } else {
    writeFileSync(BERKAS, target)
    console.log(`vercel.json: ${config.rewrites.length} alamat ditulis`)
  }
}
