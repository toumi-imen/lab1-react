import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// variable outside component
const courseTitle = "Advanced Web Development";

export default function App() {

  // variable inside component
  const studentName = "Imen";

  // object
  const student = {
    name: "Imen",
    age: 21,
    track: "Business IT"
  };

  // function
  function sayHello() {
    return `Hello ${studentName}, welcome back!`;
  }

  return (
    <div>

      <h1>My React Journey Starts Now 🚀</h1>

      <p>Student Name: {studentName}</p>

      <p>Course: {courseTitle}</p>

      <p>Welcome to {courseTitle}, {studentName}!</p>

      <label htmlFor="username">Enter your username:</label>
      <input type="text" id="username" />

      <h3>Student Information</h3>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>

      <p>{sayHello()}</p>

      {/*
        Reflection:

        One thing I understand well:
        Using variables inside JSX with {}.

        One thing still confusing:
        How state works in React.

        One mistake I made and fixed:
        Returning multiple elements without a parent div.
      */}

    </div>
  );
}
