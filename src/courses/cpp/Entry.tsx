import CourseShell from '../CourseShell'
import { cppCourse } from '.'

/** C++ course entry point (lazy chunk). */
export default function CppEntry() {
  return <CourseShell course={cppCourse} />
}
