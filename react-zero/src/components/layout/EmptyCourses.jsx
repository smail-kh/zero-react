
import { BookOpen, Search } from "lucide-react";
import "./style/EmptyCourses.css";

function EmptyCourses() {
  return (
    <div className="empty-courses">
      <div className="empty-icon">
        <BookOpen size={38} />
        <span className="search-icon">
          <Search size={18} />
        </span>
      </div>

      <h3>No courses found</h3>

      <p>
        We couldn't find any discounted courses
        at the moment. Check back later!
      </p>

      <a href="/courses" className="explore-btn">
        Explore all courses
      </a>
    </div>
  );
}

export default EmptyCourses;
