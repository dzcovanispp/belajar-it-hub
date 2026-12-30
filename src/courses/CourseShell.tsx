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
 * Course page body. Split from CourseShell so it can call useCourse() — the
 * provider must already be mounted above it. Route patterns here are
 * RELATIVE to the course prefix, e.g. `/cpp` + `materi/:slug`.
 */
function CoursePages() {
  const { routes } = useCourse()

  return (
    <main>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path={routes.patterns.lesson} element={<LessonPage />} />
        <Route path={routes.patterns.cheatSheet} element={<CheatSheetPage />} />
        {/*
         * Unknown addresses under the course prefix render the 404 page
         * instead of silently redirecting to the course home: the server
         * already answers 404 for them, so the visible page must match the
         * status.
         */}
        <Route path="*" element={<NotFoundPage embedded />} />
      </Routes>
    </main>
  )
}

/**
 * Frame of one course: theme, Navbar, pages, and quick search. Components
 * inside never know which course is open — all data comes from context, so
 * C++ and Python run on exactly the same code.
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
