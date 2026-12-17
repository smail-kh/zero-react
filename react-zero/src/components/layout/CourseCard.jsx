
import './style/courseCard.css';

function CourseCard({ course }) {
    function showCourseDetails() {
        // Implement the logic to show course details
        console.log(`Showing details for course: ${course.title}`);
    }
    return (
        <div className="course-card">
            <img
                src={course.image}
                alt={course.title}
                className="course-image"
            />

            <div className="course-content">
                <span className="course-category">
                    {course.category}
                </span>

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <div className="course-info">
                    <span>👨‍🏫 {course.instructor}</span>
                    <span>⏱️ {course.duration}</span>
                </div>

                <div className="course-footer">
                    <span className="course-price">
                        {course.price===0 ? 'Free' : course.price}
                        {course.discount && <span className="discount"> Discount</span>}
                    </span>

                    <button type="button" onClick={showCourseDetails} >View Course</button>
                </div>
            </div>
        </div>
    );
}

export default CourseCard;
