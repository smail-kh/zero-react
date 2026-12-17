 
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
            price: 0,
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
        },
        {
            id: 4,
            title: "React for Beginners",
            category: "Frontend",
            description: "Get started with React.",
            instructor: "Smail",
            duration: "40 hours",
            price: 99,
            image: jsimg
            ,discount: false
        },

    ];

export default courses