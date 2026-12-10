 
import cssimg from '../assets/images/css.jpg'
import htmlimg from '../assets/images/html.jpg'
import jsimg from '../assets/images/dev.jpg'
 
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
            ,discount: true
        },
        {
            id: 3,
            title: "JavaScript Basics",
            category: "Programming",
            description: "Learn the fundamentals of JavaScript.",
            instructor: "Smail",
            duration: "30 hours",
            price: 79,
            image: jsimg
            ,discount: true
        }
    ];

export default courses