import Header from './components/layout/header.jsx'
import Footer from './components/layout/footer.jsx'
import CoursesGrid from './components/layout/CoursesGrid.jsx'

import cssimg from '../src/assets/images/css.jpg'
import htmlimg from '../src/assets/images/html.jpg'

import './App.css'

function App() {

   const courses = [
        {
            id: 1,
            title: "HTML Fundamentals",
            category: "Frontend",
            description: "Learn HTML from scratch.",
            instructor: "Smail",
            duration: "10 hours",
            price: 29,
            image: htmlimg,
            discount: true
        },
        {
            id: 2,
            title: "CSS Mastery",
            category: "Frontend",
            description: "Master modern CSS.",
            instructor: "Smail",
            duration: "20 hours",
            price: 49,
            image: cssimg
            ,discount: false
        }
    ];



  return (
    <div className="App">
      <Header />
       <h1>Our Courses</h1>
      <CoursesGrid courses={courses} >
        <a href="/courses" className="view-all-courses">View All Courses children test</a>
      </CoursesGrid>
      <Footer />
    </div>
  )
}

export default App
