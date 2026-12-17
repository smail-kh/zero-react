import '../layout/style/CoursesInfo.css'

function CoursesInfo({courses}) {
    console.log(courses);
  return (
    <>
<h1>Our Courses</h1>

    <div className="courses-info">
    
      {/* <p>Total Courses: {courses.length}</p>
        <p>Payment Courses: {courses.filter(course => course.price > 0).length}</p>
        <p>Free Courses: {courses.filter(course => course.price === 0).length}</p>
        <p>Discounted Courses: {courses.filter(course => course.discount).length}</p> */}

        <div className="courses-card">

        <h2>Total Courses</h2>
        <p>{courses.length}</p>
        </div>

        <div className="courses-card">
        <h2>Payment Courses</h2>
        <p>{courses.filter(course => course.price > 0 ).length}</p>
        </div>

        <div className="courses-card">
        <h2>Free Courses</h2>
        <p>{courses.filter(course => course.price === 0).length}</p>
        </div>

        <div className="courses-card">
        <h2>Discounted Courses</h2>
        <p>{courses.filter(course => course.discount).length}</p>
        </div>
      
    </div>
    </>
  );
}

export default CoursesInfo;