import CourseShell from '../CourseShell'
import { cppCourse } from '.'

/**
 * Pintu masuk kursus C++.
 * Dimuat terpisah (lazy) supaya membuka portal tidak ikut menarik 33 materi C++.
 */
export default function CppEntry() {
  return <CourseShell course={cppCourse} />
}
