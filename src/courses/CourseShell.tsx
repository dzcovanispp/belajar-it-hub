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

/** Course routes, relative to the course prefix. */
function CoursePages() {
  const { routes } = useCourse()

  return (
    <main>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path={routes.patterns.lesson} element={<LessonPage />} />
        <Route path={routes.patterns.cheatSheet} element={<CheatSheetPage />} />
        {/* Unknown addresses render the 404 page, matching the server status. */}
        <Route path="*" element={<NotFoundPage embedded />} />
      </Routes>
    </main>
  )
}

/** Frame of one course: theme, navbar, pages, quick search. */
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
