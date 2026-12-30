import CourseShell from '../CourseShell'
import { pythonCourse } from '.'

/**
 * Python course entry point.
 * Lazy-loaded as its own chunk so opening the portal never pulls in the
 * 35 Python lessons.
 */
export default function PythonEntry() {
  return <CourseShell course={pythonCourse} />
}
