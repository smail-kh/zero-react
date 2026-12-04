import '../layout/style/coursesGrid.css'
import CourseCard from './CourseCard.jsx'

function CoursesGrid({ courses, children }) {
  console.log({ ...courses });
  return (
    <>
    <div className="courses-grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
    {children}
    </>
  );
}

export default CoursesGrid;