# Belajar IT

Satu aplikasi web untuk portal belajar IT **dan** semua kursus materinya.

- `/` — portal (daftar materi)
- `/cpp` — kursus C++ (33 materi, 8 bagian)
- `/python` — kursus Python (35 materi, 8 bagian)

Dulu ketiganya tiga repo dan tiga web terpisah. Sekarang satu repo, satu deploy,
satu domain: portal dan kursus tinggal di path berbeda. Yang berbeda hanya tema
dan isi materinya, komponennya satu.

## Perintah

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # cek tipe saja
npm run build      # tsc -b + vite build + berkas SEO ke dist/
npm run verify     # periksa isi materi + hasil build (butuh dist/)
npm run preview    # coba hasil build
```

Wajib `npm run build` hijau sebelum push: satu deploy melayani tiga halaman.
`npm run verify` juga wajib hijau — GitHub Actions menjalankan keduanya di
setiap push dan pull request (`.github/workflows/periksa.yml`).

`npm run verify` menjalankan **semua contoh kode** (34 C++ dikompilasi dengan
`g++`, 37 Python dijalankan dengan `python3`) lalu membandingkan keluarannya
dengan teks yang tertulis di halaman, plus memeriksa bentuk data materi,
`sitemap.xml`, `robots.txt`, `404.html`, `vercel.json`, dan rute app. Artinya
salah ketik satu keluaran contoh langsung bikin CI merah.

## Halaman dan metadata

| Alamat | Halaman |
| --- | --- |
| `/` | portal |
| `/cpp`, `/python` | beranda kursus |
| `/cpp/ringkasan`, `/python/ringkasan` | contekan sintaks |
| `/cpp/materi/<slug>` | satu materi |
| lainnya | halaman 404 (status 404, `noindex`) |

Metadata tiap halaman (judul, `description`, `canonical`, `og:*`, `twitter:*`)
diperbarui saat halaman dibuka, jadi tautan materi tampil sebagai tautan materi —
bukan tautan beranda. Satu sumber alamat produksi ada di `src/site.ts`. Nilai
yang sama juga ditulis di `index.html` untuk crawler yang tidak menjalankan
JavaScript.

`robots.txt`, `sitemap.xml`, dan `404.html` **tidak ada di repo**: ketiganya
dibuat oleh `scripts/seo.mjs` sesudah build dari data kursus. Menambah materi
otomatis menambah alamat di sitemap.

`vercel.json` **dibuat**, bukan ditulis tangan: `npm run vercel:sync` menulis
satu aturan rewrite per alamat yang sah dari `scripts/pages.mjs`. Pola
`/(.*)`/`/cpp/(.*)` sengaja tidak dipakai — pola itu membuat alamat apa pun
cocok, sehingga `404.html` tidak pernah disajikan dan alamat ngawur dibalas 200
berisi halaman "tidak ditemukan" (soft 404, ikut terindeks mesin pencari).
Dengan satu aturan per alamat, yang tidak terdaftar jatuh ke `404.html` dengan
status 404 sungguhan. Menambah materi = jalankan `npm run vercel:sync` lalu
commit `vercel.json`; `npm run build` dan `npm run verify` gagal kalau lupa.


## Struktur

```
scripts/
  seo.mjs                buat sitemap.xml, robots.txt, 404.html sesudah build
  vercel.mjs             buat/periksa vercel.json (satu rewrite per alamat)
  pages.mjs              daftar alamat halaman dari data kursus (dipakai 2 skrip)
  verify.mjs             pemeriksa isi materi + hasil build (npm run verify)

