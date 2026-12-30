import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import PortalPage from './portal/PortalPage'
import ScrollToHash from './ScrollToHash'

/**
 * Tiap kursus dimuat terpisah (lazy): buka portal tidak ikut menarik materi
 * C++ maupun Python. Satu kursus = satu berkas JS sendiri.
 */
const CppCourse = lazy(() => import('./courses/cpp/Entry'))
const PythonCourse = lazy(() => import('./courses/python/Entry'))

/** Tampilan sementara selagi berkas kursus diunduh. */
function CourseLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-page px-4">
      <p className="text-sm text-ink-muted" role="status">
        Memuat materi...
      </p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Suspense fallback={<CourseLoading />}>
        <Routes>
          <Route path="/" element={<PortalPage />} />
          <Route path="/cpp/*" element={<CppCourse />} />
          <Route path="/python/*" element={<PythonCourse />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
