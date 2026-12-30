import CourseShell from '../CourseShell'
import { cppCourse } from '.'

/**
 * C++ course entry point.
 * Lazy-loaded as its own chunk so opening the portal never pulls in the
 * 33 C++ lessons.
 */
export default function CppEntry() {
  return <CourseShell course={cppCourse} />
}