src/
  index.css              satu sistem tema (lihat bagian Tema)
  App.tsx                rute: / , /cpp/* , /python/* , 404
  NotFoundPage.tsx       halaman alamat tidak dikenal (noindex)
  site.ts                alamat produksi + metadata beranda (tanpa DOM)
  seo.ts                 pasang judul/description/canonical/og per halaman
  theme.tsx              pasang <html data-theme="...">
  ScrollToHash.tsx       scroll ke #anchor saat pindah halaman

  portal/                halaman portal (tema gelap indigo)
    PortalPage.tsx
    components/          Navbar, HeroSection, HeroVisual, CourseCard, Footer
    data/courses.ts      kartu kursus; kursus aktif dibentuk dari config kursus
    types.ts

  courses/               kode yang dipakai SEMUA kursus
    course.tsx           tipe CourseConfig + Provider + useCourse/useProgress/usePageTitle
    catalog.ts           buildCatalog(): daftar materi, pencarian, navigasi
    progress.ts          createProgressStore(): progres di localStorage per kursus
    highlight.ts         createHighlighter(): pewarnaan sintaks per bahasa
    routes.ts            createCourseRoutes(): /cpp, /cpp/ringkasan, /cpp/materi/:slug
    cheatsheet.ts        tipe contekan sintaks
    preview.ts           tipe mini editor di hero
    list.ts              daftar kursus (untuk menu "Pindah kursus" & kartu portal)
    CourseShell.tsx      kerangka satu kursus: tema + Navbar + halaman + cari cepat
    components/          Navbar, LessonSidebar, QuickSearch, CodeBlock, dll
    pages/               HomePage, LessonPage, CheatSheetPage
    hooks/               useMediaQuery, useQuickSearch
    cpp/                 config, preview, index (runtime), Entry, data/
    python/              idem
```

Aturan penting: **komponen di `courses/components` dan `courses/pages` tidak
boleh tahu kursus apa yang sedang dibuka.** Semua data diambil lewat
`useCourse()` (`config`, `routes`, `catalog`, `cheatSheet`, `highlightPerLine`,
`previewTabs`, `progress`). Satu-satunya yang berbeda antar kursus adalah isi
folder `courses/<id>/`.

## Menambah kursus baru

Contoh menambah kursus "Linux" di `/linux`:

1. `src/courses/linux/config.ts` — salin `cpp/config.ts`, ganti `id`, `name`,
   `title`, `shortName`, `logo`, `codeLabel`, `searchPlaceholder`, `cheatIntro`,
   `cheatSearchPlaceholder`, dan `card`.
2. `src/courses/linux/preview.ts` — 3 tab contoh kode untuk mini editor hero.
3. `src/courses/linux/data/sections/section01.ts` … — materi; satu file satu
   bagian, mengekspor `section`. Tidak perlu daftar manual di tempat lain.
4. `src/courses/linux/data/cheatsheet.ts` — contekan sintaks per bagian.
5. `src/courses/linux/index.ts` + `Entry.tsx` — salin dari Python, ganti bahasa
   grammar (`highlight.js/lib/languages/...`) dan id kunci progres.
6. `src/courses/list.ts` — tambahkan config-nya ke `courseConfigs`.
7. `src/App.tsx` — tambahkan satu rute, misal
   `const LinuxCourse = lazy(() => import('./courses/linux/Entry'))` lalu
   `<Route path="/linux/*" element={<LinuxCourse />} />`.
8. `src/index.css` — tambahkan blok `html[data-theme="linux"] { ... }` berisi
   nilai `--t-*` (minimal salin dari `python`, ganti warna aksennya).
9. Taruh logo di `public/brand/` (versi navbar) dan `public/logos/` (versi kartu).

Kartu di portal otomatis muncul karena dibentuk dari `config.ts`.

## Tema

Semua warna punya nama semantik (`--t-page`, `--t-accent`, `--t-hero-from`,
`--t-soft`, …), bukan nama warna. Nilainya ditukar per halaman lewat
`<html data-theme="portal|cpp|python">`. Blok `@theme inline` di `index.css`
memetakan token itu jadi utility Tailwind, jadi di komponen cukup menulis
`bg-accent`, `text-ink`, `border-line` — tidak ada warna yang ditulis langsung.

`inline` pada `@theme` wajib: tanpa itu nilai terkunci di `:root` dan ganti tema
per halaman tidak jalan.

Warna sintaks kode juga per tema: `html[data-theme="cpp"] .hljs-*`. Menambah
bahasa baru = tambah blok itu, jangan menimpa warna kursus lain.

## Progres belajar

Disimpan di localStorage dengan kunci per kursus
(`belajar-cpp-progress-v1`, `belajar-python-progress-v1`), jadi progres C++ dan
Python tidak saling menimpa walau satu domain. Progres lama dari domain web
sebelumnya tidak terbawa otomatis: beda origin = beda localStorage.

## Deploy

Vercel, statis. `vercel.json` berisi satu aturan rewrite SPA per alamat yang
sah (dibuat `npm run vercel:sync`), plus header keamanan dan cache panjang untuk
`/assets/*`, jadi `/cpp/materi/...` tidak 404 saat dibuka langsung atau
di-refresh. Alamat yang tidak terdaftar jatuh ke `404.html` dengan status 404
sungguhan, dan app menampilkan halaman 404 di dalam kerangka kursus — bukan
diam-diam mengalihkan ke beranda.

```bash
npm run build
npx vercel deploy --prod
```

Domain lama (`belajar-cpp-woad`, `belajar-python-delta`) sebaiknya diarahkan
redirect 301 ke `/cpp` dan `/python` supaya tautan lama tetap hidup.
