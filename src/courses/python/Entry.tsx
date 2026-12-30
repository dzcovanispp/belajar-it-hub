import CourseShell from '../CourseShell'
import { pythonCourse } from '.'

/**
 * Pintu masuk kursus Python.
 * Dimuat terpisah (lazy) supaya membuka portal tidak ikut menarik 35 materi Python.
 */
export default function PythonEntry() {
  return <CourseShell course={pythonCourse} />
}
