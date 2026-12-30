import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import PortalPage from './portal/PortalPage'
import ScrollToHash from './ScrollToHash'

/** One lazy chunk per course. */
const CppCourse = lazy(() => import('./courses/cpp/Entry'))
const PythonCourse = lazy(() => import('./courses/python/Entry'))

/** Shown while a course file is still downloading. */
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
