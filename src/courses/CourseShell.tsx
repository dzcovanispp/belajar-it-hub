import { Route, Routes } from 'react-router-dom'
import NotFoundPage from '../NotFoundPage'
import ThemeScope from '../theme'
import Navbar from './components/layout/Navbar'
import QuickSearch from './components/layout/QuickSearch'
import { CourseProvider, useCourse } from './course'
import type { CourseRuntime } from './course'
import CheatSheetPage from './pages/CheatSheetPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'

/**
 * Isi halaman kursus. Dipisah dari CourseShell supaya bisa memakai
 * useCourse() (butuh Provider yang sudah terpasang di atasnya).
 * Pola rute di sini RELATIF terhadap prefix kursus, contoh `/cpp` + `materi/:slug`.
 */
function CoursePages() {
  const { routes } = useCourse()

  return (
    <main>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path={routes.patterns.materi} element={<LessonPage />} />
        <Route path={routes.patterns.ringkasan} element={<CheatSheetPage />} />
        {/*
         * Alamat asing di dalam prefix kursus menampilkan halaman 404, bukan
         * dialihkan diam-diam ke beranda kursus: server sudah membalas 404 untuk
         * alamat itu, jadi halaman yang terlihat harus sama dengan statusnya.
         */}
        <Route path="*" element={<NotFoundPage embedded />} />
      </Routes>
    </main>
  )
}

/**
 * Kerangka satu kursus: tema, Navbar, halaman, dan kotak cari cepat.
 * Komponen di dalamnya tidak tahu kursus apa yang sedang dibuka — semua data
 * datang dari context, jadi C++ dan Python memakai kode yang sama persis.
 */
export default function CourseShell({ course }: { course: CourseRuntime }) {
  return (
    <CourseProvider course={course}>
      <ThemeScope theme={course.config.id as 'cpp' | 'python'} />
      <Navbar />
      <CoursePages />
      <QuickSearch />
    </CourseProvider>
  )
}
