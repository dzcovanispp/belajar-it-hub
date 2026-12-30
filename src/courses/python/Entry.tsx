import CourseShell from '../CourseShell'
import { pythonCourse } from '.'

/** Python course entry point (lazy chunk). */
export default function PythonEntry() {
  return <CourseShell course={pythonCourse} />
}
