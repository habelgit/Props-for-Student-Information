import React from "react";
import ReactDOM from "react-dom/client";

// Child Component
function Student(props) {
  return (
    <div>
      <h3>Name: {props.name}</h3>
      <p>Age: {props.age}</p>
      <p>Course: {props.course}</p>
      <hr />
    </div>
  );
}

// Parent Component
function App() {
  return (
    <div>
      <h2>Student Information</h2>

      <Student name="James" age="18" course="Computer Science" />
      <Student name="Kaevon" age="16" course="Mathematics" />
      <Student name="Anna" age="20" course="Engineering" />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);