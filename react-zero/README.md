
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

## note in function 
### using the function with brackets and without brackets

1. **With brackets**: When you call a function with brackets (e.g., `myFunction()`), it executes the function immediately and returns its result.

2. **Without brackets**: When you reference a function without brackets (e.g., `myFunction`), it does not execute the function immediately. Instead, it passes the function itself as a reference, allowing it to be called later, such as in event handlers or callbacks.

3. **Example**:

```jsx
function handleClick() {
  console.log('Button clicked!');
}

onClick={handleClick} // Passes the function reference, will be called when the button is clicked
onClick={handleClick()} // Executes the function immediately and assigns its return value to onClick
```
4. **In case need to pass parameters to the function**: You can use an arrow function to call the function with parameters when needed.

```jsx
onClick={() => handleClick(param1, param2)} // Calls handleClick with parameters when the button is clicked
```
**remmarks**: Using an arrow function in the event handler allows you to pass arguments to the function while still deferring its execution until the event occurs.
if you use the function with brackets it will execute the function immediately and assign its return value to the event handler, which is not what you want in most cases.