import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const list = [
  {
    title: "react",
    url: "https://react.js.org/",
    author: "Jordan",
    num_comments: 3,
    points: 4,
    object_ID: 0,
  },
  {
    title: "redux",
    url: "https://redux.js.org/",
    author: "Dan",
    num_comments: 2,
    points: 5,
    object_ID: 1,
  },
];

function App() {
  return (
    <div>
      <Header/>

      <Search/>

      <hr></hr>

      <List list={list} />
    </div>
  );
}

function List(props) {
  return (
    <ul>
      {props.list.map(function (item) {
        return (
          <li key={item.object_ID}>
            <span>
              <a href={item.url}>{item.title}</a>
            </span>
            <span> {item.author} </span>
            <span> {item.num_comments} </span>
            <span> {item.points} </span>
          </li>
        );
      })}
    </ul>
  );
}
function Search(){
  return(
    <div>
      <label className="search" htmlFor="search">Search: </label>
      <input id="search" type="text"/>
    </div>
  )
}
function Header(){
  return(
    <h1>My Hacker Stories</h1>
  )
}
/*
Reflection Questions

1. What does App do now?
App is the main component that organizes the structure of the application.
It renders the Header, Search, and List components and controls the overall layout.

2. What does List do?
List is responsible for rendering the stories.
It reads the global stories variable and displays each story using map().

3. What does Search do?
Search is responsible for displaying the search interface (label and input).
It currently only handles the UI and does not filter stories yet.

4. Why is this structure cleaner than before?
This structure is cleaner because each component has a single responsibility.
It makes the code easier to read, maintain, debug, and scale in larger applications.
*/

export default App;