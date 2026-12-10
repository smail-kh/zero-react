
# Zero Web React

My React learning notes and examples.

## Table of Contents

- [React 101](#react-101)
  - [Children Prop](#children-prop)
  - [Conditional Rendering](#conditional-rendering)

---

## React 101

### Children Prop

The `children` prop allows you to pass content (text, HTML elements, or components) between a component's opening and closing tags.

**Example:**

```jsx
<CoursesGrid courses={courses}>
  <a href="/courses" className="view-all-courses">
    View All Courses
  </a>
</CoursesGrid>
```

**CoursesGrid.jsx**

```jsx
function CoursesGrid({ courses, children }) {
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
```

`{children}` renders the content passed inside the component tags.


### Conditional Rendering

note: the empty var is undefinde value ! 


Conditional rendering allows us to display different UI elements depending on a condition.

```jsx
function App() {
  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <h1>Welcome!</h1> : <h1>Please log in</h1>}
    </div>
  );
}
```

##folder data have the data came from the api and the data is in the json format 

<!-- note  when you when to add loop or conditional rendering inside jsx -->

Note: When you want to add a loop or conditional rendering inside JSX, you can use JavaScript expressions within curly braces `{}`. For example, you can use the `map()` function to loop through an array and render components for each item. example:

```inside jsx file
{courses.map((course) => (
  <CourseCard key={course.id} course={course} />
))}
```



