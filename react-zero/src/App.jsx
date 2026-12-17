import Header from './components/layout/header.jsx'
import Footer from './components/layout/footer.jsx'
import CoursesGrid from './components/layout/CoursesGrid.jsx'
import courses from './data/courses.js'

import CoursesInfo from './components/layout/CoursesInfo.jsx'



import './App.css'
import EmptyCourses from './components/layout/EmptyCourses.jsx'

function App() {
  // handel the case when courses is undefined or null
  const filteredCourses = (courses ?? []).filter(
    (course) => course.price <100
  );

  console.log(filteredCourses);

  return (
    <div className="App">
      <Header />
      <CoursesInfo courses={filteredCourses}/>

      


      {filteredCourses.length > 0 ? (
        <CoursesGrid courses={filteredCourses}>
          <a href="/courses" className="view-all-courses">
            View All Courses
          </a>
        </CoursesGrid>
      ) : (
        <EmptyCourses />
      )}

      <Footer />
    </div>
  );
}

export default App;